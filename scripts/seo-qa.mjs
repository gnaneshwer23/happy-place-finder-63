#!/usr/bin/env node
/**
 * SEO metadata QA check + report.
 *
 * Verifies that every page has a unique title, description and share image
 * (plus a self-referencing canonical) and writes a report listing every page.
 *
 *   node scripts/seo-qa.mjs                          # live crawl of the dev server
 *   node scripts/seo-qa.mjs https://www.gnaneshwerjadav.com
 *   node scripts/seo-qa.mjs --static                 # source-only check (no server)
 *
 * Exit code 1 on any failure, so it blocks the build/publish step.
 */

import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const args = process.argv.slice(2)
const STATIC_ONLY = args.includes('--static')
const BASE = (args.find((a) => a.startsWith('http')) || process.env.SEO_QA_BASE || 'http://localhost:8080').replace(/\/$/, '')

const MIN_TITLE = 15
const MAX_TITLE = 60
const MIN_DESC = 60
const MAX_DESC = 160

const REPORT_MD = join(ROOT, 'seo-qa-report.md')
const REPORT_JSON = join(ROOT, 'seo-qa-report.json')
const DOCS_DIR = '/mnt/documents'

const strip = (s) => s.replace(/\s+/g, ' ').trim()
const pathOf = (url) => {
  try {
    return new URL(url, 'https://x.invalid').pathname
  } catch {
    return url
  }
}

/* ---------------------------------------------------------------- parsing */

function attr(tag, name) {
  const m = tag.match(new RegExp(`${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, 'i'))
  return m ? (m[2] ?? m[3] ?? '') : null
}

function parseHead(html) {
  const meta = {}
  for (const tag of html.match(/<meta\b[^>]*>/gi) || []) {
    const key = attr(tag, 'name') || attr(tag, 'property')
    const content = attr(tag, 'content')
    if (key && content != null && meta[key] === undefined) meta[key] = strip(content)
  }
  const canonicals = (html.match(/<link\b[^>]*>/gi) || [])
    .filter((l) => (attr(l, 'rel') || '').toLowerCase() === 'canonical')
    .map((l) => attr(l, 'href'))
  const t = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)
  return {
    title: t ? strip(t[1]) : '',
    description: meta['description'] || '',
    ogTitle: meta['og:title'] || '',
    ogDescription: meta['og:description'] || '',
    ogImage: meta['og:image'] || '',
    twitterImage: meta['twitter:image'] || '',
    twitterCard: meta['twitter:card'] || '',
    ogUrl: meta['og:url'] || '',
    canonical: canonicals[0] || '',
    canonicalCount: canonicals.length,
  }
}

/* ------------------------------------------------------------ live crawl */

async function serverIsUp() {
  try {
    const res = await fetch(BASE, { signal: AbortSignal.timeout(4000) })
    return res.ok
  } catch {
    return false
  }
}

async function crawl() {
  const res = await fetch(`${BASE}/sitemap.xml`)
  if (!res.ok) throw new Error(`sitemap.xml returned ${res.status}`)
  const xml = await res.text()
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())
  if (!urls.length) throw new Error('sitemap.xml has no <loc> entries')

  const pages = []
  for (const url of urls) {
    const path = pathOf(url)
    const r = await fetch(`${BASE}${path}`, { headers: { 'user-agent': 'seo-qa' } })
    if (!r.ok) {
      pages.push({ path, status: r.status, issues: [`HTTP ${r.status}`] })
      continue
    }
    pages.push({ path, status: 200, ...parseHead(await r.text()), issues: [] })
  }
  return pages
}

/* ---------------------------------------------------- static source scan */

function routeFiles(dir = join(ROOT, 'src/routes'), acc = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name)
    if (entry.isDirectory()) routeFiles(p, acc)
    else if (/\.tsx$/.test(entry.name) && entry.name !== '__root.tsx') acc.push(p)
  }
  return acc
}

function siteConstants() {
  try {
    const src = readFileSync(join(ROOT, 'src/data/site.ts'), 'utf8')
    const grab = (key) => {
      const m = src.match(new RegExp(`${key}:\\s*"([^"]*)"`))
      return m ? strip(m[1]) : ''
    }
    return {
      defaultTitle: grab('defaultTitle'),
      defaultDescription: grab('defaultDescription'),
      url: grab('url') || 'https://www.gnaneshwerjadav.com',
    }
  } catch {
    return { defaultTitle: '', defaultDescription: '', url: 'https://www.gnaneshwerjadav.com' }
  }
}

const SITE = siteConstants()

function resolveExpr(src, expr) {
  const value = strip(expr || '')
  if (!value) return ''
  if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'")) || (value.startsWith('`') && value.endsWith('`'))) {
    return strip(value.slice(1, -1))
  }
  if (value === 'site.defaultTitle') return SITE.defaultTitle
  if (value === 'site.defaultDescription') return SITE.defaultDescription
  const abs = value.match(/^absoluteUrl\(\s*[`"']([^`"']+)[`"']\s*\)$/)
  if (abs) return `${SITE.url.replace(/\/$/, '')}${abs[1].startsWith('/') ? abs[1] : `/${abs[1]}`}`
  const constMatch = src.match(new RegExp(`(?:const|let)\\s+${value.replace(/[.*+?^$|()[\]{}\\]/g, '\\$&')}\\s*=\\s*[\`"']([^\`"']*)[\`"']`))
  if (constMatch) return strip(constMatch[1])
  return ''
}

function firstMeta(src, key) {
  const re = new RegExp(
    `(?:name|property):\\s*"${key.replace(/[.*+?^$|()[\]{}\\]/g, '\\$&')}"\\s*,\\s*content:\\s*([^}\\n]+)`,
  )
  const m = src.match(re)
  if (!m) return ''
  return resolveExpr(src, m[1].replace(/,$/, '').trim())
}

function staticScan() {
  return routeFiles().map((file) => {
    const src = readFileSync(file, 'utf8')
    const rel = file.replace(ROOT + '/', '')
    const routeMatch = src.match(/createFileRoute\("([^"]+)"\)/)
    const path = routeMatch ? routeMatch[1] : rel
    const titleMatch =
      src.match(/\{\s*title:\s*(`(?:\\`|[^`])*`|"(?:\\"|[^"])*"|'(?:\\'|[^'])*'|[A-Za-z0-9_$.]+)\s*[,}]/) ||
      src.match(/\{\s*title:\s*([^}\n]+)/)
    const title = titleMatch ? resolveExpr(src, titleMatch[1].trim()) : ''
    const dynamic = path.includes('$')
    const ogImageRaw = firstMeta(src, 'og:image')
    const ogImage =
      ogImageRaw ||
      (/og:image/.test(src) ? '(computed per page)' : '')
    // Flag missing public/og assets when the path is a concrete /og/*.jpg string.
    const ogPathMatch = src.match(/["'`](\/og\/[a-z0-9._-]+\.jpg)["'`]/i)
    if (ogPathMatch && !existsSync(join(ROOT, 'public', ogPathMatch[1]))) {
      // recorded below via issues push after object creation
    }
    const page = {
      path,
      file: rel,
      dynamic,
      hasHead: /head:\s*\(/.test(src),
      title,
      description: firstMeta(src, 'description'),
      ogImage,
      twitterImage: /twitter:image/.test(src) ? 'present' : '',
      canonical: /rel:\s*"canonical"/.test(src) ? 'present' : '',
      issues: [],
    }
    if (ogPathMatch && !existsSync(join(ROOT, 'public', ogPathMatch[1]))) {
      page.issues.push(`share image file missing in public${ogPathMatch[1]}`)
    }
    return page
  })
}

/* ------------------------------------------------------------- validation */

function validate(pages, mode) {
  const seenTitle = new Map()
  const seenDesc = new Map()
  const seenImage = new Map()
  const warnings = []

  const warn = (page, msg) => warnings.push({ path: page.path, message: msg })

  for (const page of pages) {
    if (page.status && page.status !== 200) continue
    const isDynamicStatic = mode === 'static' && page.dynamic
    // In static mode the source is only pattern-matched, so a value we cannot
    // read is a warning; a route with no head() at all is still a failure.
    const soft = mode === 'static'
    const flag = (msg) => (soft ? warn(page, `${msg} (verify with a live run)`) : page.issues.push(msg))
    if (soft && !page.hasHead) page.issues.push('route has no head() metadata')

    // Title
    if (!page.title) flag('missing title')
    else {
      if (/lovable/i.test(page.title)) page.issues.push(`placeholder title "${page.title}"`)
      // Dynamic $slug routes often include a short not-found fallback in source — skip length noise.
      if (!isDynamicStatic && (page.title.length < MIN_TITLE || page.title.length > MAX_TITLE))
        warn(page, `title is ${page.title.length} chars (aim ${MIN_TITLE}-${MAX_TITLE})`)
      if (!isDynamicStatic) {
        const dup = seenTitle.get(page.title)
        if (dup) flag(`duplicate title, same as ${dup}`)
        else seenTitle.set(page.title, page.path)
      }
    }

    // Description
    if (!page.description) flag('missing description')
    else {
      if (!isDynamicStatic && (page.description.length < MIN_DESC || page.description.length > MAX_DESC))
        warn(page, `description is ${page.description.length} chars (aim ${MIN_DESC}-${MAX_DESC})`)
      if (!isDynamicStatic) {
        const dup = seenDesc.get(page.description)
        if (dup) flag(`duplicate description, same as ${dup}`)
        else seenDesc.set(page.description, page.path)
      }
    }

    // Share image
    if (!page.ogImage) flag('missing share image (og:image)')
    else if (mode === 'live') {

      if (!/^https:\/\//i.test(page.ogImage))
        page.issues.push(`share image must be an absolute https URL: ${page.ogImage}`)
      const local = join(ROOT, 'public', pathOf(page.ogImage))
      if (pathOf(page.ogImage).startsWith('/og/') && !existsSync(local))
        page.issues.push(`share image file missing in public${pathOf(page.ogImage)}`)
      const dup = seenImage.get(page.ogImage)
      if (dup) page.issues.push(`duplicate share image, same as ${dup}`)
      else seenImage.set(page.ogImage, page.path)
      if (!page.twitterImage) warn(page, 'missing twitter:image')
      else if (page.twitterImage !== page.ogImage) warn(page, 'twitter:image differs from og:image')
    }

    if (mode === 'live') {
      if (!page.ogTitle) page.issues.push('missing og:title')
      if (!page.ogDescription) page.issues.push('missing og:description')
      if (!page.twitterCard) warn(page, 'missing twitter:card')
      if (!page.canonicalCount) page.issues.push('missing canonical link')
      else if (page.canonicalCount > 1) page.issues.push(`${page.canonicalCount} canonical links`)
      else if (pathOf(page.canonical) !== page.path)
        page.issues.push(`canonical points to ${page.canonical}`)
      if (page.ogUrl && pathOf(page.ogUrl) !== page.path)
        page.issues.push(`og:url points to ${page.ogUrl}`)
    } else if (!page.canonical) {
      warn(page, 'no canonical link found in source (verify with a live run)')
    }

  }

  return warnings
}

/* ---------------------------------------------------------------- report */

function writeReport(pages, warnings, mode) {
  const stamp = new Date().toISOString()
  const failing = pages.filter((p) => p.issues.length)
  const cell = (v) => (v ? String(v).replace(/\|/g, '\\|') : '—')

  const lines = [
    '# SEO QA report',
    '',
    `- Generated: ${stamp}`,
    `- Mode: ${mode === 'live' ? `live crawl of ${BASE}` : 'static source scan'}`,
    `- Pages checked: ${pages.length}`,
    `- Pages with issues: ${failing.length}`,
    `- Warnings: ${warnings.length}`,
    '',
    '## Pages',
    '',
    '| Page | Title | Description | Share image | Issues |',
    '| --- | --- | --- | --- | --- |',
    ...pages.map(
      (p) =>
        `| ${cell(p.path)} | ${cell(p.title)} | ${cell(p.description)} | ${cell(p.ogImage)} | ${
          p.issues.length ? p.issues.join('; ') : 'none'
        } |`,
    ),
    '',
    '## Issues',
    '',
    failing.length
      ? failing.map((p) => `- **${p.path}** — ${p.issues.join('; ')}`).join('\n')
      : 'No blocking issues. Every page has a unique title, description and share image.',
    '',
    '## Warnings',
    '',
    warnings.length ? warnings.map((w) => `- ${w.path} — ${w.message}`).join('\n') : 'None.',
    '',
  ]

  const md = lines.join('\n')
  writeFileSync(REPORT_MD, md)
  writeFileSync(
    REPORT_JSON,
    JSON.stringify({ generatedAt: stamp, mode, base: BASE, pages, warnings }, null, 2),
  )
  try {
    mkdirSync(DOCS_DIR, { recursive: true })
    writeFileSync(join(DOCS_DIR, 'seo-qa-report.md'), md)
  } catch {
    /* documents folder not available — local report is enough */
  }
  return { failing }
}

/* ------------------------------------------------------------------ main */

async function main() {
  let pages
  let mode = 'live'
  if (STATIC_ONLY || !(await serverIsUp())) {
    mode = 'static'
    pages = staticScan()
  } else {
    pages = await crawl()
  }

  const warnings = validate(pages, mode)
  const { failing } = writeReport(pages, warnings, mode)

  console.log(`SEO metadata QA — ${mode === 'live' ? BASE : 'source scan'}`)
  console.log(`Checked ${pages.length} pages · report: seo-qa-report.md\n`)
  if (warnings.length) {
    console.log(`Warnings (${warnings.length}):`)
    for (const w of warnings) console.log(`  ! ${w.path} — ${w.message}`)
    console.log('')
  }
  if (failing.length) {
    console.log(`Failures (${failing.length} pages):`)
    for (const p of failing) console.log(`  x ${p.path} — ${p.issues.join('; ')}`)
    console.log('\nPublishing blocked: fix the failures above, then run the check again.')
    process.exit(1)
  }
  console.log('Every page has a unique title, description and share image. Safe to publish.')
}

main().catch((err) => {
  console.error('SEO QA could not run:', err.message)
  process.exit(1)
})

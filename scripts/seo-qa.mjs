#!/usr/bin/env node
/**
 * SEO metadata QA check.
 *
 * Crawls every URL in the sitemap of a running build and verifies that each
 * page has a unique title, description and share image, plus a self-referencing
 * canonical URL. Run before publishing:
 *
 *   bun scripts/seo-qa.mjs                 # against the dev server
 *   bun scripts/seo-qa.mjs https://gnaneshwerjadav.com
 */

const BASE = (process.argv[2] || process.env.SEO_QA_BASE || 'http://localhost:8080').replace(/\/$/, '')

const MIN_TITLE = 15
const MAX_TITLE = 60
const MIN_DESC = 60
const MAX_DESC = 160

const strip = (s) => s.replace(/\s+/g, ' ').trim()

function attr(tag, name) {
  const m = tag.match(new RegExp(`${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, 'i'))
  return m ? (m[2] ?? m[3] ?? '') : null
}

function parseHead(html) {
  const tags = html.match(/<meta\b[^>]*>/gi) || []
  const meta = {}
  for (const tag of tags) {
    const key = attr(tag, 'name') || attr(tag, 'property')
    const content = attr(tag, 'content')
    if (key && content != null && meta[key] === undefined) meta[key] = strip(content)
  }
  const links = html.match(/<link\b[^>]*>/gi) || []
  const canonicals = links
    .filter((l) => (attr(l, 'rel') || '').toLowerCase() === 'canonical')
    .map((l) => attr(l, 'href'))
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)
  return {
    title: titleMatch ? strip(titleMatch[1]) : '',
    description: meta['description'] || '',
    ogTitle: meta['og:title'] || '',
    ogDescription: meta['og:description'] || '',
    ogImage: meta['og:image'] || '',
    twitterImage: meta['twitter:image'] || '',
    twitterCard: meta['twitter:card'] || '',
    ogUrl: meta['og:url'] || '',
    canonicals,
  }
}

async function getSitemapUrls() {
  const res = await fetch(`${BASE}/sitemap.xml`)
  if (!res.ok) throw new Error(`sitemap.xml returned ${res.status}`)
  const xml = await res.text()
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())
  if (!urls.length) throw new Error('sitemap.xml contained no <loc> entries')
  return urls
}

function pathOf(url) {
  try {
    return new URL(url).pathname
  } catch {
    return url
  }
}

const problems = []
const warnings = []
const add = (list, path, msg) => list.push(`${path.padEnd(28)} ${msg}`)

async function main() {
  const urls = await getSitemapUrls()
  const seen = { title: new Map(), description: new Map(), image: new Map() }
  let checked = 0

  for (const url of urls) {
    const path = pathOf(url)
    const res = await fetch(`${BASE}${path}`, { headers: { 'user-agent': 'seo-qa' } })
    if (!res.ok) {
      add(problems, path, `HTTP ${res.status}`)
      continue
    }
    const head = parseHead(await res.text())
    checked++

    // Title
    if (!head.title) add(problems, path, 'missing <title>')
    else {
      if (/lovable/i.test(head.title)) add(problems, path, `placeholder title: "${head.title}"`)
      if (head.title.length < MIN_TITLE || head.title.length > MAX_TITLE)
        add(warnings, path, `title length ${head.title.length} (aim ${MIN_TITLE}-${MAX_TITLE})`)
      const dup = seen.title.get(head.title)
      if (dup) add(problems, path, `duplicate title, same as ${dup}`)
      else seen.title.set(head.title, path)
    }

    // Description
    if (!head.description) add(problems, path, 'missing meta description')
    else {
      if (head.description.length < MIN_DESC || head.description.length > MAX_DESC)
        add(warnings, path, `description length ${head.description.length} (aim ${MIN_DESC}-${MAX_DESC})`)
      const dup = seen.description.get(head.description)
      if (dup) add(problems, path, `duplicate description, same as ${dup}`)
      else seen.description.set(head.description, path)
    }

    // Open Graph / Twitter
    if (!head.ogTitle) add(problems, path, 'missing og:title')
    if (!head.ogDescription) add(problems, path, 'missing og:description')
    if (!head.twitterCard) add(warnings, path, 'missing twitter:card')

    // Share image
    if (!head.ogImage) add(problems, path, 'missing og:image')
    else {
      if (!/^https:\/\//i.test(head.ogImage))
        add(problems, path, `og:image must be an absolute https URL: ${head.ogImage}`)
      if (head.twitterImage && head.twitterImage !== head.ogImage)
        add(warnings, path, 'twitter:image differs from og:image')
      if (!head.twitterImage) add(warnings, path, 'missing twitter:image')
      const dup = seen.image.get(head.ogImage)
      if (dup) add(problems, path, `duplicate share image, same as ${dup}`)
      else seen.image.set(head.ogImage, path)
    }

    // Canonical / og:url must self-reference
    if (head.canonicals.length === 0) add(problems, path, 'missing canonical link')
    else if (head.canonicals.length > 1) add(problems, path, `${head.canonicals.length} canonical links`)
    else if (pathOf(head.canonicals[0]) !== path)
      add(problems, path, `canonical points to ${head.canonicals[0]}`)
    if (head.ogUrl && pathOf(head.ogUrl) !== path)
      add(problems, path, `og:url points to ${head.ogUrl}`)
  }

  console.log(`SEO metadata QA — ${BASE}`)
  console.log(`Checked ${checked}/${urls.length} pages from sitemap.xml\n`)

  if (warnings.length) {
    console.log(`Warnings (${warnings.length}):`)
    for (const w of warnings) console.log('  ! ' + w)
    console.log('')
  }
  if (problems.length) {
    console.log(`Failures (${problems.length}):`)
    for (const p of problems) console.log('  x ' + p)
    console.log('\nFix the failures above before publishing.')
    process.exit(1)
  }
  console.log('All pages have a unique title, description and share image. Ready to publish.')
}

main().catch((err) => {
  console.error('SEO QA could not run:', err.message)
  process.exit(1)
})

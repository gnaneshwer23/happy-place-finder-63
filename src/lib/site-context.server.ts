import { site, audiences, focusAreas, journey } from "@/data/site";
import { learn } from "@/data/learn";
import { books, catalogue } from "@/data/books";
import { flagships, work } from "@/data/work";
import { liveProjects } from "@/data/live-projects";
import { thinking } from "@/data/thinking";
import { frameworks } from "@/data/frameworks";
import { systems } from "@/data/systems";
import { experience } from "@/data/experience";
import { education } from "@/data/education";

function safe(value: unknown): string {
  if (Array.isArray(value)) return value.join("; ");
  return String(value ?? "");
}

export function buildSiteContext(): string {
  const workLines = work
    .map(
      (w: Record<string, unknown>) =>
        `- ${safe(w["title"])} (${safe(w["category"])}, ${safe(w["status"])}): ${safe(w["summary"])} [/work/${safe(w["slug"])}]`,
    )
    .join("\n");

  const flagshipLines = flagships
    .map((w: Record<string, unknown>) => `- ${safe(w["title"])}: ${safe(w["summary"])}`)
    .join("\n");

  const liveProjectLines = liveProjects
    .map(
      (p) =>
        `- ${p.title} [${p.statusLabel}] (${p.kicker}): ${p.href}${p.slug ? ` — case study /work/${p.slug}` : " — no case study"}`,
    )
    .join("\n");

  const systemLines = systems
    .map((s: Record<string, unknown>) => `- ${safe(s["title"])}: ${safe(s["body"])}`)
    .join("\n");

  const frameworkLines = frameworks
    .map((f) => `- ${f.title}: when to use — ${f.when} Example: ${f.example} [${f.related.href}]`)
    .join("\n");

  const writingLines = thinking
    .map(
      (t: Record<string, unknown>) =>
        `- ${safe(t["title"])} (${safe(t["date"])}): ${safe(t["dek"])} [/think/${safe(t["slug"])}]`,
    )
    .join("\n");

  const experienceLines = experience
    .map(
      (e: Record<string, unknown>) =>
        `- ${safe(e["role"])} — ${safe(e["org"] ?? e["organisation"] ?? e["company"])} (${safe(e["period"] ?? e["dates"])})`,
    )
    .join("\n");

  const educationLines = education
    .map(
      (e: Record<string, unknown>) =>
        `- ${safe(e["qualification"] ?? e["title"] ?? e["degree"])} — ${safe(e["institution"] ?? e["org"])} (${safe(e["period"] ?? e["year"])})`,
    )
    .join("\n");

  return [
    `NAME: ${site.name} (${site.role}), based in ${site.location}. ${site.credentials}.`,
    `POSITIONING: ${site.hero} Supporting line (FACT, prior headline): ${site.supporting} ${site.tagline}`,
    `CONTACT: ${site.email} · LinkedIn ${site.linkedin} · GitHub ${site.github}`,
    "",
    "CAREER ARC (Scientist → Builder → Product leader → Entrepreneur → Educator):",
    journey.map((n) => `- ${n.label}: ${n.detail}`).join("\n"),
    "",
    "FOCUS AREAS:",
    focusAreas.map((f) => `- ${f.title}: ${f.items.join(", ")}`).join("\n"),
    "",
    "AUDIENCES:",
    audiences.map((a) => `- ${a.label}: ${a.line}`).join("\n"),
    "",
    "LIVE PROJECTS (canonical full list on /projects only):",
    "Fluent Institute, Immune Super Intelligence, Aksh Health (IN DEVELOPMENT), DeliverX, SimulateCareer, Rana Manor B&B, Cricket Intelligence, Vigil-MODI, Nice to be Nice, DeepChat, Zuri Braids, Delivery Intelligence, Loopd, StartupSathi, SignalForge.",
    "Immune Super Intelligence is educational immunology + AI knowledge graph — NOT clinical decision support. Live kicker: Where Immunology Meets Advanced AI. Educational beta.",
    "Rana Manor B&B is a live mountain-view homestay site in Almora, Uttarakhand (https://rana-manor.base44.app/). No case study.",
    "Cricket Intelligence is a live cricket-history and match-intelligence site (https://cricket-intelligence-psi.vercel.app/). No case study.",
    "Vigil-MODI is a live pharmacovigilance intelligence platform (https://modi-pharmacovigilance.vercel.app/). Case study on /work/vigil-modi.",
    "Nice to be Nice is a live charity site (https://nicetobenice.lovable.app/). No case study.",
    "DeepChat is a live product (https://deepchat-drj.lovable.app/). No case study. The Ask Gnaneshwer dock on this site remains.",
    "Zuri Braids is a live African hair-braiding site in Canterbury (https://braids-canterbury.lovable.app/). No case study.",
    "Delivery Intelligence (https://chat-project-genius.lovable.app/) is a live Project delivery chat product related to DeliverX; private beta on /projects. Not the Delivery Intelligence library case on /work/delivery-intelligence.",
    "Loopd (https://loopd-ai.lovable.app/) is a live preventive-health product with a digital health twin on /projects. No case study.",
    "StartupSathi (https://startup-sathi.base44.app/) is a live AI-powered guidance platform for Indian founders on /projects. No case study.",
    "SignalForge (https://signalforge-4gob.vercel.app/) is a live Pharma Intelligence Workbench on /projects. Independent portfolio prototype. No case study.",
    liveProjectLines,
    "GitHub is not a sixteenth live product. Profile: https://github.com/gnaneshwer23 — Code on /projects; also footer, contact, about.",
    "LinkedIn is not a live product. Profile: https://www.linkedin.com/in/gnaneshwer-jadav/ — footer, contact, about. Newsletter Build Better with AI is a separate URL.",
    "FAMILY: Trayaksh Singh (https://trayakshsinghjadav.com/) is Gnaneshwer's son's portfolio — not a live product of the parent. Linked from footer and /about; not on /projects.",
    "",
    "FLAGSHIP CASE STUDIES:",
    flagshipLines,
    "",
    "ALL WORK:",
    workLines,
    "",
    "HOW I THINK (/frameworks) — canonical Think destination. Four named loops. No Gumroad downloads. Learn → Apply → Build → Prove lives on /learn, not here.",
    frameworkLines,
    "",
    "OPERATING SYSTEMS / METHOD:",
    systemLines,
    "",
    "WRITING:",
    `LinkedIn newsletter ${site.newsletterTitle}: ${site.newsletter}`,
    writingLines,
    "",
    "EXPERIENCE:",
    experienceLines,
    "",
    "EDUCATION:",
    educationLines,
    "",
    "LEARN (/learn) — FUTURE, waitlist only, no price or syllabus. Points to DeliverX and SimulateCareer as live learning products.",
    learn.lead,
    "",
    "BOOKS (/books) — catalogue of ten titles. Build Before You Scale is on Amazon UK at https://www.amazon.co.uk/dp/B0HGG9NRTD (ASIN B0HGG9NRTD). The other nine have no Amazon/Gumroad URLs:",
    catalogue
      .map((book, i) => `${i + 1}) ${book.title} — ${book.subtitle}. ${book.dek}${book.forthcoming ? " FORTHCOMING." : ""}${book.buyHref ? ` BUY: ${book.buyHref}` : ""}`)
      .join("\n"),
    `Featured: ${books.hero.title} — buy on Amazon UK. Book 10 is an untitled forthcoming placeholder. /book is the Let’s Build consult, not a book page.`,
    "",
    "SITE MAP: / (home — positioning + journey in brief + How I think pointer), /work (case studies), /work/$slug, /projects (ONLY full live URL list), /frameworks (canonical Think / how I think), /think (writing notes), /think/$slug, /learn (waitlist), /books (catalogue), /systems, /how-i-build, /lab, /about (dated arc), /experience, /education, /skills, /research, /patent, /now, /cv, /contact, /book (Let’s Build consult).",
  ].join("\n");
}

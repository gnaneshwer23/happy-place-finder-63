import { site, audiences, focusAreas, narrative } from "@/data/site";
import { flagships, work } from "@/data/work";
import { thinking } from "@/data/thinking";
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

  const systemLines = systems
    .map((s: Record<string, unknown>) => `- ${safe(s["title"])}: ${safe(s["body"])}`)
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
    `POSITIONING: ${site.hero} ${site.tagline}`,
    `CONTACT: ${site.email} · LinkedIn ${site.linkedin} · GitHub ${site.github}`,
    "",
    "NARRATIVE ARC:",
    narrative.map((n) => `- ${n.label}: ${n.detail}`).join("\n"),
    "",
    "FOCUS AREAS:",
    focusAreas.map((f) => `- ${f.title}: ${f.items.join(", ")}`).join("\n"),
    "",
    "AUDIENCES:",
    audiences.map((a) => `- ${a.label}: ${a.line}`).join("\n"),
    "",
    "FLAGSHIP PRODUCTS:",
    flagshipLines,
    "",
    "ALL WORK:",
    workLines,
    "",
    "OPERATING SYSTEMS / METHOD:",
    systemLines,
    "",
    "WRITING:",
    writingLines,
    "",
    "EXPERIENCE:",
    experienceLines,
    "",
    "EDUCATION:",
    educationLines,
    "",
    "SITE MAP: / (home), /work, /work/$slug, /think, /think/$slug, /systems, /how-i-build, /lab, /about, /experience, /education, /skills, /research, /patent, /now, /frameworks, /cv, /contact, /book (consult booking).",
  ].join("\n");
}

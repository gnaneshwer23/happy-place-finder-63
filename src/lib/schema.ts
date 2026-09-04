import { site } from "@/data/site";

const credentialParts = site.credentials
  .split("·")
  .map((part) => part.trim())
  .filter(Boolean);

/**
 * schema.org Person for Dr Gnaneshwer Jadav, including post-nominal
 * credentials so search engines can surface them in rich results.
 */
export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${site.url}/#person`,
  name: site.name,
  alternateName: site.navName,
  jobTitle: site.role,
  description: site.defaultDescription,
  honorificPrefix: "Dr",
  honorificSuffix: credentialParts.filter((p) => /^(PhD|MBA)$/i.test(p)).join(", "),
  email: `mailto:${site.email}`,
  url: site.url,
  address: { "@type": "PostalAddress", addressLocality: site.location, addressCountry: "GB" },
  knowsAbout: [
    "AI product management",
    "HealthTech",
    "EdTech",
    "Regulated digital health systems",
    "Immunology",
    "Programme delivery",
  ],
  hasCredential: credentialParts.map((part) => ({
    "@type": "EducationalOccupationalCredential",
    name: part,
    credentialCategory: /patent/i.test(part) ? "Patent" : "degree",
  })),
  sameAs: [site.linkedin, site.github],
} as const;

/** schema.org Organization/WebSite pairing for the personal brand. */
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  description: site.defaultDescription,
  founder: { "@id": `${site.url}/#person` },
  employee: { "@id": `${site.url}/#person` },
  areaServed: "Worldwide",
  address: { "@type": "PostalAddress", addressLocality: site.location, addressCountry: "GB" },
  sameAs: [site.linkedin, site.github],
} as const;

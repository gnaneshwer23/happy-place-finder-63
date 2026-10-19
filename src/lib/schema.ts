import { absoluteUrl, personSameAs, site } from "@/data/site";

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
  "@id": absoluteUrl("/#person"),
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
  sameAs: [...personSameAs],
} as const;

/** schema.org Organization for the personal brand. */
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": absoluteUrl("/#organization"),
  name: site.name,
  url: site.url,
  description: site.defaultDescription,
  founder: { "@id": absoluteUrl("/#person") },
  employee: { "@id": absoluteUrl("/#person") },
  areaServed: "Worldwide",
  address: { "@type": "PostalAddress", addressLocality: site.location, addressCountry: "GB" },
  sameAs: [...personSameAs],
} as const;

/** schema.org WebSite — pairs with Person/Organization for sitelinks and identity. */
export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": absoluteUrl("/#website"),
  name: site.name,
  alternateName: site.navName,
  url: site.url,
  description: site.defaultDescription,
  inLanguage: "en-GB",
  publisher: { "@id": absoluteUrl("/#organization") },
  author: { "@id": absoluteUrl("/#person") },
} as const;

/**
 * Single source of truth for identity, links and deployment settings.
 * Every value here comes from Aboubakr's public LinkedIn / GitHub profiles
 * or was confirmed by him directly.
 */
export const site = {
  name: "Aboubakr Doumi",
  // Set NEXT_PUBLIC_SITE_URL at build time (e.g. https://your-domain.com).
  // An empty value (unset GitHub variable) falls back too.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  email: "doumi.aboubakr@gmail.com",
  location: "Grenoble, France",
  links: {
    linkedin: "https://www.linkedin.com/in/aboubakr-doumi/",
    github: "https://github.com/adoumi98",
    // Public repository of this website (push the project under this name).
    source: "https://github.com/adoumi98/portfolio",
    awsBadge: "https://www.credly.com/badges/94753b27-1479-4f23-8f6c-0d8fd42b80d6",
    googleCert: "https://www.coursera.org/account/accomplishments/records/483SEP6T3H1K",
  },
} as const;

export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

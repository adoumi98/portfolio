import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { getDictionary } from "@/content";
import { fontVars } from "@/lib/fonts";
import { isLocale, locales, site } from "@/lib/site";
import { themeBootScript } from "@/lib/theme";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f2ec" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1112" },
  ],
};

type Props = { children: React.ReactNode; params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Omit<Props, "children">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return {
    metadataBase: new URL(site.url),
    title: t.meta.title,
    description: t.meta.description,
    authors: [{ name: site.name, url: site.links.linkedin }],
    alternates: {
      canonical: `/${locale}/`,
      languages: { en: "/en/", fr: "/fr/", "x-default": "/en/" },
    },
    openGraph: {
      type: "profile",
      firstName: "Aboubakr",
      lastName: "Doumi",
      title: t.meta.title,
      description: t.meta.description,
      url: `/${locale}/`,
      siteName: site.name,
      locale: t.meta.ogLocale,
    },
    twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: getDictionary(locale).hero.eyebrow,
    url: `${site.url}/${locale}/`,
    email: `mailto:${site.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Grenoble", addressCountry: "FR" },
    worksFor: { "@type": "Organization", name: "Capgemini" },
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Université Grenoble Alpes" },
      { "@type": "CollegeOrUniversity", name: "CESI" },
    ],
    knowsLanguage: ["fr", "en", "es"],
    sameAs: [site.links.linkedin, site.links.github],
  };

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`${fontVars} antialiased`}>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}

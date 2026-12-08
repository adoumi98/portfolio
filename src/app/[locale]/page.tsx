import { About } from "@/components/About";
import { AiPractice } from "@/components/AiPractice";
import { Contact } from "@/components/Contact";
import { Credentials } from "@/components/Credentials";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { News } from "@/components/News";
import { NavyGlows } from "@/components/ScrollFx";
import { SoundEffects } from "@/components/SoundEffects";
import { Skills } from "@/components/Skills";
import { ToolBand } from "@/components/ToolBand";
import { Work } from "@/components/Work";
import { getDictionary } from "@/content";
import { isLocale } from "@/lib/site";
import { notFound } from "next/navigation";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded bg-deep px-4 py-2 text-on-deep focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {t.skip}
      </a>
      <Header t={t.nav} sound={t.sound} locale={locale} />
      <SoundEffects />
      <main id="main" className="theme-navy relative isolate">
        <NavyGlows />
        <Hero t={t.hero} />
        <ToolBand label={t.skills.bandLabel} />
        <About t={t.about} />
        <Work t={t.work} />
        <AiPractice t={t.ai} />
        <Experience t={t.experience} />
        <Skills t={t.skills} />
        <Credentials t={t.credentials} />
        <News t={t.news} locale={locale} />
        <Contact t={t.contact} />
      </main>
      <Footer t={t.footer} />
    </>
  );
}

import type { Metadata } from "next";
import site from "../content/site.json";
import Anketa from "../components/Anketa";
import BodyMap from "../components/BodyMap";
import Faq from "../components/Faq";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import LeadForm from "../components/LeadForm";
import SocialProof from "../components/SocialProof";
import Tariffs from "../components/Tariffs";

export const metadata: Metadata = {
  title: `${site.brand} — ${site.city}`,
  description: site.hero.subtitle,
  openGraph: {
    title: `${site.brand} — ${site.city}`,
    description: site.hero.subtitle,
    type: "website",
    locale: "ru_RU",
    siteName: site.brand,
  },
  twitter: {
    card: "summary",
    title: `${site.brand} — ${site.city}`,
    description: site.hero.subtitle,
  },
};

// Порядок блоков по PLAN.md: Hero → Как это работает → Где болит? → Анкета → Тарифы → Доверие → FAQ → Заявка → Футер.
export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:inline-flex focus:min-h-touch focus:items-center focus:rounded-md focus:bg-accent focus:px-4 focus:py-3 focus:text-base focus:font-semibold focus:text-white"
      >
        Перейти к содержанию
      </a>

      <main id="main">
        <Hero />
        <HowItWorks />
        <BodyMap />
        <Anketa />
        <Tariffs />
        <SocialProof />
        <Faq />
        <LeadForm />
      </main>

      <Footer />
    </>
  );
}

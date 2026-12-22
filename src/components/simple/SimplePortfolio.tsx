import { getTranslations } from "next-intl/server";
import SimpleAbout from "@/components/simple/SimpleAbout";
import SimpleContact from "@/components/simple/SimpleContact";
import SimpleEducation from "@/components/simple/SimpleEducation";
import SimpleExperience from "@/components/simple/SimpleExperience";
import SimpleFooter from "@/components/simple/SimpleFooter";
import SimpleHeader from "@/components/simple/SimpleHeader";
import SimpleHero from "@/components/simple/SimpleHero";
import SimpleProjects from "@/components/simple/SimpleProjects";
import SimpleShell from "@/components/simple/SimpleShell";
import SimpleSkills from "@/components/simple/SimpleSkills";

export default async function SimplePortfolio({ locale }: { locale: string }) {
  const t = await getTranslations("Simple");

  return (
    <SimpleShell>
      <div className="simple-root min-h-screen bg-[#f6f4ef] text-[#1b1a17]">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#1a5f7a] focus:px-4 focus:py-2 focus:text-white"
        >
          {t("skip")}
        </a>
        <SimpleHeader />
        <main id="main">
          <SimpleHero locale={locale} />
          <SimpleAbout />
          <SimpleExperience locale={locale} />
          <SimpleProjects />
          <SimpleSkills />
          <SimpleEducation />
          <SimpleContact />
        </main>
        <SimpleFooter locale={locale} />
      </div>
    </SimpleShell>
  );
}

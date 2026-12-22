import { getTranslations } from "next-intl/server";
import SimpleReveal from "./SimpleReveal";
import SimpleSectionHead from "./SimpleSectionHead";

export default async function SimpleAbout() {
  const t = await getTranslations("Simple.about");
  const points = t.raw("points") as string[];

  return (
    <section id="about" aria-labelledby="simple-about-title" className="scroll-mt-28 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8">
        <SimpleReveal>
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <SimpleSectionHead index="01" title={t("title")} lead={t("lead")} titleId="simple-about-title" />
            <div>
              <p className="text-lg leading-8 text-[#4a463f]">{t("body")}</p>
              <ul className="mt-10 space-y-6">
                {points.map((point, index) => (
                  <li key={point} className="grid grid-cols-[2.5rem_1fr] gap-4 border-t border-[#ece7de] pt-5">
                    <p className="simple-num pt-1 text-sm text-[#1a5f7a]">0{index + 1}</p>
                    <p className="text-lg leading-8 text-[#1b1a17]">{point}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </SimpleReveal>
      </div>
    </section>
  );
}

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
            <SimpleSectionHead title={t("title")} lead={t("lead")} titleId="simple-about-title" />
            <div>
              <p className="text-lg leading-8 text-[#4a463f]">{t("body")}</p>
              <ul className="mt-10 space-y-6">
                {points.map((point) => (
                  <li key={point} className="border-t border-[#ece7de] pt-5">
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

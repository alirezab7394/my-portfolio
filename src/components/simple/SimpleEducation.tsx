import { getTranslations } from "next-intl/server";
import { EDUCATION } from "@/lib/portfolio-data";
import SimpleReveal from "./SimpleReveal";
import SimpleSectionHead from "./SimpleSectionHead";

export default async function SimpleEducation() {
  const t = await getTranslations("Simple.education");

  return (
    <section id="education" aria-labelledby="simple-education-title" className="scroll-mt-28 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8">
        <SimpleReveal>
          <SimpleSectionHead index="05" title={t("title")} lead={t("lead")} titleId="simple-education-title" />
          <ul className="mt-10 divide-y divide-[#e6e0d6] border-y border-[#e6e0d6]">
            {EDUCATION.map((item) => (
              <li key={item.id} className="grid gap-2 py-6 md:grid-cols-[10rem_1fr] md:items-baseline">
                <p className="simple-num text-sm text-[#1a5f7a]">{t(`items.${item.id}.years`)}</p>
                <div>
                  <h3 className="simple-title text-2xl text-[#1b1a17]">{t(`items.${item.id}.degree`)}</h3>
                  <p className="mt-1 text-base text-[#4a463f]">{t(`items.${item.id}.school`)}</p>
                </div>
              </li>
            ))}
          </ul>
        </SimpleReveal>
      </div>
    </section>
  );
}

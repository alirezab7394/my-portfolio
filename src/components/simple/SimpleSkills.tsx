import { getTranslations } from "next-intl/server";
import { SKILL_GROUPS, SKILLS } from "@/lib/portfolio-data";
import SimpleReveal from "./SimpleReveal";
import SimpleSectionHead from "./SimpleSectionHead";

export default async function SimpleSkills() {
  const t = await getTranslations("Simple.skills");
  const details = await getTranslations("TimeEngineered.Skills.items");
  const labels = Object.fromEntries(SKILLS.map((skill) => [skill.id, skill.label]));

  return (
    <section id="skills" aria-labelledby="simple-skills-title" className="scroll-mt-28 bg-[#f6f4ef]">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8">
        <SimpleReveal>
          <SimpleSectionHead index="04" title={t("title")} lead={t("lead")} titleId="simple-skills-title" />
          <div className="mt-12 grid gap-12 lg:grid-cols-3">
            {(Object.keys(SKILL_GROUPS) as Array<keyof typeof SKILL_GROUPS>).map((group) => (
              <div key={group}>
                <h3 className="simple-title border-b border-[#e6e0d6] pb-3 text-[1.7rem] text-[#1a5f7a]">
                  {t(`groups.${group}`)}
                </h3>
                <ul className="mt-6 space-y-6">
                  {SKILL_GROUPS[group].map((id) => (
                    <li key={id}>
                      <p className="text-base font-semibold text-[#1b1a17]">{labels[id]}</p>
                      <p className="mt-1 text-sm leading-6 text-[#4a463f]">{details(id)}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </SimpleReveal>
      </div>
    </section>
  );
}

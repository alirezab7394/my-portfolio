import { getTranslations } from "next-intl/server";
import { EXPERIENCE } from "@/lib/portfolio-data";
import SimpleReveal from "./SimpleReveal";
import SimpleSectionHead from "./SimpleSectionHead";

function formatYear(year: number, locale: string) {
  return locale === "fa" ? year.toLocaleString("fa-IR") : String(year);
}

export default async function SimpleExperience({ locale }: { locale: string }) {
  const t = await getTranslations("Simple.experience");
  const items = await getTranslations("TimeEngineered.Experience.items");

  return (
    <section id="experience" aria-labelledby="simple-experience-title" className="scroll-mt-28 bg-[#f6f4ef]">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8">
        <SimpleReveal>
          <SimpleSectionHead index="02" title={t("title")} lead={t("lead")} titleId="simple-experience-title" />
        </SimpleReveal>

        <ol className="mt-12 divide-y divide-[#e6e0d6] border-y border-[#e6e0d6]">
          {EXPERIENCE.map((job) => {
            const points = items.raw(`${job.id}.points`) as string[];
            const end = job.end === null ? t("present") : formatYear(job.end, locale);
            return (
              <li key={job.id} className="grid gap-4 py-8 md:grid-cols-[10rem_1fr]">
                <p className="simple-num text-sm text-[#1a5f7a]">
                  {formatYear(job.start, locale)} — {end}
                </p>
                <SimpleReveal>
                  <h3 className="simple-title text-[1.7rem] text-[#1b1a17]">
                    {items(`${job.id}.role`)}
                    <span className="text-[#5f5a52]"> · {job.company}</span>
                  </h3>
                  <p className="mt-1 text-base text-[#5f5a52]">{items(`${job.id}.location`)}</p>
                  <p className="mt-3 max-w-3xl text-lg leading-8 text-[#1b1a17]">{items(`${job.id}.summary`)}</p>
                  <ul className="mt-4 max-w-3xl list-disc space-y-2 ps-5 text-base leading-7 text-[#4a463f]">
                    {points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <p className="mt-4 text-sm leading-6 text-[#5f5a52]">{job.stack.join(" · ")}</p>
                </SimpleReveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

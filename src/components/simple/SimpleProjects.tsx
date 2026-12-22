import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { PROJECT_COVERS, PROJECT_SCREENSHOTS, PROJECTS } from "@/lib/portfolio-data";
import type { ProjectCopy } from "@/types/portfolio";
import SimpleReveal from "./SimpleReveal";
import SimpleSectionHead from "./SimpleSectionHead";

export default async function SimpleProjects() {
  const t = await getTranslations("Simple.projects");
  const items = await getTranslations("TimeEngineered.Projects.items");

  return (
    <section id="projects" aria-labelledby="simple-projects-title" className="scroll-mt-28 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8">
        <SimpleReveal>
          <SimpleSectionHead index="03" title={t("title")} lead={t("lead")} titleId="simple-projects-title" />
        </SimpleReveal>

        <div className="mt-14 space-y-20">
          {PROJECTS.map((project, index) => {
            const copy = items.raw(project.id) as ProjectCopy;
            const imageFirst = index % 2 === 0;
            const isShot = PROJECT_SCREENSHOTS.has(project.id);
            return (
              <SimpleReveal key={project.id}>
                <article className="grid items-center gap-8 lg:grid-cols-2">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block cursor-pointer overflow-hidden rounded-2xl border border-[#e6e0d6] bg-[#f6f4ef] shadow-[0_18px_40px_-28px_rgba(27,26,23,0.45)] transition-shadow duration-200 hover:shadow-[0_22px_48px_-24px_rgba(27,26,23,0.5)] ${imageFirst ? "" : "lg:order-2"}`}
                  >
                    {isShot ? (
                      <div className="flex items-center gap-1.5 border-b border-[#e6e0d6] bg-white px-3 py-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#e4b4b4]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#e6d3a3]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#b7d3c0]" />
                        <span className="ms-2 truncate text-xs text-[#5f5a52]">{project.domain}</span>
                      </div>
                    ) : null}
                    <Image
                      src={PROJECT_COVERS[project.id]}
                      alt={t(isShot ? "coverAlt" : "offlineCoverAlt", { title: copy.title })}
                      width={1440}
                      height={900}
                      className="aspect-[16/10] h-auto w-full object-cover object-top"
                    />
                  </a>
                  <div className={imageFirst ? "" : "lg:order-1"}>
                    <p className="text-sm font-semibold text-[#1a5f7a]">
                      {copy.category} · {copy.year}
                    </p>
                    <h3 className="simple-title mt-2 text-4xl text-[#1b1a17]">{copy.title}</h3>
                    <p className="mt-4 text-lg leading-8 text-[#4a463f]">{copy.description}</p>
                    <dl className="mt-6 grid grid-cols-3 gap-4">
                      {copy.metrics.map((metric) => (
                        <div key={metric.label}>
                          <dt className="text-xs leading-5 text-[#5f5a52]">{metric.label}</dt>
                          <dd className="simple-num mt-1 text-2xl text-[#1a5f7a]">{metric.value}</dd>
                        </div>
                      ))}
                    </dl>
                    <p className="mt-5 text-sm text-[#5f5a52]">
                      <span className="font-semibold text-[#1b1a17]">{t("role")}: </span>
                      {copy.role}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[#5f5a52]">
                      <span className="font-semibold text-[#1b1a17]">{t("stack")}: </span>
                      {project.stack.join(" · ")}
                    </p>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#1a5f7a] hover:underline"
                    >
                      {t("visit")}
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </SimpleReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

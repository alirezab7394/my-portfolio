import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { LINKS, STATS } from "@/lib/portfolio-data";

export default async function SimpleHero({ locale }: { locale: string }) {
  const t = await getTranslations("Simple");
  const about = await getTranslations("TimeEngineered.About");

  const formatStat = (value: number, suffix: string) => {
    const number = locale === "fa" ? value.toLocaleString("fa-IR") : String(value);
    return `${number}${suffix}`;
  };

  return (
    <section id="top" aria-labelledby="simple-hero-title" className="border-b border-[#e6e0d6] bg-[#f6f4ef]">
      <div className="mx-auto max-w-6xl px-5 pt-10 md:px-8 md:pt-14">
        <div className="flex flex-col gap-3 border-b border-[#e6e0d6] pb-5 sm:flex-row sm:items-end sm:justify-between">
          <p className="text-sm font-semibold text-[#1a5f7a] ltr:uppercase ltr:tracking-[0.14em]">{t("hero.eyebrow")}</p>
          <p className="text-sm text-[#5f5a52]">{t("hero.location")}</p>
        </div>

        <div className="grid gap-8 py-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.7fr)] lg:items-start lg:gap-x-16 lg:gap-y-8 lg:py-14">
          <h1
            id="simple-hero-title"
            className="simple-title text-[clamp(3.4rem,8vw,6.4rem)] leading-[0.9] text-[#1b1a17] rtl:leading-[1.15] lg:col-start-1"
          >
            <span className="block">{t("hero.firstName")}</span>
            <span className="mt-1 block">{t("hero.lastName")}</span>
          </h1>

          <figure className="w-full max-w-sm lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:ms-auto lg:max-w-none">
            <div className="overflow-hidden border border-[#ddd6cb] bg-[#1b1a17]">
              <Image
                src="/avatar.jpg"
                alt={t("hero.portraitAlt")}
                width={720}
                height={900}
                priority
                className="aspect-[4/5] h-auto w-full object-cover object-[center_18%]"
              />
            </div>
            <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-sm text-[#5f5a52]">
              <span>{t("hero.name")}</span>
              <span className="text-[#1a5f7a]">{t("hero.eyebrow")}</span>
            </figcaption>
          </figure>

          <div className="lg:col-start-1">
            <p className="max-w-xl text-2xl leading-snug text-[#1b1a17] md:text-[1.7rem]">{t("hero.title")}</p>
            <p className="mt-5 max-w-xl text-lg leading-8 text-[#4a463f]">{t("hero.intro")}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex h-12 cursor-pointer items-center bg-[#1a5f7a] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#175368]"
              >
                {t("hero.projects")}
              </a>
              <a
                href={LINKS.resume}
                download
                className="inline-flex h-12 cursor-pointer items-center border border-[#1a5f7a] px-6 text-sm font-semibold text-[#1a5f7a] transition-colors hover:bg-white"
              >
                {t("hero.resume")}
              </a>
              <a
                href="#contact"
                className="inline-flex h-12 cursor-pointer items-center px-1 text-sm font-semibold text-[#1b1a17] underline-offset-4 hover:underline"
              >
                {t("hero.contact")}
              </a>
            </div>
          </div>
        </div>
      </div>

      <dl className="border-t border-[#e6e0d6]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 md:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.id} className="border-[#e6e0d6] px-5 py-7 md:border-e md:px-8 md:last:border-e-0">
              <dd className="simple-num text-[2.15rem] leading-none text-[#1a5f7a]">{formatStat(stat.value, stat.suffix)}</dd>
              <dt className="mt-2 text-sm leading-6 text-[#5f5a52]">{about(`stats.${stat.id}`)}</dt>
            </div>
          ))}
        </div>
      </dl>
    </section>
  );
}

import { getTranslations } from "next-intl/server";
import ContactForm from "@/components/forms/ContactForm";
import { LINKS } from "@/lib/portfolio-data";
import SimpleReveal from "./SimpleReveal";

export default async function SimpleContact() {
  const t = await getTranslations("Simple.contact");

  return (
    <section id="contact" aria-labelledby="simple-contact-title" className="scroll-mt-28 bg-[#1a5f7a] text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:px-8 lg:grid-cols-2">
        <SimpleReveal>
          <p className="simple-num text-sm text-[#d7eef5]">06</p>
          <h2 id="simple-contact-title" className="simple-title mt-2 text-4xl md:text-5xl">
            {t("title")}
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-8 text-white/85">{t("lead")}</p>
          <ul className="mt-8 space-y-4 text-base">
            <li>
              <span className="block text-sm text-white/70">{t("email")}</span>
              <a href={`mailto:${LINKS.email}`} className="font-medium text-white hover:underline">
                {LINKS.email}
              </a>
            </li>
            <li>
              <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="font-medium text-white hover:underline">
                {t("github")}
              </a>
            </li>
            <li>
              <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="font-medium text-white hover:underline">
                {t("linkedin")}
              </a>
            </li>
            <li>
              <a href={LINKS.resume} download className="font-medium text-white hover:underline">
                {t("resume")}
              </a>
            </li>
          </ul>
        </SimpleReveal>
        <div className="rounded-2xl bg-[#f6f4ef] p-6 text-[#1b1a17]">
          <h3 className="simple-title mb-5 text-2xl">{t("formTitle")}</h3>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

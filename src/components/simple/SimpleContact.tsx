import { getTranslations } from "next-intl/server";
import ContactForm from "@/components/forms/ContactForm";
import { LINKS } from "@/lib/portfolio-data";
import SimpleReveal from "./SimpleReveal";
import SimpleSectionHead from "./SimpleSectionHead";

const CONTACT_ROWS = [
  {
    key: "email",
    href: `mailto:${LINKS.email}`,
    value: LINKS.email,
  },
  {
    key: "github",
    href: LINKS.github,
    value: "github.com/alirezab7394",
    external: true,
  },
  {
    key: "linkedin",
    href: LINKS.linkedin,
    valueKey: "linkedinValue",
    external: true,
  },
  {
    key: "resume",
    labelKey: "resumeLabel",
    href: LINKS.resume,
    download: true,
  },
] as const;

export default async function SimpleContact() {
  const t = await getTranslations("Simple.contact");

  return (
    <section id="contact" aria-labelledby="simple-contact-title" className="scroll-mt-28 border-t border-[#e6e0d6] bg-[#f6f4ef]">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8">
        <SimpleReveal>
          <SimpleSectionHead title={t("title")} lead={t("lead")} titleId="simple-contact-title" />
          <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start">
            <ul className="divide-y divide-[#e6e0d6] border-y border-[#e6e0d6]">
              {CONTACT_ROWS.map((row) => (
                <li key={row.key} className="grid gap-1 py-5 sm:grid-cols-[7.5rem_1fr] sm:items-baseline">
                  <p className="text-sm text-[#1a5f7a]">{t("labelKey" in row ? row.labelKey : row.key)}</p>
                  <a
                    href={row.href}
                    {...("external" in row && row.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    {...("download" in row && row.download ? { download: true } : {})}
                    className="cursor-pointer break-all text-lg font-medium text-[#1b1a17] underline-offset-4 transition-colors hover:text-[#1a5f7a] hover:underline"
                  >
                    {"value" in row ? row.value : t("valueKey" in row ? row.valueKey : "resume")}
                  </a>
                </li>
              ))}
            </ul>
            <div className="border border-[#ddd6cb] bg-white p-6 md:p-8">
              <h3 className="simple-title mb-6 text-2xl text-[#1b1a17]">{t("formTitle")}</h3>
              <ContactForm />
            </div>
          </div>
        </SimpleReveal>
      </div>
    </section>
  );
}

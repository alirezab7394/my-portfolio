import { getTranslations } from "next-intl/server";
import { Link } from "@/navigation";

export default async function SimpleFooter({ locale }: { locale: string }) {
  const t = await getTranslations("Simple");
  const year = locale === "fa" ? new Date().getFullYear().toLocaleString("fa-IR") : String(new Date().getFullYear());

  return (
    <footer className="bg-[#134756] text-white/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm md:flex-row md:items-center md:justify-between md:px-8">
        <p>{t("footer.rights", { year })}</p>
        <div className="flex flex-wrap gap-4">
          <p>{t("footer.note")}</p>
          <Link href="/watch" className="font-medium text-white hover:underline">
            {t("watchVersion")}
          </Link>
        </div>
      </div>
    </footer>
  );
}

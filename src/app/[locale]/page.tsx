import type { Metadata, Viewport } from "next";
import { getTranslations } from "next-intl/server";
import SimplePortfolio from "@/components/simple/SimplePortfolio";
import { baseMetadata } from "@/lib/metadata";

export const viewport: Viewport = {
  themeColor: "#f6f4ef",
  colorScheme: "light",
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Simple.meta" });
  const title = `${t("title")} | ${baseMetadata.title}`;
  const description = t("description");
  const path = `/${locale}`;

  return {
    title,
    description,
    alternates: {
      canonical: path,
      languages: {
        en: "/en",
        fa: "/fa",
      },
    },
    openGraph: {
      title,
      description,
      url: `${baseMetadata.url}${path}`,
      locale: locale === "fa" ? "fa_IR" : "en_US",
    },
  };
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <SimplePortfolio locale={locale} />;
}

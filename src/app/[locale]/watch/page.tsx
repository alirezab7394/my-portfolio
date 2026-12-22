import type { Metadata, Viewport } from "next";
import TimeEngineered from "@/components/layout/TimeEngineered";
import { baseMetadata } from "@/lib/metadata";

export const viewport: Viewport = {
  themeColor: "#07080A",
  colorScheme: "dark",
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const title = `Watch portfolio | ${baseMetadata.title}`;
  const path = `/${locale}/watch`;

  return {
    title,
    description: baseMetadata.description,
    alternates: {
      canonical: path,
      languages: {
        en: "/en/watch",
        fa: "/fa/watch",
      },
    },
    openGraph: {
      title,
      description: baseMetadata.description,
      url: `${baseMetadata.url}${path}`,
      locale: locale === "fa" ? "fa_IR" : "en_US",
    },
  };
}

export default function WatchPage() {
  return <TimeEngineered />;
}

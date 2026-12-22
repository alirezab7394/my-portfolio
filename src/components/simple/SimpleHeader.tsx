"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link, locales, usePathname, useRouter } from "@/navigation";

const SECTIONS = ["about", "experience", "projects", "skills", "education", "contact"] as const;

export default function SimpleHeader() {
  const t = useTranslations("Simple");
  const locale = useLocale();
  const nextLocale = locale === "en" ? "fa" : "en";
  const canSwitchLanguage = locales.length > 1;
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#e6e0d6] bg-[#f6f4ef]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8">
        <a href="#top" className="flex min-w-0 items-center gap-3">
          <span className="simple-title flex h-10 w-10 items-center justify-center rounded-full border border-[#1a5f7a]/25 text-lg text-[#1a5f7a]">
            ab
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold text-[#1b1a17]">{t("hero.name")}</span>
            <span className="block truncate text-xs text-[#1a5f7a]">{t("hero.eyebrow")}</span>
          </span>
        </a>

        <nav aria-label={t("navLabel")} className="hidden items-center gap-6 lg:flex">
          {SECTIONS.map((id) => (
            <a key={id} href={`#${id}`} className="text-sm text-[#4a463f] transition-colors hover:text-[#1a5f7a]">
              {t(`nav.${id}`)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/watch"
            className="hidden rounded-full border border-[#1a5f7a]/25 px-3 py-2 text-sm text-[#1a5f7a] transition-colors hover:bg-white sm:inline-flex"
          >
            {t("watchVersion")}
          </Link>
          {canSwitchLanguage ? (
            <button
              type="button"
              onClick={() => router.replace(pathname, { locale: nextLocale })}
              lang={nextLocale}
              aria-label={t("language")}
              className="rounded-full border border-[#ddd6cb] px-3 py-2 text-sm text-[#1b1a17] transition-colors hover:border-[#1a5f7a] hover:text-[#1a5f7a]"
            >
              {nextLocale === "fa" ? "فا" : "EN"}
            </button>
          ) : null}
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#ddd6cb] text-[#1b1a17] lg:hidden"
            aria-expanded={open}
            aria-controls="simple-mobile-nav"
            aria-label={open ? t("closeMenu") : t("menu")}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav id="simple-mobile-nav" aria-label={t("navLabel")} className="border-t border-[#e6e0d6] px-5 py-4 lg:hidden">
          <ul className="flex flex-col gap-3">
            {SECTIONS.map((id) => (
              <li key={id}>
                <a href={`#${id}`} className="block text-base text-[#1b1a17]" onClick={() => setOpen(false)}>
                  {t(`nav.${id}`)}
                </a>
              </li>
            ))}
            <li>
              <Link href="/watch" className="block text-base text-[#1a5f7a]" onClick={() => setOpen(false)}>
                {t("watchVersion")}
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}

      <div className="h-[2px] bg-[#e6e0d6]" aria-hidden="true">
        <div className="h-full bg-[#1a5f7a] transition-[width] duration-150" style={{ width: `${progress * 100}%` }} />
      </div>
    </header>
  );
}

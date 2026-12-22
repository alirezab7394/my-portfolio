"use client";

import { Toaster } from "sonner";
import { useLocale } from "next-intl";

export default function SimpleShell({ children }: { children: React.ReactNode }) {
  const locale = useLocale();

  return (
    <>
      {children}
      <Toaster position="bottom-center" dir={locale === "fa" ? "rtl" : "ltr"} />
    </>
  );
}

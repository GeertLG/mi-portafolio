"use client";
import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations("Footer");
  const year = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-gray-200 dark:border-zinc-800 text-center text-gray-500 text-sm">
      <p>© {year} Edgar Portfolio. {t("rights")}</p>
    </footer>
  );
}
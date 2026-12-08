"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { useApp } from "@/context/AppProviders";
import { UI_COPY } from "@/data/content";

export function Footer() {
  const { lang } = useApp();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-stone-200/80 bg-stone-50 py-8 dark:border-stone-800/80 dark:bg-stone-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-stone-500 sm:flex-row sm:px-6 lg:px-8 dark:text-stone-400">
        <p>{UI_COPY.footer.builtWith[lang]}</p>

        <p className="hidden font-[family-name:var(--font-mono)] sm:block">
          {UI_COPY.footer.shortcutHint[lang]}
        </p>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-3 py-1.5 font-medium text-stone-700 transition-colors hover:border-stone-300 hover:text-stone-950 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300 dark:hover:border-stone-700 dark:hover:text-stone-100"
        >
          <span>{UI_COPY.footer.backToTop[lang]}</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  );
}

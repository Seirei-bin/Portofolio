"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { useApp } from "@/context/AppProviders";
import { UI_COPY } from "@/data/content";
import { PROFILE } from "@/data/profile";

const NAV_ITEMS = [
  { id: "about", key: "about" },
  { id: "projects", key: "projects" },
  { id: "experience", key: "experience" },
  { id: "skills", key: "skills" },
  { id: "contact", key: "contact" },
] as const;

export function Navbar() {
  const { lang, setLang, theme, toggleTheme, setCommandOpen } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-stone-50/80 backdrop-blur-md dark:border-stone-800/80 dark:bg-stone-950/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#"
          className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-stone-950 dark:text-stone-50"
        >
          {PROFILE.shortName}
          <span className="text-emerald-700 dark:text-emerald-400">.</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-stone-600 transition-colors hover:bg-stone-100 hover:text-stone-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700/40 dark:text-stone-400 dark:hover:bg-stone-900 dark:hover:text-stone-50"
            >
              {UI_COPY.nav[item.key][lang]}
            </button>
          ))}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          {/* Command Palette Trigger */}
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            className="hidden items-center gap-2 rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-500 transition-colors hover:border-stone-300 hover:text-stone-900 sm:inline-flex dark:border-stone-800 dark:bg-stone-900 dark:text-stone-400 dark:hover:border-stone-700 dark:hover:text-stone-100"
            aria-label={UI_COPY.nav.commandHint[lang]}
          >
            <Search className="h-3.5 w-3.5" />
            <span>{UI_COPY.nav.commandHint[lang]}</span>
            <kbd className="rounded border border-stone-200 bg-stone-50 px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] text-stone-500 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-400">
              Ctrl K
            </kbd>
          </button>

          {/* Language Switcher */}
          <div
            className="inline-flex items-center rounded-lg border border-stone-200 bg-white p-0.5 dark:border-stone-800 dark:bg-stone-900"
            role="group"
            aria-label="Language"
          >
            {(["id", "en"] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={`rounded-md px-2 py-1 text-xs font-semibold uppercase transition-colors ${
                  lang === code
                    ? "bg-stone-950 text-white dark:bg-stone-100 dark:text-stone-950"
                    : "text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100"
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-600 transition-colors hover:border-stone-300 hover:text-stone-950 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-400 dark:hover:border-stone-700 dark:hover:text-stone-50"
            aria-label={
              theme === "light" ? "Switch to dark mode" : "Switch to light mode"
            }
          >
            {theme === "light" ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-700 md:hidden dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300"
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-stone-200/80 bg-white md:hidden dark:border-stone-800/80 dark:bg-stone-950"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className="rounded-lg px-3 py-2 text-left text-sm font-medium text-stone-700 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-stone-900"
                >
                  {UI_COPY.nav[item.key][lang]}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setCommandOpen(true);
                }}
                className="mt-1 flex items-center gap-2 rounded-lg border border-stone-200 px-3 py-2 text-left text-sm font-medium text-stone-600 dark:border-stone-800 dark:text-stone-400"
              >
                <Search className="h-4 w-4" />
                <span>{UI_COPY.nav.commandHint[lang]} (Ctrl K)</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  Code2,
  Copy,
  Download,
  FolderKanban,
  Globe,
  Layers,
  Mail,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { useApp } from "@/context/AppProviders";
import { FEATURED_PROJECTS, UI_COPY } from "@/data/content";
import { PROFILE } from "@/data/profile";
import { scrollToSection } from "@/lib/utils";

interface CommandItem {
  id: string;
  group: "navigation" | "projects" | "actions";
  label: string;
  hint?: string;
  icon: React.ReactNode;
  run: () => void;
}

export function CommandPalette() {
  const {
    lang,
    toggleLang,
    theme,
    toggleTheme,
    copyEmail,
    downloadCv,
    isCommandOpen,
    setCommandOpen,
    setSelectedProjectId,
  } = useApp();

  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const closePalette = () => {
    setCommandOpen(false);
    setQuery("");
    setActiveIndex(0);
  };

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (isCommandOpen) {
          closePalette();
        } else {
          setQuery("");
          setActiveIndex(0);
          setCommandOpen(true);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const items = useMemo<CommandItem[]>(() => {
    const scrollTo = (id: string) => {
      setCommandOpen(false);
      requestAnimationFrame(() => scrollToSection(id, -64));
    };

    const navItems: CommandItem[] = [
      {
        id: "nav-about",
        group: "navigation",
        label: UI_COPY.nav.about[lang],
        icon: <Layers className="h-4 w-4" />,
        run: () => scrollTo("about"),
      },
      {
        id: "nav-projects",
        group: "navigation",
        label: UI_COPY.nav.projects[lang],
        icon: <FolderKanban className="h-4 w-4" />,
        run: () => scrollTo("projects"),
      },
      {
        id: "nav-experience",
        group: "navigation",
        label: UI_COPY.nav.experience[lang],
        icon: <Briefcase className="h-4 w-4" />,
        run: () => scrollTo("experience"),
      },
      {
        id: "nav-skills",
        group: "navigation",
        label: UI_COPY.nav.skills[lang],
        icon: <Code2 className="h-4 w-4" />,
        run: () => scrollTo("skills"),
      },
      {
        id: "nav-contact",
        group: "navigation",
        label: UI_COPY.nav.contact[lang],
        icon: <Mail className="h-4 w-4" />,
        run: () => scrollTo("contact"),
      },
    ];

    const projectItems: CommandItem[] = FEATURED_PROJECTS.map((project) => ({
      id: `proj-${project.id}`,
      group: "projects",
      label: `${project.title} — ${project.subtitle}`,
      hint: project.stack.slice(0, 2).join(" • "),
      icon: <FolderKanban className="h-4 w-4 text-emerald-700" />,
      run: () => {
        setCommandOpen(false);
        setSelectedProjectId(project.id);
      },
    }));

    const actionItems: CommandItem[] = [
      {
        id: "act-copy-email",
        group: "actions",
        label: UI_COPY.contact.copyEmail[lang],
        hint: PROFILE.email,
        icon: <Copy className="h-4 w-4" />,
        run: () => {
          setCommandOpen(false);
          copyEmail();
        },
      },
      {
        id: "act-download-cv",
        group: "actions",
        label: UI_COPY.contact.downloadCv[lang],
        icon: <Download className="h-4 w-4" />,
        run: () => {
          setCommandOpen(false);
          downloadCv();
        },
      },
      {
        id: "act-lang",
        group: "actions",
        label:
          lang === "id"
            ? "Switch Language to English (EN)"
            : "Ganti Bahasa ke Indonesia (ID)",
        icon: <Globe className="h-4 w-4" />,
        run: () => {
          toggleLang();
          setCommandOpen(false);
        },
      },
      {
        id: "act-theme",
        group: "actions",
        label:
          theme === "light"
            ? lang === "id"
              ? "Aktifkan Mode Gelap"
              : "Switch to Dark Mode"
            : lang === "id"
              ? "Aktifkan Mode Terang"
              : "Switch to Light Mode",
        icon:
          theme === "light" ? (
            <Moon className="h-4 w-4" />
          ) : (
            <Sun className="h-4 w-4" />
          ),
        run: () => {
          toggleTheme();
          setCommandOpen(false);
        },
      },
      {
        id: "act-github",
        group: "actions",
        label: `GitHub (${PROFILE.githubHandle})`,
        icon: <GitHubIcon className="h-4 w-4" />,
        run: () => {
          setCommandOpen(false);
          window.open(PROFILE.github, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "act-linkedin",
        group: "actions",
        label: `LinkedIn (${PROFILE.linkedinHandle})`,
        icon: <LinkedInIcon className="h-4 w-4" />,
        run: () => {
          setCommandOpen(false);
          window.open(PROFILE.linkedin, "_blank", "noopener,noreferrer");
        },
      },
    ];

    return [...navItems, ...projectItems, ...actionItems];
  }, [
    lang,
    theme,
    copyEmail,
    downloadCv,
    toggleLang,
    toggleTheme,
    setCommandOpen,
    setSelectedProjectId,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q))
    );
  }, [items, query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      closePalette();
      return;
    }
    if (filtered.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[activeIndex]?.run();
    }
  };

  return (
    <AnimatePresence>
      {isCommandOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={closePalette}
          className="fixed inset-0 z-50 flex items-start justify-center bg-stone-950/60 px-4 pt-20 backdrop-blur-sm sm:pt-28"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xl dark:border-stone-800 dark:bg-stone-900"
          >
            {/* Input Row */}
            <div className="flex items-center gap-3 border-b border-stone-200 px-4 py-3 dark:border-stone-800">
              <Search className="h-4 w-4 shrink-0 text-stone-400" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder={UI_COPY.palette.placeholder[lang]}
                className="w-full bg-transparent text-sm text-stone-950 placeholder:text-stone-400 focus:outline-none dark:text-stone-50"
              />
              <button
                type="button"
                onClick={closePalette}
                className="rounded-md p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-stone-800 dark:hover:text-stone-200"
                aria-label="Close command palette"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-sm text-stone-500 dark:text-stone-400">
                  {UI_COPY.palette.empty[lang]}
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.run}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                        isActive
                          ? "bg-emerald-50 text-emerald-950 dark:bg-emerald-700/15 dark:text-emerald-100"
                          : "text-stone-700 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-stone-800/70"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-stone-500 dark:text-stone-400">
                          {item.icon}
                        </span>
                        <span className="font-medium">{item.label}</span>
                      </div>
                      {item.hint && (
                        <span className="hidden font-[family-name:var(--font-mono)] text-[11px] text-stone-400 sm:inline">
                          {item.hint}
                        </span>
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

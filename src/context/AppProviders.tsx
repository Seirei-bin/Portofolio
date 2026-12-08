"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Info } from "lucide-react";
import { Lang, UI_COPY } from "@/data/content";
import { PROFILE } from "@/data/profile";

type Theme = "light" | "dark";

interface ToastItem {
  id: number;
  message: string;
  variant: "success" | "info";
}

interface AppContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  theme: Theme;
  toggleTheme: () => void;
  showToast: (message: string, variant?: "success" | "info") => void;
  copyEmail: () => Promise<void>;
  downloadCv: () => Promise<void>;
  isCommandOpen: boolean;
  setCommandOpen: (open: boolean) => void;
  selectedProjectId: string | null;
  setSelectedProjectId: (id: string | null) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("id");
  const [theme, setThemeState] = useState<Theme>("light");
  const [toast, setToast] = useState<ToastItem | null>(null);
  const [isCommandOpen, setCommandOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      try {
        const savedLang = localStorage.getItem("portfolio-lang");
        if (savedLang === "id" || savedLang === "en") {
          setLangState(savedLang);
        }
        const savedTheme = localStorage.getItem("portfolio-theme");
        if (savedTheme === "dark") {
          setThemeState("dark");
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
      } catch {
        // Ignore storage access issues
      }
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem("portfolio-lang", next);
    } catch {
      // Ignore storage access issues
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === "id" ? "en" : "id");
  }, [lang, setLang]);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: Theme = prev === "light" ? "dark" : "light";
      if (next === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      try {
        localStorage.setItem("portfolio-theme", next);
      } catch {
        // Ignore storage access issues
      }
      return next;
    });
  }, []);

  const showToast = useCallback(
    (message: string, variant: "success" | "info" = "success") => {
      const id = Date.now();
      setToast({ id, message, variant });
      window.setTimeout(() => {
        setToast((current) => (current?.id === id ? null : current));
      }, 3200);
    },
    []
  );

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast(UI_COPY.hero.emailCopied[lang], "success");
    } catch {
      showToast(PROFILE.email, "info");
    }
  }, [lang, showToast]);

  const downloadCv = useCallback(async () => {
    try {
      const res = await fetch(PROFILE.cvFile, { method: "HEAD" });
      if (res.ok) {
        const link = document.createElement("a");
        link.href = PROFILE.cvFile;
        link.download = PROFILE.cvDownloadName;
        document.body.appendChild(link);
        link.click();
        link.remove();
        return;
      }
    } catch {
      // Fall through to toast
    }
    showToast(UI_COPY.hero.cvMissing[lang], "info");
  }, [lang, showToast]);

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        theme,
        toggleTheme,
        showToast,
        copyEmail,
        downloadCv,
        isCommandOpen,
        setCommandOpen,
        selectedProjectId,
        setSelectedProjectId,
      }}
    >
      {children}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-full border border-stone-200 bg-white/95 px-4 py-2.5 text-sm font-medium text-stone-900 shadow-lg backdrop-blur-md dark:border-stone-800 dark:bg-stone-900/95 dark:text-stone-100"
            role="status"
            aria-live="polite"
          >
            {toast.variant === "success" ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
            ) : (
              <Info className="h-4 w-4 shrink-0 text-emerald-700" />
            )}
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside AppProviders");
  }
  return ctx;
}

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function withBasePath(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${BASE_PATH}${path}`;
}

interface LenisLike {
  scrollTo: (
    target: HTMLElement | number,
    options?: { offset?: number; duration?: number }
  ) => void;
}

declare global {
  interface Window {
    __lenis?: LenisLike;
  }
}

export function scrollToSection(id: string, offset = -64) {
  const el = document.getElementById(id);
  if (!el) return;

  if (typeof window !== "undefined" && window.__lenis) {
    window.__lenis.scrollTo(el, { offset });
    return;
  }

  const top = el.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top, behavior: "smooth" });
}

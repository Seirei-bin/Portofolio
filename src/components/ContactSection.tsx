"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Copy,
  Download,
  Mail,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { useApp } from "@/context/AppProviders";
import { UI_COPY } from "@/data/content";
import { PROFILE } from "@/data/profile";

export function ContactSection() {
  const { lang, copyEmail, downloadCv } = useApp();

  return (
    <section
      id="contact"
      className="scroll-mt-12 border-t border-stone-200/80 bg-white py-14 sm:py-16 dark:border-stone-800/80 dark:bg-stone-950"
    >
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
        >
          <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-wider text-emerald-700 uppercase dark:text-emerald-400">
            {UI_COPY.contact.eyebrow[lang]}
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-stone-950 sm:text-4xl dark:text-stone-50">
            {UI_COPY.contact.title[lang]}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-stone-600 dark:text-stone-400">
            {UI_COPY.contact.subtitle[lang]}
          </p>

          {/* Clean Tactile Action Buttons (balanced grid on mobile, inline on sm+) */}
          <div className="mx-auto mt-8 grid max-w-md grid-cols-2 gap-2.5 sm:mt-9 sm:flex sm:max-w-none sm:flex-wrap sm:items-center sm:justify-center sm:gap-3">
            {/* Primary: Send Email */}
            <a
              href={`mailto:${PROFILE.email}`}
              className="col-span-2 inline-flex items-center justify-center gap-2 rounded-xl bg-stone-950 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-stone-800 sm:col-span-1 dark:bg-white dark:text-stone-950 dark:hover:bg-stone-200"
            >
              <Mail className="h-4 w-4" />
              <span>{UI_COPY.contact.sendEmail[lang]}</span>
              <ArrowUpRight className="h-4 w-4 opacity-70" />
            </a>

            {/* Secondary: Copy Email */}
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm font-semibold text-stone-900 shadow-xs transition-all hover:-translate-y-0.5 hover:border-stone-300 hover:bg-stone-50 sm:px-5 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-100 dark:hover:border-stone-700 dark:hover:bg-stone-800"
            >
              <Copy className="h-4 w-4 text-stone-500" />
              <span>{UI_COPY.contact.copyEmail[lang]}</span>
            </button>

            {/* Download CV */}
            <button
              type="button"
              onClick={downloadCv}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-stone-200/80 bg-stone-100/80 px-4 py-3 text-sm font-medium text-stone-700 transition-all hover:-translate-y-0.5 hover:bg-stone-200/70 sm:order-last sm:px-5 dark:border-stone-800 dark:bg-stone-900/60 dark:text-stone-300 dark:hover:bg-stone-800"
            >
              <Download className="h-4 w-4 text-stone-500" />
              <span>{UI_COPY.contact.downloadCv[lang]}</span>
            </button>

            {/* GitHub */}
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm font-semibold text-stone-900 shadow-xs transition-all hover:-translate-y-0.5 hover:border-stone-300 hover:bg-stone-50 sm:px-5 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-100 dark:hover:border-stone-700 dark:hover:bg-stone-800"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>{UI_COPY.contact.openGithub[lang]}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-stone-400" />
            </a>

            {/* LinkedIn */}
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm font-semibold text-stone-900 shadow-xs transition-all hover:-translate-y-0.5 hover:border-stone-300 hover:bg-stone-50 sm:px-5 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-100 dark:hover:border-stone-700 dark:hover:bg-stone-800"
            >
              <LinkedInIcon className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
              <span>{UI_COPY.contact.openLinkedin[lang]}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-stone-400" />
            </a>
          </div>

          <p className="mt-6 font-[family-name:var(--font-mono)] text-xs text-stone-500 dark:text-stone-400">
            {PROFILE.email}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

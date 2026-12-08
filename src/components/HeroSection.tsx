"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowDownRight,
  Download,
  Mail,
} from "lucide-react";
import { useApp } from "@/context/AppProviders";
import { UI_COPY } from "@/data/content";
import { PROFILE } from "@/data/profile";
import { scrollToSection } from "@/lib/utils";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

export function HeroSection() {
  const { lang, copyEmail, downloadCv } = useApp();
  const [photoMissing, setPhotoMissing] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollY } = useScroll();

  const smoothY = useSpring(scrollY, {
    stiffness: 120,
    damping: 24,
    mass: 0.25,
  });

  // Clean multi-layer scroll parallax transforms (desktop only so mobile stack never collides)
  const gridY = useTransform(smoothY, [0, 520], [0, 110]);
  const textY = useTransform(smoothY, [0, 520], [0, 40]);
  const photoY = useTransform(smoothY, [0, 520], [0, -45]);

  const handleProjectsClick = () => {
    scrollToSection("projects", -64);
  };

  return (
    <section className="relative overflow-hidden border-b border-stone-200/80 bg-stone-50/50 dark:border-stone-800/80 dark:bg-stone-950">
      {/* Parallax Dot Grid Layer */}
      <motion.div
        style={{ y: gridY }}
        className="bg-dot-grid pointer-events-none absolute -inset-y-24 inset-x-0 opacity-75"
        aria-hidden="true"
      />

      {/* Subtle Radial Glow */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-emerald-700/[0.045] blur-3xl dark:bg-emerald-500/[0.07]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-6 pb-10 sm:px-6 sm:pt-8 sm:pb-12 lg:px-8 lg:pt-10 lg:pb-14">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Content Column: Outer Parallax Wrapper + Inner Entrance */}
          <motion.div
            style={isDesktop ? { y: textY } : undefined}
            className="lg:col-span-7"
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
            >
              <p className="font-[family-name:var(--font-mono)] text-xs font-medium tracking-wider text-stone-500 uppercase dark:text-stone-400">
                {UI_COPY.hero.greeting[lang]}
              </p>

              <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-stone-950 sm:text-5xl sm:leading-[1.08] dark:text-stone-50">
                {PROFILE.name}
              </h1>

              <p className="mt-2.5 font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-emerald-700 sm:mt-3 sm:text-2xl dark:text-emerald-400">
                {UI_COPY.hero.roleBadge[lang]}
              </p>

              <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-stone-600 sm:mt-4 sm:text-base dark:text-stone-400">
                {UI_COPY.hero.description[lang]}
              </p>

              {/* Primary & Secondary Action Buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleProjectsClick}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-stone-950 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-stone-800 sm:px-5 dark:bg-white dark:text-stone-950 dark:hover:bg-stone-200"
                >
                  <span>{UI_COPY.hero.ctaProjects[lang]}</span>
                  <ArrowDownRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={downloadCv}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm font-semibold text-stone-900 shadow-xs transition-all hover:-translate-y-0.5 hover:border-stone-300 hover:bg-stone-50 sm:px-5 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-100 dark:hover:border-stone-700 dark:hover:bg-stone-800"
                >
                  <Download className="h-4 w-4" />
                  <span>{UI_COPY.hero.ctaCv[lang]}</span>
                </button>
              </div>

              {/* Social & Email Row */}
              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-stone-500 sm:gap-x-4 sm:text-sm dark:text-stone-400">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-transparent px-2 py-1 font-medium transition-colors hover:border-stone-200 hover:bg-white hover:text-stone-950 dark:hover:border-stone-800 dark:hover:bg-stone-900 dark:hover:text-stone-100"
                >
                  <GitHubIcon className="h-4 w-4 shrink-0" />
                  <span>{PROFILE.githubHandle}</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-transparent px-2 py-1 font-medium transition-colors hover:border-stone-200 hover:bg-white hover:text-stone-950 dark:hover:border-stone-800 dark:hover:bg-stone-900 dark:hover:text-stone-100"
                >
                  <LinkedInIcon className="h-4 w-4 shrink-0" />
                  <span>{PROFILE.linkedinHandle}</span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  title={UI_COPY.hero.copyEmail[lang]}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-transparent px-2 py-1 font-medium break-all transition-colors hover:border-stone-200 hover:bg-white hover:text-stone-950 sm:break-normal dark:hover:border-stone-800 dark:hover:bg-stone-900 dark:hover:text-stone-100"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  <span>{PROFILE.email}</span>
                </button>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Editorial Profile Photo Column with Parallax */}
          <div className="relative mx-auto w-full max-w-[260px] sm:max-w-[300px] lg:col-span-5 lg:max-w-none">
            <motion.div style={isDesktop ? { y: photoY } : undefined}>
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                className="relative mx-auto aspect-[4/5] w-full max-w-[260px] overflow-hidden rounded-2xl bg-stone-100 shadow-xl shadow-stone-950/10 sm:max-w-[300px] lg:max-w-[320px] dark:bg-stone-950 dark:shadow-black/40"
              >
                {!photoMissing ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={PROFILE.profileImage}
                    alt={PROFILE.name}
                    onError={() => setPhotoMissing(true)}
                    className="h-full w-full origin-[48%_88%] scale-[1.48] object-cover object-bottom"
                  />
                ) : (
                  /* Clean Editorial Monogram Slot until profile.jpg is dropped */
                  <div className="bg-dot-grid flex h-full w-full flex-col items-center justify-between p-6 text-center">
                    <div className="flex w-full items-center justify-between text-[11px] font-medium text-stone-400">
                      <span className="font-[family-name:var(--font-mono)]">
                        PORTFOLIO // 2026
                      </span>
                      <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-emerald-600 dark:text-emerald-400">
                        Active
                      </span>
                    </div>

                    <div className="flex flex-col items-center">
                      <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-emerald-700/20 bg-emerald-700/10 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-emerald-700 dark:text-emerald-400">
                        {PROFILE.initials}
                      </div>
                      <p className="mt-4 font-[family-name:var(--font-display)] text-base font-semibold text-stone-900 dark:text-stone-100">
                        {PROFILE.name}
                      </p>
                      <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                        {UI_COPY.hero.roleBadge[lang]}
                      </p>
                    </div>

                    <div className="w-full rounded-xl border border-stone-200/80 bg-white/80 px-3 py-2 text-[11px] text-stone-500 backdrop-blur-sm dark:border-stone-800 dark:bg-stone-900/80 dark:text-stone-400">
                      {UI_COPY.hero.photoSlotBadge[lang]}
                    </div>
                  </div>
                )}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

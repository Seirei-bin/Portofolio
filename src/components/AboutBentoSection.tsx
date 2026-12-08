"use client";

import React from "react";
import { motion } from "framer-motion";
import { useApp } from "@/context/AppProviders";
import { UI_COPY } from "@/data/content";

export function AboutBentoSection() {
  const { lang } = useApp();

  return (
    <section
      id="about"
      className="mx-auto max-w-6xl scroll-mt-12 px-4 py-12 sm:px-6 sm:py-14 lg:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.4 }}
      >
        <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-wider text-emerald-700 uppercase dark:text-emerald-400">
          {UI_COPY.about.eyebrow[lang]}
        </p>

        {/* Clean 2-Column Editorial Layout (no nested boxes) */}
        <div className="mt-4 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Natural Bio */}
          <div className="lg:col-span-7">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-stone-950 sm:text-3xl sm:leading-tight dark:text-stone-50">
              {UI_COPY.about.title[lang]}
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-stone-600 sm:text-base dark:text-stone-400">
              <p>{UI_COPY.about.paragraph1[lang]}</p>
              <p>{UI_COPY.about.paragraph2[lang]}</p>
            </div>

            {/* Clean Inline Key Facts (no nested cards) */}
            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-stone-200/80 pt-6 sm:grid-cols-4 dark:border-stone-800/80">
              {UI_COPY.about.metrics.map((metric) => (
                <div key={metric.value}>
                  <p className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-stone-950 sm:text-xl dark:text-stone-50">
                    {metric.value}
                  </p>
                  <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                    {metric.label[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Clean Focus Areas */}
          <div className="flex flex-col justify-center gap-6 border-t border-stone-200/80 pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10 dark:border-stone-800/80">
            {UI_COPY.about.focusAreas.map((area, idx) => (
              <div
                key={area.title.en}
                className={
                  idx > 0
                    ? "border-t border-stone-200/80 pt-6 dark:border-stone-800/80"
                    : ""
                }
              >
                <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-stone-950 dark:text-stone-50">
                  {area.title[lang]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                  {area.desc[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

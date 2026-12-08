"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Award, GraduationCap, Users } from "lucide-react";
import { useApp } from "@/context/AppProviders";
import {
  CERTIFICATIONS_DATA,
  EDUCATION_DATA,
  EXPERIENCES,
  ORGANIZATION_DATA,
  UI_COPY,
} from "@/data/content";
import { SpotlightCard } from "./SpotlightCard";

export function ExperienceSection() {
  const { lang } = useApp();
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
  });

  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl scroll-mt-12 px-4 py-12 sm:px-6 sm:py-14 lg:px-8"
    >
      <div className="max-w-2xl">
        <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-wider text-emerald-700 uppercase dark:text-emerald-400">
          {UI_COPY.experience.eyebrow[lang]}
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-stone-950 sm:text-3xl dark:text-stone-50">
          {UI_COPY.experience.title[lang]}
        </h2>
        <p className="mt-3 text-base text-stone-600 dark:text-stone-400">
          {UI_COPY.experience.subtitle[lang]}
        </p>
      </div>

      {/* Scroll-Progress Vertical Timeline */}
      <div ref={timelineRef} className="relative mt-12 pl-6 sm:pl-10">
        {/* Background track */}
        <div
          className="absolute top-2 bottom-2 left-2 w-[2px] bg-stone-200 sm:left-3.5 dark:bg-stone-800"
          aria-hidden="true"
        />
        {/* Animated Indigo Progress Line */}
        <motion.div
          style={{ scaleY }}
          className="absolute top-2 bottom-2 left-2 w-[2px] origin-top bg-emerald-700 sm:left-3.5 dark:bg-emerald-400"
          aria-hidden="true"
        />

        <div className="space-y-8">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="relative"
            >
              {/* Timeline Node Dot */}
              <span
                className="absolute top-6 -left-[22px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-emerald-700 bg-white sm:-left-[32px] dark:border-emerald-400 dark:bg-stone-950"
                aria-hidden="true"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-700 dark:bg-emerald-400" />
              </span>

              <SpotlightCard className="p-5 sm:p-7">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-stone-950 sm:text-xl dark:text-stone-50">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                      {exp.company}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-stone-200 bg-stone-50 px-3 py-1 font-[family-name:var(--font-mono)] text-xs font-medium text-stone-700 dark:border-stone-800 dark:bg-stone-950 dark:text-stone-300">
                      {exp.period[lang]}
                    </span>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800 dark:bg-emerald-700/10 dark:text-emerald-300">
                      {exp.type[lang]}
                    </span>
                  </div>
                </div>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                  {exp.highlights[lang].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-stone-400 dark:bg-stone-600"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-stone-200/80 bg-stone-50 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] font-medium text-stone-700 dark:border-stone-800 dark:bg-stone-950 dark:text-stone-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Education, Certifications & Organization Strip */}
      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {/* Education */}
        <SpotlightCard className="p-6">
          <div className="flex items-center gap-2.5 text-emerald-700 dark:text-emerald-400">
            <GraduationCap className="h-5 w-5" />
            <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-stone-950 dark:text-stone-50">
              {UI_COPY.experience.educationTitle[lang]}
            </h3>
          </div>
          <p className="mt-3 text-sm font-semibold text-stone-900 dark:text-stone-100">
            {EDUCATION_DATA.degree[lang]}
          </p>
          <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
            {EDUCATION_DATA.university}
          </p>
          <div className="mt-2 flex flex-wrap gap-2 text-xs">
            <span className="rounded-md bg-stone-100 px-2 py-0.5 font-[family-name:var(--font-mono)] text-stone-700 dark:bg-stone-800 dark:text-stone-300">
              {EDUCATION_DATA.period}
            </span>
            <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
              {EDUCATION_DATA.gpa}
            </span>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
            {EDUCATION_DATA.thesis[lang]}
          </p>
        </SpotlightCard>

        {/* Certifications */}
        <SpotlightCard className="p-6">
          <div className="flex items-center gap-2.5 text-emerald-700 dark:text-emerald-400">
            <Award className="h-5 w-5" />
            <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-stone-950 dark:text-stone-50">
              {UI_COPY.experience.certTitle[lang]}
            </h3>
          </div>
          <ul className="mt-3 space-y-3">
            {CERTIFICATIONS_DATA.map((cert) => (
              <li
                key={cert.title}
                className="rounded-xl border border-stone-200/70 bg-stone-50/70 p-3 dark:border-stone-800 dark:bg-stone-950/60"
              >
                <p className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                  {cert.title}
                </p>
                <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                  {cert.issuer} • {cert.date[lang]}
                </p>
              </li>
            ))}
          </ul>
        </SpotlightCard>

        {/* Organization & Languages */}
        <SpotlightCard className="p-6">
          <div className="flex items-center gap-2.5 text-emerald-700 dark:text-emerald-400">
            <Users className="h-5 w-5" />
            <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-stone-950 dark:text-stone-50">
              {UI_COPY.experience.orgTitle[lang]}
            </h3>
          </div>
          <p className="mt-3 text-sm font-semibold text-stone-900 dark:text-stone-100">
            {ORGANIZATION_DATA.role[lang]}
          </p>
          <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
            {ORGANIZATION_DATA.org} ({ORGANIZATION_DATA.period})
          </p>
          <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
            {ORGANIZATION_DATA.summary[lang]}
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {ORGANIZATION_DATA.languages[lang].map((l) => (
              <span
                key={l}
                className="rounded-md border border-stone-200 bg-stone-50 px-2 py-0.5 text-[11px] font-medium text-stone-700 dark:border-stone-800 dark:bg-stone-950 dark:text-stone-300"
              >
                {l}
              </span>
            ))}
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}

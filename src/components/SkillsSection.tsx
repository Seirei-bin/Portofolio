"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2, Database, Server, Wrench } from "lucide-react";
import { useApp } from "@/context/AppProviders";
import { SKILL_GROUPS, UI_COPY } from "@/data/content";
import { SpotlightCard } from "./SpotlightCard";

const ICON_MAP = {
  code: Code2,
  database: Database,
  server: Server,
  wrench: Wrench,
};

export function SkillsSection() {
  const { lang } = useApp();

  return (
    <section
      id="skills"
      className="scroll-mt-12 border-t border-stone-200/80 bg-stone-50/40 py-12 sm:py-14 dark:border-stone-800/80 dark:bg-stone-950/60"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-wider text-emerald-700 uppercase dark:text-emerald-400">
            {UI_COPY.skills.eyebrow[lang]}
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-stone-950 sm:text-3xl dark:text-stone-50">
            {UI_COPY.skills.title[lang]}
          </h2>
          <p className="mt-3 text-base text-stone-600 dark:text-stone-400">
            {UI_COPY.skills.subtitle[lang]}
          </p>
        </motion.div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = ICON_MAP[group.iconKey];
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <SpotlightCard className="h-full p-6 sm:p-7">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-700/10 dark:text-emerald-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-stone-950 dark:text-stone-50">
                        {group.title[lang]}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-stone-500 dark:text-stone-400">
                        {group.subtitle[lang]}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-stone-200/80 bg-stone-50 px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs font-medium text-stone-800 transition-colors hover:border-emerald-300 hover:bg-emerald-50/60 dark:border-stone-800 dark:bg-stone-950 dark:text-stone-200 dark:hover:border-emerald-700/40 dark:hover:bg-emerald-700/10"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

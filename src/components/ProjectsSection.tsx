"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FolderGit2, Maximize2, ZoomOut } from "lucide-react";
import { useApp } from "@/context/AppProviders";
import { FEATURED_PROJECTS, OTHER_WORKS, UI_COPY } from "@/data/content";
import { ProjectCard } from "./ProjectCard";
import { SpotlightCard } from "./SpotlightCard";

export function ProjectsSection() {
  const { lang, setSelectedProjectId } = useApp();
  const [zoomImage, setZoomImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);

  useEffect(() => {
    if (!zoomImage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomImage(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [zoomImage]);

  return (
    <section
      id="projects"
      className="scroll-mt-12 border-t border-stone-200/80 bg-stone-50/40 py-12 sm:py-14 dark:border-stone-800/80 dark:bg-stone-950/60"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-wider text-emerald-700 uppercase dark:text-emerald-400">
            {UI_COPY.projects.eyebrow[lang]}
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-stone-950 sm:text-3xl dark:text-stone-50">
            {UI_COPY.projects.title[lang]}
          </h2>
          <p className="mt-3 text-base text-stone-600 dark:text-stone-400">
            {UI_COPY.projects.subtitle[lang]}
          </p>
        </div>

        {/* Featured Projects Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {FEATURED_PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={setSelectedProjectId}
            />
          ))}
        </div>

        {/* Research & Thesis */}
        <div className="mt-16">
          <div className="flex items-center gap-2.5">
            <FolderGit2 className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
            <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-stone-950 dark:text-stone-50">
              {UI_COPY.projects.otherTitle[lang]}
            </h3>
          </div>
          <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
            {UI_COPY.projects.otherSubtitle[lang]}
          </p>

          <div className="mt-6 grid gap-5">
            {OTHER_WORKS.map((work) => (
              <SpotlightCard key={work.id} className="overflow-hidden">
                <div className="grid items-center lg:grid-cols-12">
                  {/* Left: Showcase Image (Click to Zoom) */}
                  {work.image && (
                    <div className="border-b border-stone-200/80 bg-stone-100/80 lg:col-span-7 lg:border-r lg:border-b-0 dark:border-stone-800/80 dark:bg-stone-950">
                      <button
                        type="button"
                        onClick={() =>
                          setZoomImage({ src: work.image!, alt: work.title })
                        }
                        className="group relative block aspect-[16/9] w-full cursor-zoom-in overflow-hidden focus:outline-none"
                        aria-label={UI_COPY.projects.modal.zoomHint[lang]}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={work.image}
                          alt={work.title}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-contain transition-transform duration-300 lg:group-hover:scale-[1.015]"
                        />
                        <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-stone-950/75 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                          <Maximize2 className="h-3 w-3" />
                          <span>{UI_COPY.projects.modal.zoomHint[lang]}</span>
                        </span>
                      </button>
                    </div>
                  )}

                  {/* Right: Details & Model Summary */}
                  <div
                    className={
                      work.image ? "p-6 sm:p-7 lg:col-span-5" : "p-6 sm:p-7 lg:col-span-12"
                    }
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                          {work.context}
                        </p>
                        <h4 className="mt-1 font-[family-name:var(--font-display)] text-lg font-bold text-stone-950 sm:text-xl dark:text-stone-50">
                          {work.title}
                        </h4>
                      </div>
                      <span className="rounded-md bg-stone-100 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[11px] font-medium text-stone-600 dark:bg-stone-800 dark:text-stone-300">
                        {work.year}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                      {work.description[lang]}
                    </p>

                    {work.metrics && (
                      <div className="mt-5 grid grid-cols-2 gap-2.5">
                        {work.metrics.map((m) => (
                          <div
                            key={m.value}
                            className="rounded-xl border border-stone-200/80 bg-stone-50/80 px-3 py-2.5 dark:border-stone-800 dark:bg-stone-950/60"
                          >
                            <p className="font-[family-name:var(--font-display)] text-base font-bold text-stone-950 dark:text-stone-50">
                              {m.value}
                            </p>
                            <p className="text-[11px] text-stone-500 dark:text-stone-400">
                              {m.label[lang]}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {work.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-stone-200/80 bg-stone-50 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] text-stone-600 dark:border-stone-800 dark:bg-stone-950 dark:text-stone-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Zoom Overlay for Research Image */}
      <AnimatePresence>
        {zoomImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomImage(null)}
            className="fixed inset-0 z-50 flex cursor-zoom-out items-center justify-center bg-black/90 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-label={zoomImage.alt}
          >
            <button
              type="button"
              onClick={() => setZoomImage(null)}
              className="absolute top-5 right-5 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-md hover:bg-white/25"
            >
              <ZoomOut className="h-4 w-4" />
              <span>ESC</span>
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={zoomImage.src}
              alt={zoomImage.alt}
              className="max-h-[92vh] max-w-[94vw] rounded-xl object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Lock,
  Mail,
  Maximize2,
  X,
  ZoomOut,
} from "lucide-react";
import { LinkedInIcon } from "./BrandIcons";
import { useApp } from "@/context/AppProviders";
import { FEATURED_PROJECTS, UI_COPY } from "@/data/content";
import { PROFILE } from "@/data/profile";

export function ProjectModal() {
  const { lang, selectedProjectId, setSelectedProjectId } = useApp();
  const [zoomed, setZoomed] = useState(false);

  const project = FEATURED_PROJECTS.find((p) => p.id === selectedProjectId);

  const closeModal = () => {
    setZoomed(false);
    setSelectedProjectId(null);
  };

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (zoomed) {
          setZoomed(false);
        } else {
          setZoomed(false);
          setSelectedProjectId(null);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, zoomed, setSelectedProjectId]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/65 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-stone-200 bg-white shadow-2xl dark:border-stone-800 dark:bg-stone-900"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeModal}
              className="sticky top-4 float-right z-20 mr-4 mt-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-white/90 text-stone-700 shadow-sm backdrop-blur-md transition-colors hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800/90 dark:text-stone-200 dark:hover:bg-stone-700"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Showcase Image (Click to Zoom) */}
            <div className="relative bg-stone-100/80 dark:bg-stone-950">
              <button
                type="button"
                onClick={() => setZoomed(true)}
                className="group relative block w-full cursor-zoom-in overflow-hidden focus:outline-none"
                aria-label={UI_COPY.projects.modal.zoomHint[lang]}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  className="max-h-[420px] w-full object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                />
                <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-stone-950/75 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span>{UI_COPY.projects.modal.zoomHint[lang]}</span>
                </span>
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full bg-emerald-50 px-3 py-1 font-semibold text-emerald-800 dark:bg-emerald-700/15 dark:text-emerald-300">
                  {project.status[lang]}
                </span>
                <span className="rounded-full border border-stone-200 px-3 py-1 font-medium text-stone-600 dark:border-stone-800 dark:text-stone-400">
                  {project.role[lang]} • {project.year}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold text-stone-950 sm:text-3xl dark:text-stone-50"
              >
                {project.title} —{" "}
                <span className="font-normal text-stone-500 dark:text-stone-400">
                  {project.subtitle}
                </span>
              </h3>

              <p className="mt-3 text-base leading-relaxed text-stone-600 dark:text-stone-300">
                {project.summary[lang]}
              </p>

              {/* Challenge & Solution */}
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-stone-200/80 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-950/60">
                  <h4 className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-wider text-stone-500 uppercase dark:text-stone-400">
                    {UI_COPY.projects.modal.challenge[lang]}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                    {project.challenge[lang]}
                  </p>
                </div>

                <div className="rounded-2xl border border-stone-200/80 bg-stone-50/70 p-4 dark:border-stone-800 dark:bg-stone-950/60">
                  <h4 className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-wider text-emerald-700 uppercase dark:text-emerald-400">
                    {UI_COPY.projects.modal.solution[lang]}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                    {project.solution[lang]}
                  </p>
                </div>
              </div>

              {/* Key Features */}
              <div className="mt-6">
                <h4 className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-wider text-stone-500 uppercase dark:text-stone-400">
                  {UI_COPY.projects.modal.features[lang]}
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {project.features[lang].map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-stone-700 dark:text-stone-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="mt-6">
                <h4 className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-wider text-stone-500 uppercase dark:text-stone-400">
                  {UI_COPY.projects.modal.stack[lang]}
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-1 font-[family-name:var(--font-mono)] text-xs font-medium text-stone-800 dark:border-stone-800 dark:bg-stone-950 dark:text-stone-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Private / Request Demo Note + Action Buttons */}
              <div className="mt-7 rounded-2xl border border-stone-200/80 bg-stone-50 p-4 dark:border-stone-800 dark:bg-stone-950">
                <div className="flex items-start gap-2.5 text-xs text-stone-600 dark:text-stone-400">
                  <Lock className="mt-0.5 h-4 w-4 shrink-0 text-stone-400" />
                  <span>{UI_COPY.projects.modal.privateNote[lang]}</span>
                </div>

                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                      `Request Demo: ${project.title}`
                    )}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-stone-950 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-stone-800 dark:bg-white dark:text-stone-950 dark:hover:bg-stone-200"
                  >
                    <Mail className="h-4 w-4" />
                    <span>{UI_COPY.projects.modal.requestDemo[lang]}</span>
                  </a>

                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm font-semibold text-stone-900 transition-colors hover:bg-stone-100 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-100 dark:hover:bg-stone-800"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    <span>{UI_COPY.projects.modal.askLinkedIn[lang]}</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Zoomed Lightbox Overlay */}
          <AnimatePresence>
            {zoomed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={(e) => {
                  e.stopPropagation();
                  setZoomed(false);
                }}
                className="fixed inset-0 z-60 flex cursor-zoom-out items-center justify-center bg-black/90 p-4"
              >
                <button
                  type="button"
                  onClick={() => setZoomed(false)}
                  className="absolute top-5 right-5 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-md hover:bg-white/25"
                >
                  <ZoomOut className="h-4 w-4" />
                  <span>ESC</span>
                </button>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={`${project.title} zoomed preview`}
                  className="max-h-[92vh] max-w-[94vw] rounded-xl object-contain shadow-2xl"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

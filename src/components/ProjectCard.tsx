"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useApp } from "@/context/AppProviders";
import { FeaturedProject, UI_COPY } from "@/data/content";

interface ProjectCardProps {
  project: FeaturedProject;
  index?: number;
  onSelect: (id: string) => void;
}

function DesktopParallaxWrapper({
  index,
  children,
}: {
  index: number;
  children: React.ReactNode;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.25,
  });

  const cardParallaxY = useTransform(
    smoothProgress,
    [0, 1],
    index % 2 === 1 ? [36, -36] : [-8, 8]
  );

  return (
    <motion.div
      ref={cardRef}
      style={{ y: cardParallaxY }}
      className="will-change-transform"
    >
      {children}
    </motion.div>
  );
}

export function ProjectCard({
  project,
  index = 0,
  onSelect,
}: ProjectCardProps) {
  const { lang } = useApp();
  const [enableParallax, setEnableParallax] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const update = () => setEnableParallax(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const cardContent = (
    <article
      onClick={() => onSelect(project.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(project.id);
        }
      }}
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white transition-shadow duration-300 hover:border-stone-300 hover:shadow-xl hover:shadow-stone-950/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 lg:transition-all lg:hover:-translate-y-1 dark:border-stone-800/90 dark:bg-stone-900/70 dark:hover:border-stone-700 dark:hover:shadow-black/30"
    >
      {/* Crisp Uncropped Image Frame */}
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-stone-100 bg-stone-100/80 dark:border-stone-800/80 dark:bg-stone-950">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          alt={`${project.title} — ${project.subtitle}`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain transition-transform duration-300 lg:group-hover:scale-[1.015]"
        />
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <span className="inline-flex rounded-full border border-stone-200/80 bg-stone-50 px-2.5 py-0.5 text-[11px] font-medium text-stone-600 dark:border-stone-800 dark:bg-stone-950 dark:text-stone-400">
            {project.status[lang]}
          </span>

          <div className="mt-3 flex items-start justify-between gap-3">
            <div>
              <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-stone-950 transition-colors group-hover:text-emerald-700 dark:text-stone-50 dark:group-hover:text-emerald-400">
                {project.title}
              </h3>
              <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                {project.subtitle} • {project.year}
              </p>
            </div>
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-stone-200 text-stone-500 transition-colors group-hover:border-emerald-700 group-hover:bg-emerald-700 group-hover:text-white dark:border-stone-800 dark:text-stone-400">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
            {project.summary[lang]}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-4 dark:border-stone-800/80">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-stone-200/80 bg-stone-50 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[11px] font-medium text-stone-700 dark:border-stone-800 dark:bg-stone-950 dark:text-stone-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            {UI_COPY.projects.viewCaseStudy[lang]}
          </span>
        </div>
      </div>
    </article>
  );

  if (enableParallax) {
    return (
      <DesktopParallaxWrapper index={index}>
        {cardContent}
      </DesktopParallaxWrapper>
    );
  }

  return cardContent;
}

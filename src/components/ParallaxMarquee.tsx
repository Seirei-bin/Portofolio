"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const TOP_ITEMS = [
  "IT ENGINEER",
  "FULLSTACK WEB DEVELOPER",
  "LARAVEL 12",
  "NEXT.JS",
  "REACT",
  "SQL SERVER",
  "ERP SYSTEMS",
];

const BOTTOM_ITEMS = [
  "TASKFLOW",
  "TICKERA",
  "OKANEKU",
  "SOTO KANTIN B&B",
  "INVENTRA",
  "POSTGRESQL",
  "TAILWIND CSS",
];

export function ParallaxMarquee() {
  const bandRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: bandRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.25,
  });

  const rowOneX = useTransform(smoothProgress, [0, 1], ["2%", "-18%"]);
  const rowTwoX = useTransform(smoothProgress, [0, 1], ["-18%", "2%"]);

  return (
    <div
      ref={bandRef}
      className="overflow-hidden border-b border-zinc-200/80 bg-white/70 py-5 select-none dark:border-zinc-800/80 dark:bg-zinc-950"
      aria-hidden="true"
    >
      <div className="space-y-3">
        {/* Row 1: drifts left on scroll */}
        <motion.div
          style={{ x: rowOneX }}
          className="flex w-max items-center gap-6 whitespace-nowrap"
        >
          {[...TOP_ITEMS, ...TOP_ITEMS].map((item, idx) => (
            <span
              key={`top-${idx}`}
              className="flex items-center gap-6 font-[family-name:var(--font-display)] text-sm font-bold tracking-widest text-zinc-400 uppercase sm:text-base dark:text-zinc-600"
            >
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500/60" />
            </span>
          ))}
        </motion.div>

        {/* Row 2: drifts right on scroll */}
        <motion.div
          style={{ x: rowTwoX }}
          className="flex w-max items-center gap-3 whitespace-nowrap"
        >
          {[...BOTTOM_ITEMS, ...BOTTOM_ITEMS].map((item, idx) => (
            <span
              key={`bot-${idx}`}
              className="rounded-full border border-zinc-200/80 bg-zinc-50 px-3.5 py-1 font-[family-name:var(--font-mono)] text-xs font-medium tracking-wider text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400"
            >
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

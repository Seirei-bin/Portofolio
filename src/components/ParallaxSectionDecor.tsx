"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

interface ParallaxSectionDecorProps {
  label: string;
}

export function ParallaxSectionDecor({ label }: ParallaxSectionDecorProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.25,
  });

  const numY = useTransform(smoothProgress, [0, 1], [75, -75]);
  const orbY = useTransform(smoothProgress, [0, 1], [-55, 55]);

  return (
    <div
      ref={ref}
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Drifting subtle gradient orb */}
      <motion.div
        style={{ y: orbY }}
        className="absolute top-12 -right-24 h-72 w-72 rounded-full bg-indigo-500/6 blur-3xl dark:bg-indigo-500/10"
      />

      {/* Drifting editorial section index */}
      <motion.span
        style={{ y: numY }}
        className="absolute top-8 right-4 font-[family-name:var(--font-display)] text-[110px] leading-none font-extrabold tracking-tighter text-zinc-900/[0.035] sm:right-10 sm:text-[150px] dark:text-zinc-100/[0.04]"
      >
        {label}
      </motion.span>
    </div>
  );
}

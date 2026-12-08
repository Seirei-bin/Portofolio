"use client";

import React from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { cn } from "@/lib/utils";

interface VelocityScrollProps {
  children: React.ReactNode;
  intensity?: number;
  className?: string;
}

export function VelocityScroll({
  children,
  intensity = 2.6,
  className,
}: VelocityScrollProps) {
  const shouldReduce = useReducedMotion();
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);

  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 38,
    stiffness: 320,
    mass: 0.35,
  });

  const skewY = useTransform(
    smoothVelocity,
    [-2800, 0, 2800],
    [-intensity, 0, intensity]
  );

  const scale = useTransform(
    smoothVelocity,
    [-2800, 0, 2800],
    [0.985, 1, 0.985]
  );

  return (
    <motion.div
      style={shouldReduce ? undefined : { skewY, scale }}
      className={cn("will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}

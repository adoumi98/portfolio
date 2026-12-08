"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "article";
  "aria-labelledby"?: string;
};

/** Fades content in each time it enters the viewport, scrolling down or back up. Static when reduced motion is requested. */
export function Reveal({ children, delay = 0, className, as = "div", "aria-labelledby": labelledBy }: Props) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  if (reduce) {
    const Plain = as;
    return <Plain className={className} aria-labelledby={labelledBy}>{children}</Plain>;
  }
  return (
    <Tag
      className={className}
      aria-labelledby={labelledBy}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}

"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import type { ReactNode } from "react";

/** Thin sky-to-indigo bar under the header: fills while scrolling down, empties while scrolling up. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none absolute inset-x-0 -bottom-px h-[2px] origin-left bg-gradient-to-r from-sky-300 via-sky-400 to-indigo-500"
    />
  );
}

/** Wraps the logo: it tilts and lifts with the scroll speed and direction, then settles back. */
export function ScrollTilt({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const rotate = useSpring(useTransform(velocity, [-2500, 0, 2500], [-16, 0, 16], { clamp: true }), { stiffness: 220, damping: 18 });
  const y = useSpring(useTransform(velocity, [-2500, 0, 2500], [3, 0, -3], { clamp: true }), { stiffness: 220, damping: 18 });
  if (reduce) return <span className="inline-flex">{children}</span>;
  return (
    <motion.span className="inline-flex" style={{ rotate, y }}>
      {children}
    </motion.span>
  );
}

/** Light glows behind the navy body, moving slower than the content (parallax). */
export function NavyGlows() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0vh", reduce ? "0vh" : "-90vh"]);
  return (
    <motion.div aria-hidden="true" style={{ y }} className="navy-glows pointer-events-none fixed inset-x-0 top-0 -z-10 h-[190vh]" />
  );
}

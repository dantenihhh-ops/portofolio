"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useTheme } from "./ThemeProvider";

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX,
        transformOrigin: "0% 50%",
        backgroundColor: "var(--accent)",
      }}
      className="fixed left-0 right-0 top-0 z-50 h-1"
    />
  );
}

export function ScrollKineticBand() {
  const { theme } = useTheme();
  const bandRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: bandRef,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const phrase =
    theme === "light"
      ? "RORSCHACH EDITION // LOGIKA TERUKUR // JEJAK KARYA NYATA // "
      : "RED HOOD EDITION // SISTEM TERUJI AI // JEJAK KARYA NYATA // ";

  return (
    <div
      ref={bandRef}
      aria-hidden="true"
      className="relative my-4 overflow-hidden py-3 md:my-8"
      style={{
        backgroundColor: "var(--ink)",
        color: "var(--ink-fg)",
        transform: "rotate(-1deg)",
      }}
    >
      <motion.div
        style={{ x }}
        className="font-display flex w-max whitespace-nowrap text-2xl tracking-wider md:text-3xl"
      >
        <span>{phrase}</span>
        <span style={{ color: "var(--accent-bright)" }}>{phrase}</span>
        <span>{phrase}</span>
        <span style={{ color: "var(--accent-bright)" }}>{phrase}</span>
      </motion.div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import type { SkillSyncItem } from "@eco/shared";
import {
  formatDateID,
  formatDeltaWords,
  getInitials,
} from "@/lib/format";

interface SkillMasterySectionProps {
  skills: SkillSyncItem[];
}

function CountUpNumber({ target, active }: { target: number; active: boolean }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const duration = 680;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, active]);

  return <>{value}</>;
}

function SkillRow({
  skill,
  index,
}: {
  skill: SkillSyncItem;
  index: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.34,
        delay: index * 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="shape-card editorial-shadow p-5"
      style={{
        backgroundColor: "var(--surface)",
        marginLeft: index % 2 === 1 ? "14px" : "0px",
      }}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div
            className="font-display flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden text-lg"
            style={{
              backgroundColor: "var(--surface-2)",
              color: "var(--text)",
              borderRadius: "14px 6px 14px 6px",
            }}
          >
            {skill.logoUrl ? (
              <img
                src={skill.logoUrl}
                alt={skill.name}
                className="h-full w-full object-cover"
              />
            ) : (
              getInitials(skill.name)
            )}
          </div>
          <div>
            <h3
              className="text-base font-bold leading-snug"
              style={{ color: "var(--text)" }}
            >
              {skill.name}
            </h3>
            <p
              className="font-mono-tech mt-0.5 text-xs"
              style={{ color: "var(--muted)" }}
            >
              {skill.sessions} sesi uji · {formatDeltaWords(skill.lastDelta)}
            </p>
          </div>
        </div>

        <div className="text-right">
          <div
            className="font-mono-tech text-2xl font-bold leading-none"
            style={{ color: "var(--text)" }}
          >
            <CountUpNumber target={skill.percent} active={isInView} />%
          </div>
          <span
            className="font-mono-tech mt-1 inline-block text-[11px] uppercase"
            style={{ color: "var(--muted)" }}
          >
            {skill.level}
          </span>
        </div>
      </div>

      {/* Solid Animated Progress Bar */}
      <div
        className="shape-pill mt-4 h-3 w-full overflow-hidden"
        style={{ backgroundColor: "var(--surface-2)" }}
      >
        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: isInView ? `${skill.percent}%` : "0%" }}
          transition={{
            duration: 0.4,
            delay: 0.08 + index * 0.05,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="shape-pill h-full"
          style={{ backgroundColor: "var(--accent)" }}
        />
      </div>
    </motion.div>
  );
}

export function SkillMasterySection({ skills }: SkillMasterySectionProps) {
  const featuredRef = useRef<HTMLDivElement | null>(null);
  const featuredInView = useInView(featuredRef, { once: true, amount: 0.3 });

  if (skills.length === 0) return null;

  const sortedByPercent = [...skills].sort((a, b) => b.percent - a.percent);
  const featured = sortedByPercent[0];
  const rest = skills.filter((s) => s.id !== featured.id);

  return (
    <section
      id="skill"
      className="relative mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24"
    >
      <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p
            className="font-hand text-2xl font-bold"
            style={{ color: "var(--accent)" }}
          >
            progres dinamis dari ruang uji
          </p>
          <h2
            className="font-display heading-tight mt-1 text-4xl md:text-6xl"
            style={{ color: "var(--text)" }}
          >
            Penguasaan Skill
          </h2>
        </div>
        <p
          className="max-w-sm text-sm leading-relaxed"
          style={{ color: "var(--muted)" }}
        >
          Angka persentase bukan klaim statis — nilainya bisa naik atau turun
          setiap kali sesi evaluasi AI baru selesai dijalankan.
        </p>
      </div>

      {/* Asymmetric Layout: Big Featured Top Skill + Staggered List */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Featured Top Skill Card */}
        <motion.div
          ref={featuredRef}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="shape-editorial editorial-shadow-accent p-7 md:p-9 lg:col-span-5"
          style={{
            backgroundColor: "var(--accent)",
            color: "var(--accent-fg)",
          }}
        >
          <div className="flex items-center justify-between gap-3">
            <span
              className="font-mono-tech px-3 py-1 text-xs font-bold uppercase tracking-wider"
              style={{
                backgroundColor: "var(--ink)",
                color: "var(--ink-fg)",
                borderRadius: "12px 4px 12px 4px",
              }}
            >
              Skill Tertinggi
            </span>
            <span className="font-mono-tech text-xs font-semibold uppercase">
              {featured.level}
            </span>
          </div>

          <h3 className="font-display heading-tight mt-6 text-4xl md:text-5xl">
            {featured.name}
          </h3>

          <div className="font-mono-tech mt-6 text-6xl font-bold leading-none md:text-7xl">
            <CountUpNumber target={featured.percent} active={featuredInView} />%
          </div>

          {/* Solid Bar */}
          <div
            className="shape-pill mt-6 h-4 w-full overflow-hidden"
            style={{ backgroundColor: "var(--ink)" }}
          >
            <motion.div
              initial={{ width: "0%" }}
              animate={{
                width: featuredInView ? `${featured.percent}%` : "0%",
              }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="shape-pill h-full"
              style={{ backgroundColor: "#FFFFFF" }}
            />
          </div>

          <div className="font-mono-tech mt-6 space-y-1.5 text-xs">
            <p>
              {featured.sessions} sesi uji · {formatDeltaWords(featured.lastDelta)}
            </p>
            <p>Terakhir diuji: {formatDateID(featured.updatedAt)}</p>
          </div>
        </motion.div>

        {/* Staggered Remaining Skills */}
        <div className="space-y-4 lg:col-span-7">
          {rest.map((skill, idx) => (
            <SkillRow key={skill.id} skill={skill} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

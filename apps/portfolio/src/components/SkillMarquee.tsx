"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { SkillSyncItem } from "@eco/shared";
import {
  formatDateID,
  formatDeltaShort,
  getInitials,
} from "@/lib/format";
import { CloseIcon } from "./Icons";

interface SkillMarqueeProps {
  skills: SkillSyncItem[];
}

export function SkillMarquee({ skills }: SkillMarqueeProps) {
  const [isPaused, setIsPaused] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<SkillSyncItem | null>(null);

  if (skills.length === 0) return null;

  // Ensure each half is wide enough (>2600px) even on ultrawide monitors or with only 1-4 skills
  const repeatCount = Math.max(2, Math.ceil(16 / skills.length));
  const halfTrack: SkillSyncItem[] = [];
  for (let i = 0; i < repeatCount; i++) {
    halfTrack.push(...skills);
  }
  const loopedSkills = [...halfTrack, ...halfTrack];

  return (
    <section
      aria-label="Barisan logo skill berjalan"
      className="relative py-6 md:py-10"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false);
      }}
    >
      <div className="mx-auto mb-3 flex max-w-6xl items-center justify-between px-5 md:px-8">
        <p
          className="font-mono-tech text-xs font-semibold uppercase tracking-wider"
          style={{ color: "var(--muted)" }}
        >
          Skill Terverifikasi — Klik untuk melihat detail sesi
        </p>
      </div>

      {/* Horizontal Marquee Viewport */}
      <div className="overflow-hidden py-3">
        <div
          className={`marquee-track ${isPaused ? "marquee-paused" : ""}`}
        >
          {loopedSkills.map((skill, idx) => {
            const isSelected = selectedSkill?.id === skill.id;
            return (
              <button
                key={`${skill.id}-${idx}`}
                type="button"
                onClick={() =>
                  setSelectedSkill((prev) =>
                    prev?.id === skill.id ? null : skill
                  )
                }
                className="shape-card mr-4 flex shrink-0 items-center gap-3.5 px-4 py-3 text-left transition-transform duration-200 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                style={{
                  backgroundColor: isSelected
                    ? "var(--accent)"
                    : "var(--surface)",
                  color: isSelected ? "var(--accent-fg)" : "var(--text)",
                  border: `2px solid ${
                    isSelected ? "var(--accent)" : "var(--line)"
                  }`,
                }}
              >
                {/* Logo or Monogram Tile */}
                <span
                  className="font-display flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden text-lg"
                  style={{
                    backgroundColor: isSelected ? "var(--ink)" : "var(--surface-2)",
                    color: isSelected ? "var(--ink-fg)" : "var(--text)",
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
                </span>

                <div className="pr-2">
                  <div className="text-sm font-semibold leading-tight">
                    {skill.name}
                  </div>
                  <div
                    className="font-mono-tech mt-0.5 text-sm font-bold"
                    style={{
                      color: isSelected ? "var(--accent-fg)" : "var(--accent)",
                    }}
                  >
                    {skill.percent}%
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Solid Detail Popover Panel (rendered outside overflow-hidden so never clipped) */}
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <AnimatePresence mode="wait">
          {selectedSkill && (
            <motion.div
              key={selectedSkill.id}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="shape-card mt-3 flex flex-wrap items-center justify-between gap-4 p-5"
              style={{
                backgroundColor: "var(--surface)",
                border: "2px solid var(--accent)",
              }}
            >
              <div className="flex items-center gap-4">
                <div
                  className="font-display flex h-12 w-12 items-center justify-center text-xl"
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "var(--accent-fg)",
                    borderRadius: "14px 6px 14px 6px",
                  }}
                >
                  {selectedSkill.logoUrl ? (
                    <img
                      src={selectedSkill.logoUrl}
                      alt={selectedSkill.name}
                      className="h-full w-full rounded-lg object-cover"
                    />
                  ) : (
                    getInitials(selectedSkill.name)
                  )}
                </div>
                <div>
                  <h3
                    className="text-base font-bold"
                    style={{ color: "var(--text)" }}
                  >
                    {selectedSkill.name}
                  </h3>
                  <p
                    className="font-mono-tech text-xs"
                    style={{ color: "var(--muted)" }}
                  >
                    Level {selectedSkill.level} · Diperbarui{" "}
                    {formatDateID(selectedSkill.updatedAt)}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div
                  className="font-mono-tech shape-btn px-3.5 py-2 text-xs font-bold"
                  style={{
                    backgroundColor: "var(--surface-2)",
                    color: "var(--text)",
                  }}
                >
                  Penguasaan: {selectedSkill.percent}%
                </div>
                <div
                  className="font-mono-tech shape-btn px-3.5 py-2 text-xs font-bold"
                  style={{
                    backgroundColor: "var(--surface-2)",
                    color: "var(--text)",
                  }}
                >
                  {selectedSkill.sessions} sesi uji
                </div>
                <div
                  className="font-mono-tech shape-btn px-3.5 py-2 text-xs font-bold"
                  style={{
                    backgroundColor:
                      selectedSkill.lastDelta >= 0
                        ? "var(--delta-up-bg)"
                        : "var(--delta-down-bg)",
                    color:
                      selectedSkill.lastDelta >= 0
                        ? "var(--delta-up-fg)"
                        : "var(--delta-down-fg)",
                  }}
                >
                  Delta: {formatDeltaShort(selectedSkill.lastDelta)}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSkill(null)}
                  aria-label="Tutup detail skill"
                  className="shape-pill flex h-8 w-8 items-center justify-center"
                  style={{
                    backgroundColor: "var(--surface-2)",
                    color: "var(--text)",
                  }}
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import type { Experience } from "@eco/shared";
import { formatPeriodID, getStartYear } from "@/lib/format";

interface ExperienceSectionProps {
  experiences: Experience[];
}

export function ExperienceSection({ experiences }: ExperienceSectionProps) {
  if (experiences.length === 0) return null;

  return (
    <section
      id="pengalaman"
      className="relative mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24"
    >
      <div className="mb-12 max-w-2xl">
        <p
          className="font-hand text-2xl font-bold"
          style={{ color: "var(--accent)" }}
        >
          jejak kerja & kontribusi nyata
        </p>
        <h2
          className="font-display heading-tight mt-1 text-4xl md:text-6xl"
          style={{ color: "var(--text)" }}
        >
          Pengalaman Kerja & Magang
        </h2>
      </div>

      {/* Timeline-like blocks without divider lines: generous spacing, big mono years, offset blocks */}
      <div className="space-y-8 md:space-y-12">
        {experiences.map((exp, idx) => {
          const isOffset = idx % 2 === 1;
          return (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.36,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`grid grid-cols-1 items-start gap-4 md:grid-cols-12 md:gap-8 ${
                isOffset ? "md:pl-10" : ""
              }`}
            >
              {/* Big Mono Year Column */}
              <div className="md:col-span-3">
                <div
                  className="font-mono-tech text-5xl font-bold leading-none md:text-6xl"
                  style={{ color: "var(--accent)" }}
                >
                  {getStartYear(exp.start)}
                </div>
                <p
                  className="font-mono-tech mt-2 text-xs font-medium"
                  style={{ color: "var(--muted)" }}
                >
                  {formatPeriodID(exp.start, exp.end)}
                </p>
              </div>

              {/* Solid Offset Experience Card */}
              <div
                className={`${
                  isOffset ? "shape-card-alt" : "shape-card"
                } editorial-shadow p-6 md:col-span-9 md:p-8`}
                style={{
                  backgroundColor: "var(--surface)",
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3
                      className="heading-tight text-xl font-bold md:text-2xl"
                      style={{ color: "var(--text)" }}
                    >
                      {exp.role}
                    </h3>
                    <p
                      className="mt-1 text-sm font-semibold"
                      style={{ color: "var(--muted)" }}
                    >
                      {exp.company}
                    </p>
                  </div>

                  <span
                    className="font-mono-tech px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider"
                    style={{
                      backgroundColor: "var(--ink)",
                      color: "var(--ink-fg)",
                      borderRadius: "14px 4px 14px 4px",
                    }}
                  >
                    {exp.type}
                  </span>
                </div>

                <p
                  className="mt-4 text-sm leading-relaxed md:text-base"
                  style={{ color: "var(--text)" }}
                >
                  {exp.description}
                </p>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

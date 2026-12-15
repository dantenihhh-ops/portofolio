"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { PublicProfile } from "@eco/shared";
import { formatDateTimeID } from "@/lib/format";
import { InteractivePhoto } from "./InteractivePhoto";

interface HeroSectionProps {
  profile: PublicProfile;
}

export function HeroSection({ profile }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, -34]);

  const nameWords = profile.name.trim().split(/\s+/);
  const firstLine = nameWords.slice(0, Math.ceil(nameWords.length / 2)).join(" ");
  const secondLine = nameWords.slice(Math.ceil(nameWords.length / 2)).join(" ");

  return (
    <section
      ref={sectionRef}
      id="tentang"
      className="relative mx-auto max-w-6xl px-5 pb-14 pt-8 md:px-8 md:pb-20 md:pt-12"
    >
      {/* Editorial Giant Display Poster Title behind/overlapping the grid */}
      <div className="relative">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="mb-4 flex flex-wrap items-center gap-3"
        >
          <span
            className="font-mono-tech px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider"
            style={{
              backgroundColor: "var(--ink)",
              color: "var(--ink-fg)",
              borderRadius: "14px 4px 14px 4px",
            }}
          >
            {profile.major}
          </span>
          <span
            className="font-mono-tech px-3.5 py-1.5 text-xs font-medium"
            style={{
              backgroundColor: "var(--surface)",
              color: "var(--text)",
              borderRadius: "4px 14px 4px 14px",
            }}
          >
            {profile.campus}
          </span>
        </motion.div>

        {/* Broken-Grid Asymmetric Layout */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Poster Typography + Biodata */}
          <div className="relative z-10 lg:col-span-7">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              style={{ color: "var(--text)", y: titleY }}
              className="font-display heading-tight text-[clamp(3.3rem,10vw,7.4rem)] leading-[0.9] lg:-mr-24"
            >
              <span className="block">{firstLine}</span>
              {secondLine && (
                <span className="block" style={{ color: "var(--accent)" }}>
                  {secondLine}
                </span>
              )}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-hand mt-4 text-3xl font-bold leading-snug md:text-4xl"
              style={{ color: "var(--accent)" }}
            >
              belajar nyata, diuji ulang, terekam terbuka.
            </motion.p>

            {/* Status Block (No decorative dot) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 inline-block px-4 py-2 text-xs font-semibold uppercase tracking-wider"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-fg)",
                borderRadius: "16px 6px 16px 6px",
              }}
            >
              Status: {profile.status}
            </motion.div>

            {/* Short Bio Card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="shape-card editorial-shadow mt-7 max-w-xl p-6 md:p-7"
              style={{
                backgroundColor: "var(--surface)",
              }}
            >
              <p
                className="text-base leading-relaxed md:text-[17px]"
                style={{ color: "var(--text)" }}
              >
                {profile.bio}
              </p>
              <p
                className="font-mono-tech mt-5 text-xs leading-relaxed"
                style={{ color: "var(--muted)" }}
              >
                Sinkron terakhir dari Website Learn:{" "}
                <strong style={{ color: "var(--text)" }}>
                  {formatDateTimeID(profile.lastUpdatedAt)}
                </strong>
              </p>
            </motion.div>
          </div>

          {/* Right Column: Interactive Photo */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            style={{ y: photoY }}
            className="relative z-20 lg:col-span-5 lg:mt-10 lg:flex lg:justify-end"
          >
            <InteractivePhoto
              photoUrl={profile.photoUrl}
              lightAlterPhotoUrl={profile.lightAlterPhotoUrl}
              darkAlterPhotoUrl={profile.darkAlterPhotoUrl}
              name={profile.name}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

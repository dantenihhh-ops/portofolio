"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import type { GithubProject } from "@eco/shared";
import { formatDateID } from "@/lib/format";
import {
  ArrowUpRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  RepoIcon,
  StarIcon,
} from "./Icons";

interface ProjectsCarouselProps {
  projects: GithubProject[];
}

function getCircularOffset(index: number, active: number, total: number): number {
  let diff = index - active;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

export function ProjectsCarousel({ projects }: ProjectsCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<GithubProject | null>(
    null
  );

  const total = projects.length;

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (selectedProject) {
        if (e.key === "Escape") {
          setSelectedProject(null);
        }
        return;
      }
      if (e.key === "ArrowLeft") {
        goPrev();
      } else if (e.key === "ArrowRight") {
        goNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject, goPrev, goNext]);

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedProject]);

  if (total === 0) return null;

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -50 || info.velocity.x < -300) {
      goNext();
    } else if (info.offset.x > 50 || info.velocity.x > 300) {
      goPrev();
    }
  };

  const formattedCurrent = String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(total).padStart(2, "0");

  return (
    <section
      id="karya"
      className="relative mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24"
    >
      {/* Header Row — NO filter tabs */}
      <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p
            className="font-hand text-2xl font-bold"
            style={{ color: "var(--accent)" }}
          >
            kurasi langsung dari repositori GitHub
          </p>
          <h2
            className="font-display heading-tight mt-1 text-4xl md:text-6xl"
            style={{ color: "var(--text)" }}
          >
            Karya Pilihan
          </h2>
        </div>

        {/* Navigation Controls + Numeric Counter (NO dot indicators) */}
        <div className="flex items-center gap-4">
          <div
            className="font-mono-tech text-base font-bold tracking-wider"
            aria-live="polite"
            style={{ color: "var(--text)" }}
          >
            <span style={{ color: "var(--accent)" }}>{formattedCurrent}</span>
            <span style={{ color: "var(--muted)" }}> / {formattedTotal}</span>
          </div>

          <div className="flex items-center gap-2">
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={goPrev}
              aria-label="Karya sebelumnya"
              className="shape-pill flex h-11 w-11 items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              style={{
                backgroundColor: "var(--surface)",
                color: "var(--text)",
                border: "2px solid var(--line)",
              }}
            >
              <ChevronLeftIcon className="h-5 w-5" />
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={goNext}
              aria-label="Karya berikutnya"
              className="shape-pill flex h-11 w-11 items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-fg)",
              }}
            >
              <ChevronRightIcon className="h-5 w-5" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Curved Arc Showcase Stage */}
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.14}
        onDragEnd={handleDragEnd}
        className="relative mx-auto flex h-[430px] w-full cursor-grab items-center justify-center overflow-hidden active:cursor-grabbing sm:h-[460px]"
        aria-label="Karusel karya melengkung. Geser atau gunakan tombol panah."
      >
        {projects.map((project, index) => {
          const offset = getCircularOffset(index, activeIndex, total);
          const absOffset = Math.abs(offset);
          const isCenter = offset === 0;
          const isVisible = absOffset <= 2;

          if (!isVisible) return null;

          // Arc geometry: center is upright & elevated; side cards rotate and dip downward
          const translateX = offset * 285;
          const translateY = absOffset === 0 ? 0 : absOffset === 1 ? 34 : 88;
          const rotate = offset * 8;
          const scale = absOffset === 0 ? 1 : absOffset === 1 ? 0.9 : 0.8;
          const zIndex = 30 - absOffset * 10;

          return (
            <motion.article
              key={project.id}
              initial={false}
              animate={{
                x: translateX,
                y: translateY,
                rotate,
                scale,
              }}
              whileHover={
                isCenter
                  ? { y: -8, scale: 1.02 }
                  : { y: translateY - 6, scale: scale + 0.02 }
              }
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 22,
              }}
              style={{
                zIndex,
                backgroundColor: isCenter ? "var(--surface)" : "var(--surface-2)",
                border: `2px solid ${isCenter ? "var(--accent)" : "var(--line)"}`,
                boxShadow: isCenter
                  ? "10px 10px 0 0 var(--accent)"
                  : "5px 5px 0 0 var(--line)",
              }}
              onClick={() => {
                if (isCenter) {
                  setSelectedProject(project);
                } else {
                  setActiveIndex(index);
                }
              }}
              role="button"
              tabIndex={isCenter ? 0 : -1}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  if (isCenter) {
                    setSelectedProject(project);
                  } else {
                    setActiveIndex(index);
                  }
                }
              }}
              aria-label={
                isCenter
                  ? `Buka detail proyek ${project.name}`
                  : `Fokus ke proyek ${project.name}`
              }
              className="shape-card absolute flex h-[350px] w-[290px] cursor-pointer flex-col justify-between p-6 select-none focus:outline-none focus-visible:ring-4 focus-visible:ring-[var(--accent)] sm:h-[370px] sm:w-[340px] sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-mono-tech px-3 py-1 text-xs font-bold"
                    style={{
                      backgroundColor: isCenter
                        ? "var(--accent)"
                        : "var(--ink)",
                      color: isCenter ? "var(--accent-fg)" : "var(--ink-fg)",
                      borderRadius: "12px 4px 12px 4px",
                    }}
                  >
                    #{String(index + 1).padStart(2, "0")}
                  </span>

                  <span
                    className="font-mono-tech inline-flex items-center gap-1.5 text-xs font-bold"
                    style={{ color: "var(--muted)" }}
                  >
                    <StarIcon className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
                    {project.stars}
                  </span>
                </div>

                <h3
                  className="font-display heading-tight mt-5 text-3xl leading-none"
                  style={{ color: "var(--text)" }}
                >
                  {project.name}
                </h3>

                <p
                  className="mt-3 line-clamp-3 text-sm leading-relaxed"
                  style={{ color: "var(--muted)" }}
                >
                  {project.summary}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech shape-pill px-2.5 py-1 text-[11px] font-semibold"
                      style={{
                        backgroundColor: "var(--bg)",
                        color: "var(--text)",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <span
                    className="font-mono-tech text-[11px]"
                    style={{ color: "var(--muted)" }}
                  >
                    Update {formatDateID(project.updatedAt)}
                  </span>
                  <span
                    className="font-mono-tech text-xs font-bold"
                    style={{ color: "var(--accent)" }}
                  >
                    {isCenter ? "Lihat detail →" : "Pilih"}
                  </span>
                </div>
              </div>
            </motion.article>
          );
        })}
      </motion.div>

      <p
        className="font-mono-tech mt-2 text-center text-xs"
        style={{ color: "var(--muted)" }}
      >
        Klik kartu di tengah untuk membaca detail masalah & tautan proyek · Geser atau pakai panah keyboard
      </p>

      {/* Solid Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            style={{ backgroundColor: "var(--modal-backdrop)" }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="shape-card max-h-[90vh] w-full max-w-2xl overflow-y-auto p-6 sm:p-8"
              style={{
                backgroundColor: "var(--surface)",
                border: "2px solid var(--accent)",
              }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className="font-mono-tech inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold"
                      style={{
                        backgroundColor: "var(--accent)",
                        color: "var(--accent-fg)",
                        borderRadius: "12px 4px 12px 4px",
                      }}
                    >
                      <StarIcon className="h-3.5 w-3.5" />
                      {selectedProject.stars} bintang
                    </span>
                    <span
                      className="font-mono-tech text-xs"
                      style={{ color: "var(--muted)" }}
                    >
                      Diperbarui {formatDateID(selectedProject.updatedAt)}
                    </span>
                  </div>
                  <h3
                    id="project-modal-title"
                    className="font-display heading-tight mt-3 text-4xl sm:text-5xl"
                    style={{ color: "var(--text)" }}
                  >
                    {selectedProject.name}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Tutup modal proyek"
                  className="shape-pill flex h-10 w-10 shrink-0 items-center justify-center"
                  style={{
                    backgroundColor: "var(--surface-2)",
                    color: "var(--text)",
                  }}
                >
                  <CloseIcon className="h-5 w-5" />
                </button>
              </div>

              <p
                className="mt-5 text-base leading-relaxed"
                style={{ color: "var(--text)" }}
              >
                {selectedProject.summary}
              </p>

              {/* Problem Solved Block */}
              <div
                className="shape-card-alt mt-6 p-5"
                style={{ backgroundColor: "var(--surface-2)" }}
              >
                <p
                  className="font-mono-tech text-xs font-bold uppercase tracking-wider"
                  style={{ color: "var(--accent)" }}
                >
                  Masalah yang Diselesaikan
                </p>
                <p
                  className="mt-2 text-sm leading-relaxed sm:text-base"
                  style={{ color: "var(--text)" }}
                >
                  {selectedProject.problem}
                </p>
              </div>

              {/* Stack Chips */}
              <div className="mt-6">
                <p
                  className="font-mono-tech mb-2.5 text-xs font-bold uppercase tracking-wider"
                  style={{ color: "var(--muted)" }}
                >
                  Tech Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech shape-pill px-3.5 py-1.5 text-xs font-semibold"
                      style={{
                        backgroundColor: "var(--bg)",
                        color: "var(--text)",
                        border: "1px solid var(--line)",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Links */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shape-btn inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold"
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "var(--accent-fg)",
                  }}
                >
                  <RepoIcon className="h-4 w-4" />
                  <span>Repository</span>
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>

                {selectedProject.demoUrl && (
                  <a
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shape-btn inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold"
                    style={{
                      backgroundColor: "var(--ink)",
                      color: "var(--ink-fg)",
                    }}
                  >
                    <span>Live Demo</span>
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

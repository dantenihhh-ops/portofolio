"use client";

import { motion } from "framer-motion";
import type { SocialLink } from "@eco/shared";
import { ArrowDownIcon, ArrowUpRightIcon } from "./Icons";

interface FooterSectionProps {
  name: string;
  socials: SocialLink[];
  onOpenCv: () => void;
}

export function FooterSection({ name, socials, onOpenCv }: FooterSectionProps) {
  return (
    <footer className="relative mx-auto max-w-6xl px-5 pb-16 pt-20 md:px-8 md:pb-24 md:pt-28">
      <div
        className="shape-editorial p-8 md:p-14"
        style={{ backgroundColor: "var(--surface)" }}
      >
        <p
          className="font-hand text-2xl font-bold md:text-3xl"
          style={{ color: "var(--accent)" }}
        >
          terbuka untuk kolaborasi & diskusi teknis
        </p>

        <h2
          className="font-display heading-tight mt-2 max-w-4xl text-4xl leading-[0.95] sm:text-6xl md:text-7xl"
          style={{ color: "var(--text)" }}
        >
          Mari membangun sistem yang nyata dan terukur.
        </h2>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onClick={onOpenCv}
            className="shape-btn inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--accent-fg)",
            }}
          >
            <span>Unduh CV Live</span>
            <ArrowDownIcon className="h-4 w-4" />
          </motion.button>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pl-1">
            {socials.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-semibold transition-colors duration-200 hover:text-[var(--accent)]"
                style={{ color: "var(--text)" }}
              >
                <span>{item.label}</span>
                <ArrowUpRightIcon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p
            className="font-mono-tech text-xs"
            style={{ color: "var(--muted)" }}
          >
            Data skill disinkronkan dari Website Learn
          </p>
          <p
            className="font-mono-tech text-xs"
            style={{ color: "var(--muted)" }}
          >
            © {new Date().getFullYear()} {name}
          </p>
        </div>
      </div>
    </footer>
  );
}

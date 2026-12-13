"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { SocialLink } from "@eco/shared";
import { getInitials } from "@/lib/format";
import { useTheme } from "./ThemeProvider";
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  ChevronDownIcon,
  CloseIcon,
  MenuIcon,
  MoonIcon,
  SunIcon,
} from "./Icons";

interface NavbarProps {
  name: string;
  socials: SocialLink[];
  onOpenCv: () => void;
}

const NAV_LINKS = [
  { href: "#tentang", label: "Tentang" },
  { href: "#skill", label: "Skill" },
  { href: "#pengalaman", label: "Pengalaman" },
  { href: "#karya", label: "Karya" },
] as const;

export function Navbar({ name, socials, onOpenCv }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const [sosmedOpen, setSosmedOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setSosmedOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSosmedOpen(false);
        setMobileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const initials = getInitials(name);
  const isLight = theme === "light";

  return (
    <header
      className="sticky top-0 z-40 w-full"
      style={{ backgroundColor: "var(--bg)" }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        {/* Monogram + Name */}
        <a
          href="#tentang"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label={`Beranda ${name}`}
        >
          <span
            className="font-display flex h-10 w-10 items-center justify-center text-lg leading-none"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--accent-fg)",
              borderRadius: "14px 6px 14px 6px",
            }}
          >
            {initials}
          </span>
          <span
            className="font-display hidden text-xl tracking-tight sm:inline"
            style={{ color: "var(--text)" }}
          >
            {name}
          </span>
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-2 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shape-pill px-4 py-2 text-sm font-medium transition-colors duration-200 hover:bg-[var(--surface)]"
              style={{ color: "var(--text)" }}
            >
              {item.label}
            </a>
          ))}

          {/* Sosmed Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setSosmedOpen((prev) => !prev)}
              aria-expanded={sosmedOpen}
              aria-haspopup="menu"
              className="shape-pill inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium transition-colors duration-200 hover:bg-[var(--surface)]"
              style={{
                backgroundColor: sosmedOpen ? "var(--surface)" : "transparent",
                color: "var(--text)",
              }}
            >
              <span>Sosmed</span>
              <ChevronDownIcon
                className="h-4 w-4 transition-transform duration-200"
                style={{
                  transform: sosmedOpen ? "rotate(180deg)" : "rotate(0deg)",
                }}
              />
            </button>

            <AnimatePresence>
              {sosmedOpen && (
                <motion.div
                  role="menu"
                  initial={{ opacity: 0, y: -8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.96 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="shape-card absolute right-0 mt-2 w-56 p-2 shadow-xl"
                  style={{
                    backgroundColor: "var(--surface)",
                    border: "1px solid var(--line)",
                  }}
                >
                  {socials.map((item) => (
                    <a
                      key={item.id}
                      role="menuitem"
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setSosmedOpen(false)}
                      className="shape-btn flex items-center justify-between px-3.5 py-2.5 text-sm font-medium transition-colors duration-200 hover:bg-[var(--surface-2)]"
                      style={{ color: "var(--text)" }}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRightIcon
                        className="h-4 w-4"
                        style={{ color: "var(--accent)" }}
                      />
                    </a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Right Controls: Icon-Only Theme Switch + Unduh CV + Mobile Menu */}
        <div className="flex items-center gap-3">
          {/* Icon-only Theme Toggle Switch */}
          <button
            type="button"
            role="switch"
            aria-checked={isLight}
            aria-label={
              isLight
                ? "Aktifkan mode gelap Red Hood"
                : "Aktifkan mode terang Rorschach"
            }
            onClick={toggleTheme}
            className="shape-pill relative flex h-9 w-16 items-center p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            style={{
              backgroundColor: "var(--surface)",
              border: "1px solid var(--line)",
            }}
          >
            <motion.span
              layout
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="flex h-7 w-7 items-center justify-center rounded-full"
              style={{
                backgroundColor: isLight ? "var(--ink)" : "var(--accent)",
                color: "#FFFFFF",
                marginLeft: isLight ? "auto" : "0px",
              }}
            >
              {isLight ? (
                <SunIcon className="h-4 w-4" />
              ) : (
                <MoonIcon className="h-4 w-4" />
              )}
            </motion.span>
          </button>

          {/* Unduh CV Button (Desktop) */}
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onClick={onOpenCv}
            className="shape-btn hidden items-center gap-2 px-4 py-2.5 text-sm font-semibold sm:inline-flex"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--accent-fg)",
            }}
          >
            <span>Unduh CV</span>
            <ArrowDownIcon className="h-4 w-4" />
          </motion.button>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={mobileOpen}
            className="shape-btn flex h-10 w-10 items-center justify-center lg:hidden"
            style={{
              backgroundColor: "var(--surface)",
              color: "var(--text)",
              border: "1px solid var(--line)",
            }}
          >
            {mobileOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Solid Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden"
            style={{
              backgroundColor: "var(--surface)",
            }}
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-6">
              <div className="grid grid-cols-2 gap-2.5">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="shape-btn px-4 py-3 text-sm font-semibold"
                    style={{
                      backgroundColor: "var(--surface-2)",
                      color: "var(--text)",
                    }}
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              <div>
                <p
                  className="font-mono-tech mb-2.5 text-xs uppercase tracking-wider"
                  style={{ color: "var(--muted)" }}
                >
                  Sosmed
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {socials.map((item) => (
                    <a
                      key={item.id}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileOpen(false)}
                      className="shape-btn flex items-center justify-between px-3.5 py-2.5 text-sm font-medium"
                      style={{
                        backgroundColor: "var(--bg)",
                        color: "var(--text)",
                      }}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRightIcon
                        className="h-4 w-4"
                        style={{ color: "var(--accent)" }}
                      />
                    </a>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCv();
                }}
                className="shape-btn flex w-full items-center justify-center gap-2 px-5 py-3 text-sm font-semibold"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-fg)",
                }}
              >
                <span>Unduh CV</span>
                <ArrowDownIcon className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

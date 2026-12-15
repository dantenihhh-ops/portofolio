"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, MotionConfig } from "framer-motion";
import { useEffect, useState } from "react";
import { cn, EASE } from "@/lib/utils";
import {
  IconBolt,
  IconClock,
  IconCompass,
  IconDashboard,
  IconIdCard,
  IconLab,
  IconLink,
  IconLogout,
  IconMoon,
  IconSpark,
  IconSun,
  IconSync,
} from "./icons";
import { Button, ToastProvider, useToast } from "./ui";
import { MateriProvider, useMateri } from "./materi-store";
import type { Materi } from "@/lib/types";

export const NAV = [
  { href: "/", label: "Dashboard", title: "Dashboard Belajar", Icon: IconDashboard },
  { href: "/uji", label: "Ruang Uji", title: "Ruang Uji Video", Icon: IconLab },
  { href: "/discovery", label: "Discovery", title: "Discovery", Icon: IconCompass },
  { href: "/ai", label: "AI Umum", title: "Area AI Umum", Icon: IconSpark },
  { href: "/refresh", label: "Refresh", title: "Zona Refresh", Icon: IconBolt },
  { href: "/hub", label: "Hub", title: "Portfolio Hub", Icon: IconIdCard },
] as const;

function isActive(path: string, href: string) {
  return href === "/" ? path === "/" : path.startsWith(href);
}

function Dock() {
  const path = usePathname();
  return (
    <>
      {/* Desktop: dock vertikal melayang */}
      <nav
        aria-label="Navigasi utama"
        className="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-2 rounded-[28px] border border-line bg-surface px-2.5 py-4 md:flex"
      >
        <Link
          href="/"
          className="mb-3 grid h-11 w-11 place-items-center rounded-[16px] rounded-br-[6px] bg-cobalt font-display text-xl font-extrabold text-white"
          aria-label="Beranda Learn"
        >
          L
        </Link>
        {NAV.map(({ href, label, Icon }) => {
          const active = isActive(path, href);
          return (
            <Link key={href} href={href} aria-label={label} className="group relative grid h-11 w-11 place-items-center">
              {active && (
                <motion.span
                  layoutId="dock-active"
                  className="absolute inset-0 rounded-[14px] bg-cobalt"
                  transition={{ type: "spring", stiffness: 380, damping: 28 }}
                />
              )}
              <motion.span
                whileHover={{ scale: 1.12, rotate: -4 }}
                transition={{ type: "spring", stiffness: 400, damping: 18 }}
                className={cn("relative", active ? "text-white" : "text-muted group-hover:text-ink")}
              >
                <Icon />
              </motion.span>
              <span className="pointer-events-none absolute left-14 whitespace-nowrap rounded-full bg-ink px-3 py-1 text-xs font-semibold text-bg [visibility:hidden] group-hover:[visibility:visible]">
                {label}
              </span>
            </Link>
          );
        })}
        <div className="mt-3 grid h-10 w-10 place-items-center rounded-full border-2 border-amber bg-amber-soft font-display text-sm font-bold text-amber">
          NL
        </div>
      </nav>

      {/* Mobile: bottom tab bar */}
      <nav
        aria-label="Navigasi utama"
        className="fixed inset-x-3 bottom-3 z-40 flex items-center justify-between rounded-[24px] border border-line bg-surface px-2 py-2 md:hidden"
      >
        {NAV.map(({ href, label, Icon }) => {
          const active = isActive(path, href);
          return (
            <Link key={href} href={href} className="relative flex flex-1 flex-col items-center gap-0.5 py-1.5">
              {active && (
                <motion.span
                  layoutId="tab-active"
                  className="absolute inset-0 rounded-[16px] bg-cobalt"
                  transition={{ type: "spring", stiffness: 380, damping: 28 }}
                />
              )}
              <Icon size={19} className={cn("relative", active ? "text-white" : "text-muted")} />
              <span className={cn("relative text-[10px] font-semibold", active ? "text-white" : "text-muted")}>{label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}

function ThemeSwitch() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  useEffect(() => {
    const t = document.documentElement.getAttribute("data-theme");
    setTheme(t === "light" ? "light" : "dark");
  }, []);
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("learn-theme", next);
    } catch {}
  };
  const dark = theme === "dark";
  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Ganti tema gelap/terang"
      onClick={toggle}
      className="relative flex h-10 w-[76px] shrink-0 items-center rounded-full border border-line bg-panel px-1"
    >
      <span className="absolute left-2.5 text-muted">
        <IconSun size={16} />
      </span>
      <span className="absolute right-2.5 text-muted">
        <IconMoon size={16} />
      </span>
      <motion.span
        className={cn("relative z-10 grid h-8 w-8 place-items-center rounded-full", dark ? "bg-cobalt text-white" : "bg-amber text-[#1b1305]")}
        animate={{ x: dark ? 34 : 0, rotate: dark ? 0 : 180 }}
        transition={{ type: "spring", stiffness: 320, damping: 22 }}
      >
        {dark ? <IconMoon size={15} /> : <IconSun size={15} />}
      </motion.span>
    </button>
  );
}

function TopBar() {
  const path = usePathname();
  const router = useRouter();
  const toast = useToast();
  const { materi } = useMateri();
  const [url, setUrl] = useState("");
  const [syncing, setSyncing] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const current = NAV.find((n) => isActive(path, n.href));

  const dueCount = materi.filter((m) => !m.nextReviewAt || new Date(m.nextReviewAt).getTime() <= Date.now()).length;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;
    router.push(`/uji?url=${encodeURIComponent(url.trim())}`);
    setUrl("");
  };

  const handleSync = async () => {
    if (syncing) return;
    setSyncing(true);
    try {
      const res = await fetch("/api/sync/push", { method: "POST" });
      const data = (await res.json()) as {
        ok?: boolean;
        skills?: { ok: boolean; summary: string };
        profile?: { ok: boolean; summary: string };
      };
      if (data.ok) {
        toast("Sinkronisasi ke Portofolio berhasil", "emerald");
      } else {
        toast(data.skills?.summary || data.profile?.summary || "Portofolio offline, data tersimpan lokal", "amber");
      }
    } catch {
      toast("Gagal menghubungi endpoint sinkronisasi", "coral");
    } finally {
      setSyncing(false);
    }
  };

  const handleLogout = async () => {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.replace("/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <header className="flex flex-wrap items-center gap-3 pb-6 pt-1">
      <div className="mr-auto min-w-0">
        <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Learn · pribadi</p>
        <motion.h1
          key={current?.title}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="truncate text-2xl font-extrabold tracking-[-0.035em] sm:text-3xl"
        >
          {current?.title ?? "Learn"}
        </motion.h1>
      </div>
      <form
        onSubmit={submit}
        className="order-last flex w-full items-center gap-2 rounded-full border border-line bg-surface py-1.5 pl-4 pr-1.5 sm:order-none sm:w-[340px]"
      >
        <IconLink size={17} className="shrink-0 text-muted" />
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Tempel URL video…"
          aria-label="Tempel URL video"
          className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
        />
        <button type="submit" className="rounded-full bg-cobalt px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-cobalt-dark">
          Uji
        </button>
      </form>
      {dueCount > 0 && (
        <Link
          href="/#pengingat"
          className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-coral px-3.5 text-xs font-bold text-white transition-colors duration-200 hover:bg-[#c63e4e]"
        >
          <IconClock size={14} />
          <span>{dueCount} perlu diulang</span>
        </Link>
      )}
      <ThemeSwitch />
      <Button variant="emerald" className="h-10" disabled={syncing} onClick={handleSync}>
        <IconSync size={16} />
        <span className="hidden sm:inline">{syncing ? "Menyinkronkan…" : "Sync ke Portofolio"}</span>
      </Button>
      <button
        type="button"
        onClick={handleLogout}
        disabled={loggingOut}
        aria-label="Keluar dari sesi pemilik"
        title="Keluar"
        className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-coral hover:bg-coral-soft hover:text-coral"
      >
        <IconLogout size={17} />
      </button>
    </header>
  );
}

export function Shell({ initialMateri, children }: { initialMateri: Materi[]; children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <MateriProvider initial={initialMateri}>
          <Dock />
          <div className="mx-auto max-w-[1360px] px-4 pb-28 pt-5 sm:px-6 md:pb-10 md:pl-28">
            <TopBar />
            <main>{children}</main>
          </div>
        </MateriProvider>
      </ToastProvider>
    </MotionConfig>
  );
}

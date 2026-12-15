"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  IconArrowRight,
  IconBolt,
  IconChevron,
  IconClock,
  IconEdit,
  IconFlame,
  IconPlay,
  IconPlus,
  IconTrash,
  IconUpload,
} from "@/components/icons";
import { useMateri, type MateriInput } from "@/components/materi-store";
import { Button, Card, Chip, ConfirmDialog, Field, inputCls, Modal, SectionTitle, Switch, useToast } from "@/components/ui";
import type { ActiveDay, Level, Materi, StudySession, WeeklyActivity } from "@/lib/types";
import { cn, EASE, formatDate, toneBg, toneHex, toneSoft, toneText } from "@/lib/utils";

interface DashboardProps {
  sessions: StudySession[];
  weekly: WeeklyActivity[];
  activeDays: ActiveDay[];
  streak: { current: number; best: number; todayDone: boolean };
}

const LEVELS: Level[] = ["Dasar", "Menengah", "Lanjut"];
const MAX_LOGO_BYTES = 1024 * 1024; // 1MB
const ALLOWED_TYPES = ["image/png", "image/jpeg", "image/svg+xml", "image/webp"];

const heatClass: Record<ActiveDay["level"], string> = {
  0: "bg-heat-0",
  1: "bg-heat-1",
  2: "bg-heat-2",
  3: "bg-heat-3",
  4: "bg-heat-4",
};

function SkillRing({ materi }: { materi: Materi }) {
  const size = 84;
  const stroke = 8;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (materi.percent / 100) * c;

  return (
    <div className="flex flex-col items-center gap-2 rounded-2xl border border-line bg-panel p-3.5">
      <div className="relative grid h-[84px] w-[84px] place-items-center">
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--panel-strong)" strokeWidth={stroke} />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={toneHex[materi.tone] ?? "#2F6FED"}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={c}
            initial={{ strokeDashoffset: c }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 0.4, ease: EASE }}
          />
        </svg>
        <span className="absolute font-display text-lg font-extrabold">{materi.percent}%</span>
      </div>
      <div className="text-center">
        <p className="text-xs font-bold text-ink">{materi.name}</p>
        <p className="font-mono text-[10px] text-muted">{materi.sessions} sesi</p>
      </div>
    </div>
  );
}

export function DashboardView({ sessions, weekly, activeDays, streak }: DashboardProps) {
  const { materi, add, update, remove, refresh } = useMateri();
  const toast = useToast();

  const [hoveredDay, setHoveredDay] = useState<string | null>(null);
  const [selectedHeat, setSelectedHeat] = useState<ActiveDay | null>(activeDays[activeDays.length - 1] ?? null);
  const [expandedHistoryIds, setExpandedHistoryIds] = useState<Record<string, boolean>>({});
  const [snoozingId, setSnoozingId] = useState<string | null>(null);

  // CRUD Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Materi | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Materi | null>(null);

  const [name, setName] = useState("");
  const [level, setLevel] = useState<Level>("Dasar");
  const [description, setDescription] = useState("");
  const [showInPortfolio, setShowInPortfolio] = useState(true);
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [logoError, setLogoError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Revoke object URLs created during preview only when replaced/unmounted if not saved
  const createdUrlsRef = useRef<string[]>([]);
  useEffect(() => {
    return () => {
      createdUrlsRef.current.forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);

  const openCreate = () => {
    setEditing(null);
    setName("");
    setLevel("Dasar");
    setDescription("");
    setShowInPortfolio(true);
    setLogoUrl(null);
    setLogoError(null);
    setModalOpen(true);
  };

  const openEdit = (m: Materi) => {
    setEditing(m);
    setName(m.name);
    setLevel(m.level);
    setDescription(m.description);
    setShowInPortfolio(m.showInPortfolio);
    setLogoUrl(m.logoUrl);
    setLogoError(null);
    setModalOpen(true);
  };

  const handleLogoFile = (file: File | undefined) => {
    if (!file) return;
    setLogoError(null);
    if (!ALLOWED_TYPES.includes(file.type)) {
      setLogoError("Format file harus PNG, SVG, JPG, atau WebP.");
      return;
    }
    if (file.size > MAX_LOGO_BYTES) {
      setLogoError("Ukuran logo maksimal 1 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setLogoUrl(reader.result);
      }
    };
    reader.onerror = () => {
      setLogoError("Gagal membaca file logo.");
    };
    reader.readAsDataURL(file);
  };

  const handleSaveMateri = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const payload: MateriInput = {
      name: name.trim(),
      level,
      description: description.trim(),
      showInPortfolio,
      logoUrl,
    };
    if (editing) {
      update(editing.id, payload);
      toast(`Materi "${payload.name}" diperbarui`, "cobalt");
    } else {
      add(payload);
      toast(`Materi "${payload.name}" ditambahkan`, "emerald");
    }
    setModalOpen(false);
  };

  const maxMinutes = useMemo(() => Math.max(...weekly.map((w) => w.minutes), 1), [weekly]);
  const totalWeeklyMinutes = useMemo(() => weekly.reduce((acc, w) => acc + w.minutes, 0), [weekly]);
  const topSkills = useMemo(() => [...materi].sort((a, b) => b.percent - a.percent).slice(0, 4), [materi]);
  const publicCount = useMemo(() => materi.filter((m) => m.showInPortfolio).length, [materi]);

  // Group sessions by materiId for per-materi history drawer
  const sessionsByMateri = useMemo(() => {
    const map = new Map<string, StudySession[]>();
    for (const s of sessions) {
      const arr = map.get(s.materiId);
      if (arr) arr.push(s);
      else map.set(s.materiId, [s]);
    }
    return map;
  }, [sessions]);

  // Spaced repetition sorted list (earliest / null nextReviewAt first)
  const reviewList = useMemo(() => {
    const now = Date.now();
    return [...materi]
      .map((m) => {
        const ts = m.nextReviewAt ? new Date(m.nextReviewAt).getTime() : null;
        const diffDays = ts === null ? -999 : (ts - now) / 86400000;
        const status: "due" | "soon" | "fresh" =
          ts === null || diffDays <= 0 ? "due" : diffDays <= 2 ? "soon" : "fresh";
        return { materi: m, ts, diffDays, status };
      })
      .sort((a, b) => {
        const ta = a.ts ?? 0;
        const tb = b.ts ?? 0;
        if (ta !== tb) return ta - tb;
        return a.materi.percent - b.materi.percent;
      });
  }, [materi]);

  const dueCount = useMemo(() => reviewList.filter((r) => r.status === "due").length, [reviewList]);

  const handleSnoozeReview = async (m: Materi) => {
    if (snoozingId) return;
    setSnoozingId(m.id);
    try {
      const res = await fetch(`/api/materi/${encodeURIComponent(m.id)}/review`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "snooze", days: 3 }),
      });
      if (!res.ok) {
        toast("Gagal menunda jadwal ulang materi", "coral");
        return;
      }
      await refresh();
      toast(`Jadwal ulang "${m.name}" ditunda +3 hari`, "cobalt");
    } catch {
      toast("Gagal menghubungi server review", "coral");
    } finally {
      setSnoozingId(null);
    }
  };

  const toggleHistory = (id: string) => {
    setExpandedHistoryIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Group 105 days into 15 week columns (7 rows each)
  const weeks = useMemo(() => {
    const cols: ActiveDay[][] = [];
    for (let i = 0; i < activeDays.length; i += 7) {
      cols.push(activeDays.slice(i, i + 7));
    }
    return cols;
  }, [activeDays]);

  return (
    <div className="space-y-6">
      {/* Baris Bento Atas: Asimetris (5 + 4 + 3) */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Grafik Batang Mingguan */}
        <Card className="lg:col-span-5">
          <SectionTitle
            kicker="Aktivitas 7 hari"
            title="Durasi Belajar Mingguan"
            right={
              <Chip className="bg-cobalt-soft text-cobalt font-mono">
                {Math.floor(totalWeeklyMinutes / 60)}j {totalWeeklyMinutes % 60}m
              </Chip>
            }
          />
          <div className="mt-2">
            <svg viewBox="0 0 350 165" className="h-[168px] w-full" role="img" aria-label="Grafik durasi belajar mingguan">
              {[0, 0.5, 1].map((ratio) => {
                const y = 132 - ratio * 108;
                return (
                  <line
                    key={ratio}
                    x1={8}
                    x2={342}
                    y1={y}
                    y2={y}
                    stroke="var(--line)"
                    strokeWidth={1}
                    strokeDasharray={ratio === 0 ? undefined : "4 4"}
                  />
                );
              })}
              {weekly.map((w, idx) => {
                const barH = Math.max(10, Math.round((w.minutes / maxMinutes) * 108));
                const x = 18 + idx * 46;
                const y = 132 - barH;
                const isActive = hoveredDay === w.day || (hoveredDay === null && w.minutes === maxMinutes);
                return (
                  <g
                    key={w.day}
                    onMouseEnter={() => setHoveredDay(w.day)}
                    onMouseLeave={() => setHoveredDay(null)}
                    className="cursor-pointer"
                  >
                    <motion.rect
                      x={x}
                      width={30}
                      rx={8}
                      initial={{ y: 132, height: 0 }}
                      animate={{ y, height: barH }}
                      transition={{ duration: 0.38, delay: idx * 0.04, ease: EASE }}
                      fill={isActive ? "#2F6FED" : "var(--panel-strong)"}
                    />
                    <text
                      x={x + 15}
                      y={y - 6}
                      textAnchor="middle"
                      fontSize="10"
                      fontFamily="var(--font-mono)"
                      fill={isActive ? "var(--text)" : "var(--muted)"}
                    >
                      {w.minutes}m
                    </text>
                    <text
                      x={x + 15}
                      y={152}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="600"
                      fill={isActive ? "var(--text)" : "var(--muted)"}
                    >
                      {w.day}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </Card>

        {/* Ring Top Skills */}
        <Card className="lg:col-span-4">
          <SectionTitle
            kicker="Penguasaan tertinggi"
            title="Top Materi"
            right={<span className="font-mono text-xs text-muted">{publicCount} publik</span>}
          />
          <div className="grid grid-cols-2 gap-3">
            {topSkills.map((m) => (
              <SkillRing key={m.id} materi={m} />
            ))}
          </div>
        </Card>

        {/* Streak Card — Sunburst Amber */}
        <div className="flex flex-col justify-between rounded-[24px] rounded-tr-[10px] border border-amber-dark bg-amber p-6 text-[#1b1305] lg:col-span-3">
          <div className="flex items-start justify-between">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#4b3307]">
                Konsistensi Harian
              </p>
              <h2 className="mt-1 font-display text-2xl font-extrabold">Streak Belajar</h2>
            </div>
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#1b1305] text-amber">
              <IconFlame size={22} />
            </span>
          </div>

          <div className="my-5">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-6xl font-extrabold leading-none tracking-[-0.04em]">
                {streak.current}
              </span>
              <span className="text-base font-bold">hari beruntun</span>
            </div>
            <p className="mt-2 text-xs font-semibold text-[#4b3307]">
              Rekor terbaik: {streak.best} hari · {streak.todayDone ? "Sesi hari ini sudah tercatat" : "Belum ada sesi hari ini"}
            </p>
          </div>

          <Link
            href="/uji"
            className="inline-flex items-center justify-between rounded-full bg-[#1b1305] px-4 py-2.5 text-xs font-bold text-amber transition-colors duration-200 hover:bg-[#2d210a]"
          >
            <span>Mulai Sesi Uji Hari Ini</span>
            <IconArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* Pengingat Ulang Materi / Spaced Repetition (Anti-Lupa) */}
      <section id="pengingat" className="scroll-mt-6">
        <Card className="space-y-4">
          <SectionTitle
            kicker="Spaced Repetition · Anti-Lupa"
            title="Pengingat Ulang (Anti-Lupa)"
            right={
              dueCount > 0 ? (
                <Chip className="bg-coral text-white font-mono">
                  {dueCount} Perlu diulang hari ini
                </Chip>
              ) : (
                <Chip className="bg-emerald text-white font-mono">
                  Semua segar
                </Chip>
              )
            }
          />

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {reviewList.map(({ materi: m, status, diffDays }) => {
              const statusLabel =
                status === "due" ? "Jatuh Tempo" : status === "soon" ? "Segera" : "Segar";
              const statusCls =
                status === "due"
                  ? "bg-coral-soft text-coral"
                  : status === "soon"
                    ? "bg-amber-soft text-amber"
                    : "bg-emerald-soft text-emerald";
              const dueHint =
                !m.nextReviewAt
                  ? "Belum terjadwal"
                  : status === "due"
                    ? "Waktunya diulang sekarang"
                    : `${Math.ceil(diffDays)} hari lagi`;

              return (
                <div
                  key={m.id}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-line bg-bg p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-bold text-ink">{m.name}</h3>
                        <span className="font-mono text-xs font-bold text-muted">{m.percent}%</span>
                        <Chip className={statusCls}>{statusLabel}</Chip>
                      </div>
                      <p className="mt-1 flex items-center gap-1.5 font-mono text-[11px] text-muted">
                        <IconClock size={12} />
                        <span>
                          Siklus {m.reviewIntervalDays} hari · {dueHint}
                        </span>
                      </p>
                      {m.weakPoints.length > 0 && (
                        <p className="mt-1.5 truncate text-xs text-muted">
                          Fokus ulang: <span className="font-semibold text-ink">{m.weakPoints.slice(0, 2).join(", ")}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 border-t border-line pt-3">
                    <Link
                      href={`/uji?materi=${encodeURIComponent(m.id)}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-cobalt px-3.5 py-1.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-cobalt-dark"
                    >
                      <span>Uji Ulang →</span>
                    </Link>
                    <button
                      type="button"
                      disabled={snoozingId === m.id}
                      onClick={() => handleSnoozeReview(m)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-line bg-panel px-3.5 py-1.5 text-xs font-semibold text-ink transition-colors duration-200 hover:bg-panel-strong disabled:opacity-40"
                    >
                      {snoozingId === m.id ? "Menunda…" : "Tunda +3h"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </section>

      {/* Heatmap Hari Aktif */}
      <Card>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">15 minggu terakhir</p>
            <h2 className="text-lg font-bold">Kalender Hari Aktif</h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {selectedHeat && (
              <span className="rounded-full border border-line bg-panel px-3 py-1 font-mono text-xs text-ink">
                {selectedHeat.date} · {selectedHeat.minutes} menit
              </span>
            )}
            <div className="flex items-center gap-1.5 text-[11px] text-muted">
              <span>Jarang</span>
              {([0, 1, 2, 3, 4] as const).map((lvl) => (
                <span key={lvl} className={cn("h-3.5 w-3.5 rounded-[4px]", heatClass[lvl])} />
              ))}
              <span>Padat</span>
            </div>
          </div>
        </div>

        <div className="scroll-thin overflow-x-auto pb-1">
          <div className="inline-flex gap-1.5">
            {weeks.map((col, ci) => (
              <div key={ci} className="flex flex-col gap-1.5">
                {col.map((day) => {
                  const isSelected = selectedHeat?.date === day.date;
                  return (
                    <button
                      key={day.date}
                      type="button"
                      onClick={() => setSelectedHeat(day)}
                      title={`${day.date}: ${day.minutes} menit`}
                      aria-label={`${day.date}, ${day.minutes} menit`}
                      className={cn(
                        "h-4 w-4 rounded-[4px] transition-transform duration-150 hover:scale-110",
                        heatClass[day.level],
                        isSelected && "ring-2 ring-amber",
                      )}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Daftar Materi & CRUD */}
      <section>
        <SectionTitle
          kicker="Kurikulum pribadi"
          title={`Daftar Materi (${materi.length})`}
          right={
            <Button variant="primary" onClick={openCreate}>
              <IconPlus size={16} />
              Tambah Materi
            </Button>
          }
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {materi.map((m, idx) => (
            <motion.div
              key={m.id}
              initial={{ y: 12 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.03, ease: EASE }}
              className="flex flex-col justify-between rounded-[24px] border border-line bg-surface p-5"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {m.logoUrl ? (
                      <img
                        src={m.logoUrl}
                        alt={`Logo ${m.name}`}
                        className="h-11 w-11 rounded-2xl border border-line bg-panel object-contain p-1.5"
                      />
                    ) : (
                      <div
                        className={cn(
                          "grid h-11 w-11 shrink-0 place-items-center rounded-2xl font-display text-base font-extrabold text-white",
                          toneBg[m.tone] ?? "bg-cobalt",
                        )}
                      >
                        {m.name.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                    <div>
                      <h3 className="text-base font-bold leading-snug">{m.name}</h3>
                      <div className="mt-0.5 flex items-center gap-2">
                        <Chip className={cn(toneSoft[m.tone] ?? "bg-cobalt-soft", toneText[m.tone] ?? "text-cobalt")}>
                          {m.level}
                        </Chip>
                        <span className="font-mono text-[11px] text-muted">{m.sessions} sesi</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(m)}
                      aria-label={`Ubah ${m.name}`}
                      className="rounded-xl p-2 text-muted transition-colors hover:bg-panel hover:text-ink"
                    >
                      <IconEdit size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(m)}
                      aria-label={`Hapus ${m.name}`}
                      className="rounded-xl p-2 text-muted transition-colors hover:bg-coral-soft hover:text-coral"
                    >
                      <IconTrash size={16} />
                    </button>
                  </div>
                </div>

                {m.description && <p className="mt-3 text-xs leading-relaxed text-muted">{m.description}</p>}

                {/* Persentase + Delta */}
                <div className="mt-4">
                  <div className="mb-1.5 flex items-baseline justify-between">
                    <span className="font-display text-2xl font-extrabold">{m.percent}%</span>
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-0.5 font-mono text-xs font-semibold",
                        m.lastDelta > 0
                          ? "bg-emerald-soft text-emerald"
                          : m.lastDelta < 0
                            ? "bg-coral-soft text-coral"
                            : "bg-panel text-muted",
                      )}
                    >
                      {m.lastDelta > 0 ? `+${m.lastDelta}%` : `${m.lastDelta}%`} sesi terakhir
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-panel">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${m.percent}%` }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className={cn("h-full rounded-full", toneBg[m.tone] ?? "bg-cobalt")}
                    />
                  </div>
                </div>

                {/* Titik lemah */}
                {m.weakPoints.length > 0 && (
                  <div className="mt-4">
                    <p className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">Perlu diperkuat</p>
                    <div className="flex flex-wrap gap-1.5">
                      {m.weakPoints.map((wp) => (
                        <span key={wp} className="rounded-lg bg-panel px-2.5 py-1 text-[11px] font-medium text-ink">
                          {wp}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Aksi Video per Materi: + Uji Video & Riwayat */}
                {(() => {
                  const mSessions = sessionsByMateri.get(m.id) ?? [];
                  const isOpen = Boolean(expandedHistoryIds[m.id]);
                  return (
                    <div className="mt-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                          href={`/uji?materi=${encodeURIComponent(m.id)}`}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-cobalt px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-cobalt-dark"
                        >
                          <IconPlus size={14} />
                          <span>Uji Video</span>
                        </Link>
                        <button
                          type="button"
                          onClick={() => toggleHistory(m.id)}
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors duration-200",
                            isOpen
                              ? "border-cobalt bg-cobalt-soft text-cobalt"
                              : "border-line bg-panel text-ink hover:bg-panel-strong",
                          )}
                        >
                          <span>Riwayat ({mSessions.length})</span>
                          <IconChevron size={14} className={cn("transition-transform duration-200", isOpen && "rotate-180")} />
                        </button>
                      </div>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: "auto" }}
                            exit={{ height: 0 }}
                            transition={{ duration: 0.25, ease: EASE }}
                            className="overflow-hidden"
                          >
                            <div className="mt-3 space-y-2 rounded-2xl border border-line bg-bg p-3">
                              {mSessions.length === 0 ? (
                                <p className="text-center text-xs text-muted">
                                  Belum ada video yang diuji untuk materi ini.
                                </p>
                              ) : (
                                mSessions.map((s) => (
                                  <div
                                    key={s.id}
                                    className="flex flex-col gap-2 rounded-xl border border-line bg-surface p-2.5"
                                  >
                                    <div className="min-w-0">
                                      <p className="truncate text-xs font-bold text-ink">{s.videoTitle}</p>
                                      <div className="mt-1 flex flex-wrap items-center gap-2 font-mono text-[10px] text-muted">
                                        <span>Skor {s.score}</span>
                                        <span
                                          className={cn(
                                            "rounded-full px-1.5 py-0.5 font-bold",
                                            s.delta >= 0 ? "bg-emerald-soft text-emerald" : "bg-coral-soft text-coral",
                                          )}
                                        >
                                          {s.delta >= 0 ? `+${s.delta}%` : `${s.delta}%`}
                                        </span>
                                        <span>{formatDate(s.date)}</span>
                                      </div>
                                    </div>
                                    <Link
                                      href={`/uji?materi=${encodeURIComponent(m.id)}&url=${encodeURIComponent(s.videoUrl)}`}
                                      className="inline-flex w-fit items-center gap-1 rounded-full bg-panel px-2.5 py-1 text-[11px] font-semibold text-cobalt transition-colors hover:bg-cobalt hover:text-white"
                                    >
                                      <span>Uji Ulang →</span>
                                    </Link>
                                  </div>
                                ))
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })()}
              </div>

              {/* Footer: Toggle Portofolio */}
              <div className="mt-5 flex items-center justify-between border-t border-line pt-3.5">
                <span className="text-xs font-medium text-muted">Tampil di Portofolio</span>
                <Switch
                  checked={m.showInPortfolio}
                  label={`Tampilkan ${m.name} di Portofolio`}
                  onChange={(v) => {
                    update(m.id, { showInPortfolio: v });
                    toast(
                      v ? `${m.name} ditandai tampil di Portofolio` : `${m.name} disembunyikan dari Portofolio`,
                      v ? "emerald" : "cobalt",
                    );
                  }}
                />
              </div>
            </motion.div>
          ))}

          {/* Kartu Dashed Tambah Materi */}
          <button
            type="button"
            onClick={openCreate}
            className="flex min-h-[240px] flex-col items-center justify-center gap-3 rounded-[24px] border-2 border-dashed border-line bg-bg p-6 text-center transition-colors duration-200 hover:border-cobalt hover:bg-surface"
          >
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-cobalt-soft text-cobalt">
              <IconPlus size={22} />
            </span>
            <div>
              <p className="font-display text-base font-bold text-ink">+ Tambah Materi</p>
              <p className="mt-1 text-xs text-muted">Catat topik baru lengkap dengan logo dan target portofolio.</p>
            </div>
          </button>
        </div>
      </section>

      {/* Baris Bawah Asimetris: Sesi Terakhir (8) + Teaser Zona Refresh (4) */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <Card className="lg:col-span-8">
          <SectionTitle
            kicker="Riwayat terbaru"
            title="Sesi Uji Terakhir"
            right={
              <Link href="/uji" className="text-xs font-semibold text-cobalt hover:underline">
                Buka Ruang Uji →
              </Link>
            }
          />
          <div className="divide-y divide-line">
            {sessions.slice(0, 10).map((s) => (
              <div key={s.id} className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-panel text-cobalt">
                    <IconPlay size={15} />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-ink">{s.videoTitle}</p>
                    <p className="text-xs text-muted">
                      {s.materiName} · {s.platform} · {formatDate(s.date)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-semibold text-ink">Skor {s.score}</span>
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-0.5 font-mono text-xs font-bold",
                      s.delta >= 0 ? "bg-emerald-soft text-emerald" : "bg-coral-soft text-coral",
                    )}
                  >
                    {s.delta >= 0 ? `+${s.delta}%` : `${s.delta}%`}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Teaser Zona Refresh */}
        <div className="flex flex-col justify-between rounded-[24px] rounded-tl-[10px] border border-line bg-panel p-6 lg:col-span-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-cobalt-soft px-3 py-1 font-mono text-[11px] font-bold text-cobalt">
              <IconBolt size={14} />
              ANTI-NGANTUK
            </span>
            <h2 className="mt-4 font-display text-2xl font-extrabold leading-tight">
              Otak mulai jenuh? Jeda 3 menit di Zona Refresh.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted">
              Mainkan Memory Pulse Grid, Speed Quiz 60 detik dari materimu sendiri, atau aktifkan pengingat istirahat
              mata 20-20-20.
            </p>
          </div>

          <div className="mt-6 space-y-2.5">
            <div className="flex items-center justify-between rounded-2xl bg-surface px-4 py-2.5 text-xs">
              <span className="font-semibold text-ink">Memory Pulse Grid</span>
              <span className="font-mono text-muted">4×4 pola</span>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-surface px-4 py-2.5 text-xs">
              <span className="font-semibold text-ink">Speed Quiz Arcade</span>
              <span className="font-mono text-amber">60 detik</span>
            </div>
            <Link
              href="/refresh"
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-cobalt px-4 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-cobalt-dark"
            >
              <span>Masuk Zona Refresh</span>
              <IconArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Modal Tambah / Edit Materi */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? `Ubah Materi · ${editing.name}` : "Tambah Materi Baru"}
      >
        <form onSubmit={handleSaveMateri} className="space-y-4">
          <Field label="Nama Materi">
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Docker, Go, Jaringan Komputer"
              className={inputCls}
            />
          </Field>

          <Field label="Level Saat Ini">
            <div className="grid grid-cols-3 gap-2">
              {LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevel(lvl)}
                  className={cn(
                    "rounded-2xl border px-3 py-2.5 text-xs font-semibold transition-colors",
                    level === lvl
                      ? "border-cobalt bg-cobalt text-white"
                      : "border-line bg-bg text-muted hover:text-ink",
                  )}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </Field>

          <Field label="Deskripsi Singkat">
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Fokus materi atau target yang ingin dikuasai…"
              className={inputCls}
            />
          </Field>

          {/* Upload Logo Drag & Drop */}
          <div>
            <span className="mb-1.5 block text-xs font-semibold text-muted">Logo Materi (PNG / SVG / JPG · maks 1MB)</span>
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragging(false);
                handleLogoFile(e.dataTransfer.files?.[0]);
              }}
              className={cn(
                "flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed p-5 text-center transition-colors",
                dragging ? "border-cobalt bg-cobalt-soft" : "border-line bg-bg",
              )}
            >
              {logoUrl ? (
                <div className="flex items-center gap-4">
                  <img
                    src={logoUrl}
                    alt="Pratinjau logo materi"
                    className="h-14 w-14 rounded-2xl border border-line bg-panel object-contain p-1.5"
                  />
                  <div className="text-left">
                    <p className="text-xs font-semibold text-ink">Logo siap dipakai</p>
                    <div className="mt-1.5 flex gap-2">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="rounded-lg bg-panel px-2.5 py-1 text-xs font-semibold text-ink hover:bg-panel-strong"
                      >
                        Ganti
                      </button>
                      <button
                        type="button"
                        onClick={() => setLogoUrl(null)}
                        className="rounded-lg bg-coral-soft px-2.5 py-1 text-xs font-semibold text-coral"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-panel text-muted">
                    <IconUpload size={18} />
                  </span>
                  <div className="text-xs text-muted">
                    Tarik file ke sini atau{" "}
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="font-semibold text-cobalt hover:underline"
                    >
                      pilih dari perangkat
                    </button>
                  </div>
                </>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept=".png,.svg,.jpg,.jpeg,.webp,image/png,image/svg+xml,image/jpeg,image/webp"
                className="hidden"
                onChange={(e) => handleLogoFile(e.target.files?.[0])}
              />
            </div>
            {logoError && <p className="mt-1.5 text-xs font-semibold text-coral">{logoError}</p>}
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-line bg-panel px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-ink">Tampilkan di Portofolio</p>
              <p className="text-xs text-muted">Persentase keahlian akan ikut tersinkron ke halaman publik.</p>
            </div>
            <Switch checked={showInPortfolio} onChange={setShowInPortfolio} label="Tampilkan di Portofolio" />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>
              Batal
            </Button>
            <Button type="submit" variant="primary">
              {editing ? "Simpan Perubahan" : "Buat Materi"}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Dialog Konfirmasi Hapus */}
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Hapus Materi?"
        message={`Materi "${deleteTarget?.name ?? ""}" akan dihapus dari daftar belajarmu. Tindakan ini tidak bisa dibatalkan.`}
        confirmLabel="Ya, Hapus"
        onConfirm={() => {
          if (deleteTarget) {
            remove(deleteTarget.id);
            toast(`Materi "${deleteTarget.name}" dihapus`, "coral");
          }
        }}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  );
}

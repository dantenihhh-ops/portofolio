"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  IconChat,
  IconCheck,
  IconChevron,
  IconClose,
  IconLink,
  IconPlay,
  IconSend,
  IconSpark,
  IconTerminal,
} from "@/components/icons";
import { useMateri } from "@/components/materi-store";
import { Button, Card, Chip, Field, inputCls, SectionTitle, TypingBars, useToast } from "@/components/ui";
import type { ChatMessage, Evaluation, ExamPackage, StudySession, TerminalStep } from "@/lib/types";
import { cn, detectPlatform, EASE, formatDate, toneBg, toneSoft, toneText, uid, youtubeId } from "@/lib/utils";

interface UjiProps {
  exam: ExamPackage;
  evaluation: Evaluation;
  initialChat: ChatMessage[];
  initialSessions: StudySession[];
}

const SAMPLE_YT = "https://www.youtube.com/watch?v=rfscVS0vtbw";

/* ---------- Simulated Terminal Split-Screen ---------- */
function SimulatedTerminal({ steps }: { steps: TerminalStep[] }) {
  const [stepIdx, setStepIdx] = useState(0);
  const [typedCmd, setTypedCmd] = useState("");
  const [showOutput, setShowOutput] = useState(false);
  const [runKey, setRunKey] = useState(0);

  const current = steps[stepIdx] ?? steps[0];

  useEffect(() => {
    if (!current) return;
    setTypedCmd("");
    setShowOutput(false);
    let i = 0;
    const cmd = current.command;
    const interval = setInterval(() => {
      i += 1;
      setTypedCmd(cmd.slice(0, i));
      if (i >= cmd.length) {
        clearInterval(interval);
        setTimeout(() => setShowOutput(true), 220);
      }
    }, 24);
    return () => clearInterval(interval);
  }, [current, runKey]);

  if (!current) return null;

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      {/* Kiri: Terminal Solid #0A0A0A */}
      <div className="flex flex-col justify-between overflow-hidden rounded-[22px] border border-line bg-terminal text-term-text lg:col-span-7">
        <div>
          <div className="flex items-center justify-between border-b border-line bg-[#14171d] px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-coral" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald" />
              <span className="ml-2 font-mono text-xs text-muted">sokudo@learn:~/lab</span>
            </div>
            <div className="flex items-center gap-1.5">
              {steps.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setStepIdx(idx)}
                  className={cn(
                    "rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold transition-colors",
                    idx === stepIdx ? "bg-cobalt text-white" : "bg-panel text-muted hover:text-ink",
                  )}
                >
                  #{idx + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="min-h-[200px] p-4 font-mono text-xs leading-relaxed sm:text-[13px]">
            <div className="flex items-start gap-2">
              <span className="select-none font-bold text-term-green">$</span>
              <span className="break-all text-white">
                {typedCmd}
                {!showOutput && <span className="ml-0.5 inline-block h-4 w-2 bg-cobalt align-middle" />}
              </span>
            </div>

            {showOutput && (
              <motion.pre
                initial={{ y: 6 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="mt-3 whitespace-pre-wrap rounded-xl bg-[#111318] p-3 text-term-text"
              >
                {current.output}
              </motion.pre>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-[#14171d] px-4 py-2.5">
          <span className="font-mono text-[11px] text-muted">
            Langkah {stepIdx + 1} dari {steps.length}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setRunKey((k) => k + 1)}
              className="rounded-full bg-panel px-3 py-1 font-mono text-[11px] font-semibold text-ink hover:bg-panel-strong"
            >
              Jalankan ulang
            </button>
            <button
              type="button"
              onClick={() => setStepIdx((s) => (s + 1) % steps.length)}
              className="rounded-full bg-cobalt px-3 py-1 font-mono text-[11px] font-semibold text-white hover:bg-cobalt-dark"
            >
              Langkah berikutnya →
            </button>
          </div>
        </div>
      </div>

      {/* Kanan: Mentor Breakdown */}
      <div className="flex flex-col justify-between gap-3 rounded-[22px] border border-line bg-panel p-5 lg:col-span-5">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-cobalt-soft text-cobalt">
              <IconTerminal size={16} />
            </span>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted">Mentor Breakdown</p>
              <h4 className="text-sm font-bold text-ink">Bedah Perintah #{stepIdx + 1}</h4>
            </div>
          </div>

          <div className="space-y-3 text-xs leading-relaxed">
            <div className="rounded-2xl border border-line bg-surface p-3.5">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-cobalt">Alat (Tool)</p>
              <p className="mt-1 text-ink">{current.explanation_tool}</p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-3.5">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber">Strategi</p>
              <p className="mt-1 text-ink">{current.explanation_strategy}</p>
            </div>
            <div className="rounded-2xl border border-emerald bg-emerald-soft p-3.5">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald">
                Instruksi Sokudo IDE
              </p>
              <p className="mt-1 text-ink">{current.sokudo_instruction}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Halaman Utama Ruang Uji ---------- */
export function UjiView({ exam: initialExam, evaluation: initialEvaluation, initialChat, initialSessions }: UjiProps) {
  const searchParams = useSearchParams();
  const { materi, refresh: refreshMateri } = useMateri();
  const toast = useToast();

  const initialUrl = searchParams.get("url") ?? SAMPLE_YT;
  const initialMateriParam = searchParams.get("materi") ?? "auto";
  const [url, setUrl] = useState(initialUrl);
  const [selectedMateri, setSelectedMateri] = useState<string>(initialMateriParam);
  const [detectedMateriId, setDetectedMateriId] = useState<string>(materi[0]?.id ?? "auto");
  const [sessions, setSessions] = useState<StudySession[]>(initialSessions);
  const [difficulty, setDifficulty] = useState<string>("Menengah");
  const [planBOpen, setPlanBOpen] = useState(false);
  const [planBNotes, setPlanBNotes] = useState("");
  const [transcriptStatus, setTranscriptStatus] = useState<{
    source: "youtube-captions" | "manual" | "none";
    chars: number;
    lang?: string;
  } | null>(null);

  const [exam, setExam] = useState<ExamPackage>(initialExam);
  const [evaluation, setEvaluation] = useState<Evaluation>(initialEvaluation);

  const [examGenerated, setExamGenerated] = useState(true);
  const [generating, setGenerating] = useState(false);

  // Answers state
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [shortAnswers, setShortAnswers] = useState<Record<string, string>>({});
  const [caseExplanation, setCaseExplanation] = useState("");
  const [caseCode, setCaseCode] = useState(initialExam.caseStudy.starterCode);

  // Evaluation state
  const [evaluating, setEvaluating] = useState(false);
  const [evaluated, setEvaluated] = useState(false);

  // Contextual Chat & Floating Mentor FAB share the same tutor session
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(initialChat);
  const [chatInput, setChatInput] = useState("");
  const [aiTyping, setAiTyping] = useState(false);
  const [fabOpen, setFabOpen] = useState(false);

  // Sync URL & Materi if query params change
  useEffect(() => {
    const qUrl = searchParams.get("url");
    if (qUrl) setUrl(qUrl);
    const qMateri = searchParams.get("materi");
    if (qMateri) setSelectedMateri(qMateri);
  }, [searchParams]);

  const platform = useMemo(() => detectPlatform(url), [url]);
  const ytId = useMemo(() => youtubeId(url), [url]);

  const activeMateriId = selectedMateri !== "auto" ? selectedMateri : detectedMateriId || materi[0]?.id || "auto";
  const activeMateriName = materi.find((m) => m.id === activeMateriId)?.name ?? exam.topicMix[0]?.name ?? "Python";

  const filteredSessions = useMemo(() => {
    if (selectedMateri === "auto") return sessions.slice(0, 8);
    return sessions.filter((s) => s.materiId === selectedMateri);
  }, [sessions, selectedMateri]);

  const handleGenerate = async (overrideUrl?: string, overrideMateriId?: string) => {
    const targetUrl = (overrideUrl ?? url).trim();
    const targetMateri = overrideMateriId ?? selectedMateri;
    if (!targetUrl && !planBNotes.trim()) {
      toast("Tempel URL video atau isi catatan Rencana B terlebih dahulu.", "amber");
      return;
    }
    setGenerating(true);
    setEvaluated(false);
    try {
      const res = await fetch("/api/uji/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: targetUrl,
          materiId: targetMateri,
          manualNotes: planBNotes.trim(),
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        exam?: ExamPackage;
        recommendedMateriId?: string;
        difficulty?: string;
        transcriptSource?: "youtube-captions" | "manual" | "none";
        transcriptChars?: number;
        transcriptLang?: string;
        meta?: {
          transcriptSource?: "youtube-captions" | "manual" | "none";
          transcriptChars?: number;
          transcriptLang?: string;
        };
      };
      if (!res.ok || !data.ok || !data.exam) {
        toast(data.error ?? "Gagal menyusun paket uji.", "coral");
        return;
      }
      setExam(data.exam);
      if (data.recommendedMateriId) setDetectedMateriId(data.recommendedMateriId);
      if (data.difficulty) setDifficulty(data.difficulty);
      const tSource = data.transcriptSource ?? data.meta?.transcriptSource ?? "none";
      const tChars = data.transcriptChars ?? data.meta?.transcriptChars ?? 0;
      const tLang = data.transcriptLang ?? data.meta?.transcriptLang;
      setTranscriptStatus({ source: tSource, chars: tChars, lang: tLang });
      if (tSource === "none") {
        setPlanBOpen(true);
      }
      setMcqAnswers({});
      setShortAnswers({});
      setCaseExplanation("");
      setCaseCode(data.exam.caseStudy.starterCode);
      setChatMessages([
        {
          id: uid("c"),
          role: "ai",
          content: `Halo! Aku tutor untuk video "${data.exam.videoTitle}". Tanyakan bagian yang masih membingungkan.`,
        },
      ]);
      setExamGenerated(true);
      toast("Paket uji pemahaman siap dikerjakan", "cobalt");
    } catch {
      toast("Gagal menghubungi API analisis video.", "coral");
    } finally {
      setGenerating(false);
    }
  };

  const handleEvaluate = async () => {
    setEvaluating(true);
    try {
      const res = await fetch("/api/uji/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          materiId: activeMateriId,
          videoUrl: url.trim(),
          videoTitle: exam.videoTitle,
          platform,
          difficulty,
          topicMix: exam.topicMix,
          questions: exam.questions,
          answers: { mcq: mcqAnswers, short: shortAnswers },
          caseStudyText: caseExplanation,
          caseStudyCode: caseCode,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        sessionId?: string;
        evaluation?: Evaluation;
      };
      if (!res.ok || !data.ok || !data.evaluation) {
        toast(data.error ?? "Gagal mengevaluasi jawaban.", "coral");
        return;
      }
      setEvaluation(data.evaluation);
      setEvaluated(true);
      setSessions((prev) => [
        {
          id: data.sessionId ?? uid("s"),
          materiId: activeMateriId,
          materiName: data.evaluation!.materiName,
          videoUrl: url.trim() || SAMPLE_YT,
          videoTitle: exam.videoTitle,
          platform: platform === "instagram" ? "Instagram" : platform === "tiktok" ? "TikTok" : "YouTube",
          score: data.evaluation!.score,
          delta: data.evaluation!.delta,
          date: new Date().toISOString(),
        },
        ...prev,
      ]);
      await refreshMateri();
      const dStr = data.evaluation.delta >= 0 ? `+${data.evaluation.delta}%` : `${data.evaluation.delta}%`;
      toast(`Evaluasi selesai · Skor ${data.evaluation.score} (${dStr})`, data.evaluation.delta >= 0 ? "emerald" : "coral");
    } catch {
      toast("Gagal menghubungi API evaluasi.", "coral");
    } finally {
      setEvaluating(false);
    }
  };

  const sendTutorMessage = async (text: string) => {
    const clean = text.trim();
    if (!clean || aiTyping) return;
    const nextHistory = [...chatMessages, { id: uid("u"), role: "user" as const, content: clean }];
    setChatMessages(nextHistory);
    setChatInput("");
    setAiTyping(true);
    try {
      const res = await fetch("/api/uji/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          videoTitle: exam.videoTitle,
          materiName: activeMateriName,
          message: clean,
          history: chatMessages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = (await res.json()) as { ok?: boolean; reply?: string };
      setChatMessages((prev) => [
        ...prev,
        { id: uid("a"), role: "ai", content: data.reply ?? "Maaf, tutor belum bisa membalas saat ini." },
      ]);
    } catch {
      setChatMessages((prev) => [
        ...prev,
        { id: uid("a"), role: "ai", content: "Gagal menghubungi tutor AI. Coba lagi sebentar." },
      ]);
    } finally {
      setAiTyping(false);
    }
  };

  const platformBadge = () => {
    if (platform === "youtube") {
      return <Chip className="bg-emerald-soft text-emerald">YouTube · Aktif</Chip>;
    }
    if (platform === "instagram") {
      return <Chip className="bg-amber-soft text-amber">Instagram · Segera</Chip>;
    }
    if (platform === "tiktok") {
      return <Chip className="bg-amber-soft text-amber">TikTok · Segera</Chip>;
    }
    return <Chip className="bg-panel text-muted">Menunggu URL</Chip>;
  };

  return (
    <div className="space-y-6">
      {/* Materi Selector Strip (Solid Pill Buttons) */}
      <Card className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Target pencatatan video</p>
            <h2 className="text-base font-bold text-ink">
              Pilih Materi Tujuan:{" "}
              <span className="text-cobalt">
                {selectedMateri === "auto"
                  ? "Auto AI (Deteksi Otomatis)"
                  : materi.find((m) => m.id === selectedMateri)?.name ?? "Materi"}
              </span>
            </h2>
          </div>
          <Chip className="bg-cobalt-soft text-cobalt font-mono">
            {selectedMateri === "auto" ? "Mode Auto" : `${filteredSessions.length} riwayat video`}
          </Chip>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedMateri("auto")}
            className={cn(
              "rounded-full border px-3.5 py-2 text-xs font-bold transition-colors duration-200",
              selectedMateri === "auto"
                ? "border-cobalt bg-cobalt text-white"
                : "border-line bg-panel text-ink hover:bg-panel-strong",
            )}
          >
            Auto AI
          </button>
          {materi.map((m) => {
            const active = selectedMateri === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedMateri(m.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition-colors duration-200",
                  active
                    ? "border-cobalt bg-cobalt text-white"
                    : "border-line bg-panel text-ink hover:bg-panel-strong",
                )}
              >
                <span>{m.name}</span>
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 font-mono text-[10px]",
                    active ? "bg-[#1e53c6] text-white" : "bg-surface text-muted",
                  )}
                >
                  {m.percent}%
                </span>
              </button>
            );
          })}
        </div>
      </Card>

      {/* Bagian 1: Sumber Video & Auto-Topic Detection (Asimetris 7 + 5) */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <Card className="space-y-4 lg:col-span-7">
          <SectionTitle
            kicker="Langkah 1 · Sumber belajar"
            title="Tempel URL Video Tutorial"
            right={platformBadge()}
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
            <div className="sm:col-span-8">
              <Field label="URL Video (YouTube / Reels / TikTok)">
                <div className="relative">
                  <IconLink size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
                  <input
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://www.youtube.com/watch?v=..."
                    className={`${inputCls} pl-10`}
                  />
                </div>
              </Field>
            </div>
            <div className="sm:col-span-4">
              <Field label="Target Materi">
                <select
                  value={selectedMateri}
                  onChange={(e) => setSelectedMateri(e.target.value)}
                  className={inputCls}
                >
                  <option value="auto">Auto: biar AI pilih</option>
                  {materi.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} ({m.percent}%)
                    </option>
                  ))}
                </select>
              </Field>
            </div>
          </div>

          {(platform === "instagram" || platform === "tiktok") && (
            <div className="rounded-2xl border border-amber bg-amber-soft px-4 py-3 text-xs text-ink">
              Ekstraksi otomatis untuk {platform === "instagram" ? "Instagram" : "TikTok"} segera hadir. Gunakan{" "}
              <button type="button" onClick={() => setPlanBOpen(true)} className="font-bold text-amber underline">
                Rencana B (catatan manual)
              </button>{" "}
              untuk tetap membuat soal dari video ini.
            </div>
          )}

          {/* Embedded YouTube Iframe */}
          {ytId ? (
            <div className="overflow-hidden rounded-[20px] border border-line bg-terminal">
              <div className="aspect-video w-full">
                <iframe
                  src={`https://www.youtube.com/embed/${ytId}`}
                  title="Pemutar Video YouTube"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 rounded-[20px] border border-dashed border-line bg-bg px-4 py-10 text-center">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-panel text-muted">
                <IconPlay size={18} />
              </span>
              <p className="text-sm font-semibold text-ink">Pratinjau video YouTube akan tampil di sini</p>
              <button
                type="button"
                onClick={() => setUrl(SAMPLE_YT)}
                className="text-xs font-semibold text-cobalt hover:underline"
              >
                Gunakan tautan contoh YouTube
              </button>
            </div>
          )}

          {/* Status Transkrip Otomatis / Manual */}
          {transcriptStatus && (
            <div
              className={cn(
                "flex flex-wrap items-center justify-between gap-2 rounded-2xl border px-4 py-2.5 text-xs font-semibold",
                transcriptStatus.source === "youtube-captions"
                  ? "border-emerald bg-emerald-soft text-emerald"
                  : transcriptStatus.source === "manual"
                    ? "border-cobalt bg-cobalt-soft text-cobalt"
                    : "border-amber bg-amber-soft text-amber",
              )}
            >
              <span>
                {transcriptStatus.source === "youtube-captions"
                  ? `Transkrip YouTube otomatis diambil (${transcriptStatus.chars} karakter · ${transcriptStatus.lang ?? "auto"})`
                  : transcriptStatus.source === "manual"
                    ? "Menggunakan catatan manual (Rencana B)"
                    : "Subtitle otomatis tidak tersedia — isi Rencana B agar soal lebih akurat"}
              </span>
            </div>
          )}

          {/* Rencana B Collapsible */}
          <div className="rounded-2xl border border-line bg-panel">
            <button
              type="button"
              onClick={() => setPlanBOpen((v) => !v)}
              className="flex w-full items-center justify-between px-4 py-3 text-left text-xs font-semibold text-ink"
            >
              <span>Rencana B: Tempel transkrip atau catatan manual (opsional)</span>
              <IconChevron size={16} className={cn("transition-transform duration-200", planBOpen && "rotate-180")} />
            </button>
            <AnimatePresence initial={false}>
              {planBOpen && (
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: "auto" }}
                  exit={{ height: 0 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-line p-4">
                    <textarea
                      rows={4}
                      value={planBNotes}
                      onChange={(e) => setPlanBNotes(e.target.value)}
                      placeholder="Jika video tidak punya subtitle atau berasal dari Reels/TikTok, tempel poin-poin penting atau transkrip di sini…"
                      className={inputCls}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="text-xs text-muted">Semua soal, studi kasus, dan simulasi terminal disusun dalam 1 halaman.</p>
            <Button variant="primary" onClick={() => handleGenerate()} disabled={generating}>
              <IconSpark size={16} />
              {generating ? "Menyusun paket uji…" : "Buat Paket Uji"}
            </Button>
          </div>

          {/* Video yang Pernah Dipelajari di Materi Ini */}
          <div className="border-t border-line pt-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted">Riwayat materi terpilih</p>
                <h3 className="text-sm font-bold text-ink">
                  Video yang Pernah Dipelajari di{" "}
                  {selectedMateri === "auto"
                    ? "Semua Materi"
                    : materi.find((m) => m.id === selectedMateri)?.name ?? "Materi Ini"}
                </h3>
              </div>
              <span className="font-mono text-[11px] text-muted">{filteredSessions.length} video</span>
            </div>

            {filteredSessions.length === 0 ? (
              <p className="rounded-2xl border border-line bg-bg px-4 py-3 text-xs text-muted">
                Belum ada riwayat video untuk materi ini. Tempel URL di atas untuk mulai sesi pertama.
              </p>
            ) : (
              <div className="space-y-2">
                {filteredSessions.map((s) => (
                  <div
                    key={s.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-bg px-3.5 py-2.5"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold text-ink">{s.videoTitle}</p>
                      <div className="mt-0.5 flex flex-wrap items-center gap-2 font-mono text-[10px] text-muted">
                        <span>{s.materiName}</span>
                        <span>· Skor {s.score}</span>
                        <span
                          className={cn(
                            "rounded-full px-1.5 py-0.5 font-bold",
                            s.delta >= 0 ? "bg-emerald-soft text-emerald" : "bg-coral-soft text-coral",
                          )}
                        >
                          {s.delta >= 0 ? `+${s.delta}%` : `${s.delta}%`}
                        </span>
                        <span>· {formatDate(s.date)}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={generating}
                      onClick={() => {
                        setUrl(s.videoUrl);
                        setSelectedMateri(s.materiId);
                        void handleGenerate(s.videoUrl, s.materiId);
                      }}
                      className="shrink-0 rounded-full bg-cobalt px-3 py-1.5 text-[11px] font-semibold text-white transition-colors duration-200 hover:bg-cobalt-dark disabled:opacity-40"
                    >
                      Uji Ulang (Re-Test)
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Card>

        {/* Kolom Kanan: Auto-Topic Detection + Contextual AI Chat */}
        <div className="flex flex-col gap-5 lg:col-span-5">
          {/* Auto-Topic Detection */}
          <Card>
            <SectionTitle
              kicker="Deteksi topik otomatis"
              title="Komposisi Materi Video"
              right={<Chip className="bg-cobalt-soft text-cobalt">Auto</Chip>}
            />
            <p className="text-sm font-bold text-ink">{exam.videoTitle}</p>

            {/* Segmented Solid Bar */}
            <div className="mt-4 flex h-4 w-full overflow-hidden rounded-full bg-panel">
              {exam.topicMix.map((t) => (
                <div
                  key={t.name}
                  style={{ width: `${t.percent}%` }}
                  className={cn("h-full", toneBg[t.tone] ?? "bg-cobalt")}
                  title={`${t.name} ${t.percent}%`}
                />
              ))}
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {exam.topicMix.map((t) => (
                <Chip key={t.name} className={cn(toneSoft[t.tone] ?? "bg-cobalt-soft", toneText[t.tone] ?? "text-cobalt")}>
                  {t.name} {t.percent}%
                </Chip>
              ))}
            </div>

            <p className="mt-3 rounded-2xl bg-panel p-3.5 text-xs leading-relaxed text-muted">{exam.recommendation}</p>
          </Card>

          {/* Contextual AI Chat Panel */}
          <Card className="flex flex-1 flex-col">
            <SectionTitle
              kicker="Diskusi kontekstual"
              title="Tanya Tutor Video Ini"
              right={<Chip className="bg-emerald-soft text-emerald">Aktif</Chip>}
            />
            <div className="scroll-thin flex max-h-[260px] flex-1 flex-col gap-2.5 overflow-y-auto pr-1">
              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed",
                    msg.role === "user"
                      ? "ml-auto rounded-br-[6px] bg-cobalt text-white"
                      : "mr-auto rounded-bl-[6px] border border-line bg-panel text-ink",
                  )}
                >
                  {msg.content}
                </div>
              ))}
              {aiTyping && (
                <div className="mr-auto rounded-2xl rounded-bl-[6px] border border-line bg-panel px-4 py-2.5">
                  <TypingBars />
                </div>
              )}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendTutorMessage(chatInput);
              }}
              className="mt-3 flex items-center gap-2"
            >
              <input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Tanya bagian video yang membingungkan…"
                className={inputCls}
              />
              <Button type="submit" variant="primary" disabled={!chatInput.trim() || aiTyping} className="shrink-0 px-3.5">
                <IconSend size={15} />
              </Button>
            </form>
          </Card>
        </div>
      </section>

      {/* Bagian 2: Paket Uji 1 Halaman */}
      {examGenerated && (
        <motion.div
          initial={{ y: 12 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="space-y-6"
        >
          {/* Pilihan Ganda & Isian Singkat */}
          <Card className="space-y-5">
            <SectionTitle
              kicker="Langkah 2 · Paket soal"
              title="Uji Pemahaman Konsep"
              right={<Chip className="bg-panel text-muted font-mono">{exam.questions.length} butir</Chip>}
            />

            <div className="space-y-5">
              {exam.questions.map((q, idx) => (
                <div key={q.id} className="rounded-2xl border border-line bg-bg p-4">
                  <p className="text-sm font-semibold text-ink">
                    <span className="mr-2 font-mono text-cobalt">{idx + 1}.</span>
                    {q.question}
                  </p>

                  {q.type === "mcq" ? (
                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {q.options.map((opt, oi) => {
                        const selected = mcqAnswers[q.id] === oi;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setMcqAnswers((prev) => ({ ...prev, [q.id]: oi }))}
                            className={cn(
                              "flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors",
                              selected
                                ? "border-cobalt bg-cobalt text-white"
                                : "border-line bg-surface text-ink hover:bg-panel",
                            )}
                          >
                            <span
                              className={cn(
                                "grid h-5 w-5 shrink-0 place-items-center rounded-md font-mono text-[11px] font-bold",
                                selected ? "bg-white text-cobalt" : "bg-panel text-muted",
                              )}
                            >
                              {String.fromCharCode(65 + oi)}
                            </span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="mt-3 space-y-1.5">
                      <textarea
                        rows={2}
                        value={shortAnswers[q.id] ?? ""}
                        onChange={(e) => setShortAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                        placeholder="Tulis jawabanmu dengan bahasa sendiri…"
                        className={inputCls}
                      />
                      <p className="text-[11px] text-muted">Petunjuk: {q.hint}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Card>

          {/* Studi Kasus */}
          <Card className="space-y-4">
            <SectionTitle
              kicker="Langkah 3 · Praktik terapan"
              title={`Studi Kasus: ${exam.caseStudy.title}`}
              right={<Chip className="bg-amber-soft text-amber font-mono">{exam.caseStudy.language}</Chip>}
            />
            <p className="rounded-2xl bg-panel p-4 text-sm leading-relaxed text-ink">{exam.caseStudy.prompt}</p>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Field label="Penjelasan Pendekatan & Edge Case">
                  <textarea
                    rows={8}
                    value={caseExplanation}
                    onChange={(e) => setCaseExplanation(e.target.value)}
                    placeholder="Jelaskan alur logika dan bagaimana fungsi menangani folder yang tidak ditemukan…"
                    className={inputCls}
                  />
                </Field>
              </div>
              <div className="lg:col-span-7">
                <Field label={`Kode Solusi (${exam.caseStudy.language})`}>
                  <textarea
                    rows={8}
                    value={caseCode}
                    onChange={(e) => setCaseCode(e.target.value)}
                    spellCheck={false}
                    className="w-full rounded-2xl border border-line bg-terminal p-4 font-mono text-xs leading-relaxed text-term-text outline-none focus:border-cobalt"
                  />
                </Field>
              </div>
            </div>
          </Card>

          {/* Simulated Terminal Split-Screen */}
          <Card className="space-y-4">
            <SectionTitle
              kicker="Langkah 4 · Simulasi praktik"
              title="Simulated Terminal & Mentor Breakdown"
              right={<Chip className="bg-panel text-muted font-mono">Sokudo IDE</Chip>}
            />
            <SimulatedTerminal steps={exam.terminal} />
          </Card>

          {/* Tombol Kirim Evaluasi */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-line bg-surface p-5">
            <div>
              <p className="font-display text-base font-bold">Siap dinilai AI?</p>
              <p className="text-xs text-muted">
                AI akan mengevaluasi konsep, melakukan dry-run kode, dan menghitung perubahan persentase materi.
              </p>
            </div>
            <Button variant="emerald" onClick={handleEvaluate} disabled={evaluating} className="px-6 py-3">
              <IconCheck size={17} />
              {evaluating ? "Menganalisis jawaban…" : "Kirim & Evaluasi AI"}
            </Button>
          </div>
        </motion.div>
      )}

      {/* Bagian 3: Panel Evaluasi AI */}
      {evaluated && (
        <motion.section
          initial={{ y: 16 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          <Card className="space-y-5 border-emerald">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-emerald">Hasil Evaluasi AI</p>
                <h2 className="mt-0.5 text-2xl font-extrabold">
                  Skor {evaluation.score} · {evaluation.materiName} {evaluation.before}% → {evaluation.after}%
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <Chip className="bg-emerald-soft text-emerald font-mono text-sm">
                  {evaluation.delta >= 0 ? `+${evaluation.delta}%` : `${evaluation.delta}%`}
                </Chip>
                <Chip
                  className={cn(
                    "font-mono uppercase",
                    evaluation.verdict === "paham" ? "bg-emerald text-white" : "bg-coral text-white",
                  )}
                >
                  {evaluation.verdict === "paham" ? "Verdict: Paham" : "Verdict: Perlu Ulang"}
                </Chip>
              </div>
            </div>

            <p className="rounded-2xl bg-panel p-4 text-sm leading-relaxed text-ink">{evaluation.reason}</p>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-emerald bg-emerald-soft p-4">
                <p className="font-mono text-xs font-bold uppercase text-emerald">Sudah Dikuasai</p>
                <ul className="mt-2.5 space-y-1.5 text-xs text-ink">
                  {evaluation.mastered.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-coral bg-coral-soft p-4">
                <p className="font-mono text-xs font-bold uppercase text-coral">Masih Kurang</p>
                <ul className="mt-2.5 space-y-1.5 text-xs text-ink">
                  {evaluation.weak.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="rounded-2xl border border-line bg-panel p-4 lg:col-span-5">
                <p className="font-mono text-xs font-bold uppercase text-amber">Cara Lebih Mudah</p>
                <p className="mt-2 text-xs leading-relaxed text-ink">{evaluation.easierWay}</p>
              </div>

              <div className="rounded-2xl border border-line bg-terminal p-4 font-mono text-xs text-term-text lg:col-span-7">
                <p className="mb-2 text-[11px] font-bold uppercase text-term-green">Dry-Run Trace Kode</p>
                <ol className="space-y-1">
                  {evaluation.dryRun.map((line, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-muted">{i + 1}.</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Card>
        </motion.section>
      )}

      {/* Floating AI Mentor FAB (kanan bawah, jendela chat solid tanpa transparansi) */}
      <div className="fixed bottom-24 right-4 z-50 md:bottom-6 md:right-6">
        <AnimatePresence>
          {fabOpen && (
            <motion.div
              initial={{ y: 20, scale: 0.95 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 16, scale: 0.96 }}
              transition={{ duration: 0.28, ease: EASE }}
              className="mb-3 flex h-[420px] w-[min(92vw,360px)] flex-col overflow-hidden rounded-[24px] border border-line bg-surface"
            >
              <div className="flex items-center justify-between border-b border-line bg-panel px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-8 w-8 place-items-center rounded-xl bg-cobalt text-white">
                    <IconSpark size={16} />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-ink">AI Mentor</p>
                    <p className="font-mono text-[10px] text-emerald">Siap bantu sesi uji</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setFabOpen(false)}
                  aria-label="Tutup AI Mentor"
                  className="rounded-full bg-surface p-1.5 text-muted hover:text-ink"
                >
                  <IconClose size={15} />
                </button>
              </div>

              <div className="scroll-thin flex flex-1 flex-col gap-2.5 overflow-y-auto bg-bg p-4">
                {chatMessages.map((msg) => (
                  <div
                    key={`fab-${msg.id}`}
                    className={cn(
                      "max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed",
                      msg.role === "user"
                        ? "ml-auto rounded-br-[6px] bg-cobalt text-white"
                        : "mr-auto rounded-bl-[6px] border border-line bg-surface text-ink",
                    )}
                  >
                    {msg.content}
                  </div>
                ))}
                {aiTyping && (
                  <div className="mr-auto rounded-2xl rounded-bl-[6px] border border-line bg-surface px-4 py-2.5">
                    <TypingBars />
                  </div>
                )}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendTutorMessage(chatInput);
                }}
                className="flex items-center gap-2 border-t border-line bg-surface p-3"
              >
                <input
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Tulis pertanyaan singkat…"
                  className={inputCls}
                />
                <Button type="submit" variant="primary" disabled={!chatInput.trim() || aiTyping} className="shrink-0 px-3">
                  <IconSend size={15} />
                </Button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2, ease: EASE }}
          onClick={() => setFabOpen((v) => !v)}
          aria-label={fabOpen ? "Tutup AI Mentor" : "Buka AI Mentor"}
          className="ml-auto flex h-14 items-center gap-2 rounded-full border border-cobalt-dark bg-cobalt px-5 text-sm font-bold text-white"
        >
          {fabOpen ? <IconClose size={18} /> : <IconChat size={18} />}
          <span>AI Mentor</span>
        </motion.button>
      </div>
    </div>
  );
}

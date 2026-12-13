"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { IconBolt, IconBrain, IconClock, IconEye, IconFlame, IconPlay } from "@/components/icons";
import { Button, Card, Chip, SectionTitle } from "@/components/ui";
import type { SpeedQuestion } from "@/lib/types";
import { cn, EASE } from "@/lib/utils";

/* ---------- Mini-game 1: Memory Pulse Grid (4x4) ---------- */
function MemoryPulseGame() {
  const [phase, setPhase] = useState<"idle" | "showing" | "input" | "gameover">("idle");
  const [sequence, setSequence] = useState<number[]>([]);
  const [userIndex, setUserIndex] = useState(0);
  const [litCell, setLitCell] = useState<number | null>(null);
  const [wrongCell, setWrongCell] = useState<number | null>(null);
  const [level, setLevel] = useState(0);
  const [best, setBest] = useState(0);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem("learn-memory-best") ?? "0");
      if (!Number.isNaN(saved) && saved > 0) setBest(saved);
    } catch {}
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  const playSequence = useCallback((seq: number[]) => {
    clearTimers();
    setPhase("showing");
    setLitCell(null);
    setWrongCell(null);

    seq.forEach((cell, idx) => {
      const onTimer = setTimeout(() => setLitCell(cell), 320 + idx * 540);
      const offTimer = setTimeout(() => setLitCell(null), 320 + idx * 540 + 340);
      timersRef.current.push(onTimer, offTimer);
    });

    const doneTimer = setTimeout(() => {
      setLitCell(null);
      setUserIndex(0);
      setPhase("input");
    }, 320 + seq.length * 540 + 120);
    timersRef.current.push(doneTimer);
  }, []);

  const startGame = () => {
    const first = Math.floor(Math.random() * 16);
    const nextSeq = [first];
    setSequence(nextSeq);
    setLevel(1);
    playSequence(nextSeq);
  };

  const handleCellClick = (idx: number) => {
    if (phase !== "input") return;
    setLitCell(idx);
    const t = setTimeout(() => setLitCell(null), 180);
    timersRef.current.push(t);

    if (sequence[userIndex] === idx) {
      const nextUserIdx = userIndex + 1;
      if (nextUserIdx === sequence.length) {
        const clearedLevel = sequence.length;
        if (clearedLevel > best) {
          setBest(clearedLevel);
          try {
            localStorage.setItem("learn-memory-best", String(clearedLevel));
          } catch {}
        }
        const nextSeq = [...sequence, Math.floor(Math.random() * 16)];
        setSequence(nextSeq);
        setLevel(nextSeq.length);
        const delayNext = setTimeout(() => playSequence(nextSeq), 420);
        timersRef.current.push(delayNext);
      } else {
        setUserIndex(nextUserIdx);
      }
    } else {
      setWrongCell(idx);
      setPhase("gameover");
    }
  };

  const statusText =
    phase === "idle"
      ? "Tekan Mulai untuk melihat pola 4×4."
      : phase === "showing"
        ? `Perhatikan pola Level ${level}…`
        : phase === "input"
          ? `Giliranmu! (${userIndex}/${sequence.length})`
          : `Pola terputus di Level ${level}. Coba lagi!`;

  return (
    <Card className="flex flex-col justify-between gap-4">
      <div>
        <SectionTitle
          kicker="Latihan fokus visual"
          title="Memory Pulse Grid"
          right={
            <div className="flex items-center gap-2">
              <Chip className="bg-cobalt-soft text-cobalt font-mono">Lvl {level}</Chip>
              <Chip className="bg-amber-soft text-amber font-mono">Rekor {best}</Chip>
            </div>
          }
        />

        <div className="mb-4 flex items-center justify-between rounded-2xl bg-panel px-4 py-2.5 text-xs font-semibold text-ink">
          <span className="flex items-center gap-2">
            <IconBrain size={15} className="text-cobalt" />
            {statusText}
          </span>
          {phase === "input" && <span className="font-mono text-emerald">AKTIF</span>}
        </div>

        {/* 4x4 Solid Grid */}
        <div className="mx-auto grid max-w-[300px] grid-cols-4 gap-2.5">
          {Array.from({ length: 16 }, (_, idx) => {
            const isLit = litCell === idx;
            const isWrong = wrongCell === idx;
            return (
              <motion.button
                key={idx}
                type="button"
                whileTap={phase === "input" ? { scale: 0.92 } : undefined}
                transition={{ duration: 0.15, ease: EASE }}
                onClick={() => handleCellClick(idx)}
                disabled={phase !== "input"}
                aria-label={`Kotak ${idx + 1}`}
                className={cn(
                  "aspect-square rounded-2xl border-2 transition-colors duration-150",
                  isWrong
                    ? "border-coral bg-coral"
                    : isLit
                      ? "border-cobalt bg-cobalt"
                      : "border-line bg-panel hover:border-cobalt",
                )}
              />
            );
          })}
        </div>
      </div>

      <Button variant={phase === "gameover" ? "amber" : "primary"} onClick={startGame} className="w-full">
        <IconPlay size={15} />
        {phase === "idle" ? "Mulai Memory Pulse" : phase === "gameover" ? "Main Lagi" : "Ulang dari Level 1"}
      </Button>
    </Card>
  );
}

/* ---------- Mini-game 2: 60s Speed Quiz Arcade ---------- */
function SpeedQuizGame({ questions }: { questions: SpeedQuestion[] }) {
  const [status, setStatus] = useState<"idle" | "playing" | "done">("idle");
  const [timeLeft, setTimeLeft] = useState(60);
  const [qIdx, setQIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);

  useEffect(() => {
    if (status !== "playing") return;
    if (timeLeft <= 0) {
      setStatus("done");
      return;
    }
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [status, timeLeft]);

  const startQuiz = () => {
    setStatus("playing");
    setTimeLeft(60);
    setQIdx(0);
    setScore(0);
    setCombo(0);
    setBestCombo(0);
    setFeedback(null);
  };

  const current = questions[qIdx % questions.length];

  const answerOption = (optIdx: number) => {
    if (status !== "playing" || !current) return;
    if (optIdx === current.answer) {
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      setBestCombo((b) => Math.max(b, nextCombo));
      setScore((s) => s + 10 + Math.min(nextCombo * 2, 10));
      setFeedback("correct");
    } else {
      setCombo(0);
      setFeedback("wrong");
    }
    setTimeout(() => {
      setFeedback(null);
      setQIdx((i) => i + 1);
    }, 220);
  };

  return (
    <Card className="flex flex-col justify-between gap-4">
      <div>
        <SectionTitle
          kicker="Refleks materi"
          title="60s Speed Quiz Arcade"
          right={
            <div className="flex items-center gap-2">
              <Chip className="bg-panel text-ink font-mono">Skor {score}</Chip>
              <Chip className="gap-1 bg-amber text-[#1b1305] font-mono font-bold">
                <IconFlame size={12} />
                {combo}x
              </Chip>
            </div>
          }
        />

        {/* Bar Waktu 60 detik */}
        <div className="mb-4">
          <div className="mb-1.5 flex items-center justify-between font-mono text-xs">
            <span className="text-muted">Sisa waktu</span>
            <span className={cn("font-bold", timeLeft <= 10 ? "text-coral" : "text-ink")}>{timeLeft} detik</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-panel">
            <div
              style={{ width: `${(timeLeft / 60) * 100}%` }}
              className={cn(
                "h-full rounded-full transition-all duration-300",
                timeLeft <= 10 ? "bg-coral" : "bg-amber",
              )}
            />
          </div>
        </div>

        {status === "idle" && (
          <div className="rounded-2xl border border-line bg-bg p-6 text-center">
            <span className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-amber-soft text-amber">
              <IconBolt size={22} />
            </span>
            <p className="font-display text-base font-bold text-ink">Jawab cepat pertanyaan dari materimu</p>
            <p className="mt-1 text-xs text-muted">
              Jawaban benar beruntun menambah bonus kombo Sunburst Amber. Waktu 60 detik.
            </p>
          </div>
        )}

        {status === "playing" && current && (
          <div
            className={cn(
              "rounded-2xl border p-5 transition-colors duration-150",
              feedback === "correct"
                ? "border-emerald bg-emerald-soft"
                : feedback === "wrong"
                  ? "border-coral bg-coral-soft"
                  : "border-line bg-bg",
            )}
          >
            <Chip className="mb-2.5 bg-cobalt-soft text-cobalt">{current.materi}</Chip>
            <p className="font-display text-lg font-bold text-ink">{current.q}</p>
            <div className="mt-4 grid grid-cols-1 gap-2">
              {current.options.map((opt, idx) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => answerOption(idx)}
                  className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-2.5 text-left text-sm font-semibold text-ink transition-colors hover:border-cobalt hover:bg-cobalt hover:text-white"
                >
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-panel font-mono text-xs text-muted">
                    {idx + 1}
                  </span>
                  <span>{opt}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {status === "done" && (
          <div className="rounded-2xl border border-amber bg-amber-soft p-6 text-center">
            <p className="font-mono text-xs font-bold uppercase text-amber">Waktu Habis!</p>
            <p className="mt-1 font-display text-4xl font-extrabold text-ink">{score} poin</p>
            <p className="mt-1 text-xs text-muted">
              Kombo tertinggi: <strong className="text-amber">{bestCombo}x</strong> · Soal terjawab: {qIdx}
            </p>
          </div>
        )}
      </div>

      <Button variant="amber" onClick={startQuiz} className="w-full">
        <IconBolt size={15} />
        {status === "idle" ? "Mulai 60s Speed Quiz" : "Main Ulang 60 Detik"}
      </Button>
    </Card>
  );
}

/* ---------- Timer 20-20-20 Istirahat Mata ---------- */
function EyeRestTimer() {
  const [mode, setMode] = useState<"focus" | "rest">("focus");
  const [secondsLeft, setSecondsLeft] = useState(20 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    if (secondsLeft <= 0) {
      if (mode === "focus") {
        setMode("rest");
        setSecondsLeft(20);
      } else {
        setMode("focus");
        setSecondsLeft(20 * 60);
        setRunning(false);
      }
      return;
    }
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [running, secondsLeft, mode]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  return (
    <div
      className={cn(
        "rounded-[24px] border p-6 transition-colors",
        mode === "rest" ? "border-emerald bg-emerald-soft" : "border-line bg-surface",
      )}
    >
      <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
        <div className="md:col-span-7">
          <div className="flex items-center gap-2">
            <Chip className={mode === "rest" ? "bg-emerald text-white" : "bg-cobalt-soft text-cobalt"}>
              <IconEye size={13} className="mr-1" />
              Aturan 20-20-20
            </Chip>
            <Chip className="bg-panel text-muted font-mono">
              {mode === "rest" ? "Mode Istirahat Mata" : "Mode Fokus Layar"}
            </Chip>
          </div>
          <h2 className="mt-3 font-display text-2xl font-extrabold text-ink">
            {mode === "rest"
              ? "Alihkan pandangan 6 meter ke depan selama 20 detik."
              : "Istirahat Mata 20-20-20"}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-muted">
            Setiap 20 menit menatap layar, lihat objek berjarak 20 kaki (~6 meter) selama 20 detik agar mata tidak
            cepat lelah saat maraton belajar.
          </p>
        </div>

        <div className="flex flex-col items-start gap-3 md:col-span-5 md:items-end">
          <div className="flex items-center gap-3 rounded-2xl border border-line bg-bg px-5 py-3">
            <IconClock size={20} className={mode === "rest" ? "text-emerald" : "text-cobalt"} />
            <span className="font-mono text-3xl font-extrabold tracking-tight text-ink">
              {mins}:{secs}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button variant={running ? "soft" : "primary"} onClick={() => setRunning((r) => !r)}>
              {running ? "Jeda" : "Mulai"}
            </Button>
            <Button
              variant="emerald"
              onClick={() => {
                setMode("rest");
                setSecondsLeft(20);
                setRunning(true);
              }}
            >
              Tes 20 detik sekarang
            </Button>
            <Button
              variant="ghost"
              onClick={() => {
                setRunning(false);
                setMode("focus");
                setSecondsLeft(20 * 60);
              }}
            >
              Reset
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function RefreshView({ questions }: { questions: SpeedQuestion[] }) {
  return (
    <div className="space-y-6">
      <EyeRestTimer />
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <MemoryPulseGame />
        <SpeedQuizGame questions={questions} />
      </section>
    </div>
  );
}

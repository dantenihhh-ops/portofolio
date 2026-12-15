import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { evaluateSubmission } from "@/lib/ai";
import { syncSkillsToPortfolio } from "@/lib/sync";
import { serializeMateri } from "@/lib/data";
import type { ExamPackage } from "@/lib/types";

const EvaluateSchema = z.object({
  materiId: z.string().min(1),
  videoUrl: z.string().default(""),
  videoTitle: z.string().default("Video Tutorial"),
  platform: z.string().default("youtube"),
  difficulty: z.string().default("Menengah"),
  topicMix: z.array(z.object({ name: z.string(), percent: z.number(), tone: z.string().optional() })).default([]),
  questions: z.array(z.any()).default([]),
  answers: z
    .object({
      mcq: z.record(z.string(), z.number()).default({}),
      short: z.record(z.string(), z.string()).default({}),
    })
    .default({ mcq: {}, short: {} }),
  caseStudyText: z.string().default(""),
  caseStudyCode: z.string().default(""),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = EvaluateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message ?? "Payload evaluasi tidak valid" },
        { status: 400 },
      );
    }

    const d = parsed.data;
    let targetMateri =
      d.materiId !== "auto"
        ? await prisma.materi.findUnique({ where: { id: d.materiId } })
        : null;

    if (!targetMateri) {
      targetMateri = await prisma.materi.findFirst({ orderBy: [{ order: "asc" }, { createdAt: "asc" }] });
    }
    if (!targetMateri) {
      return NextResponse.json({ ok: false, error: "Belum ada materi yang tersedia." }, { status: 404 });
    }

    const evaluation = await evaluateSubmission({
      materiName: targetMateri.name,
      currentPercent: targetMateri.percent,
      videoTitle: d.videoTitle,
      difficulty: d.difficulty,
      questions: d.questions as ExamPackage["questions"],
      mcqAnswers: d.answers.mcq,
      shortAnswers: d.answers.short,
      caseStudyText: d.caseStudyText,
      caseStudyCode: d.caseStudyCode,
    });

    const newPercent = evaluation.after;
    const newLevel = newPercent >= 75 ? "Lanjut" : newPercent >= 40 ? "Menengah" : "Dasar";

    // Spaced repetition schedule (1 -> 3 -> 7 -> 14 -> 30)
    const INTERVALS = [1, 3, 7, 14, 30];
    let nextIntervalDays = 1;
    if (evaluation.score >= 75) {
      const current = targetMateri.reviewIntervalDays ?? 3;
      const nextStep = INTERVALS.find((d) => d > current);
      nextIntervalDays = nextStep ?? 30;
    } else {
      nextIntervalDays = 1;
    }
    const nextReviewAt = new Date(Date.now() + nextIntervalDays * 86400000);

    // Merge weak points (max 4 item terbaru)
    let existingWeak: string[] = [];
    try {
      existingWeak = JSON.parse(targetMateri.weakPointsJson) as string[];
    } catch {
      existingWeak = [];
    }
    const mergedWeak = Array.from(new Set([...evaluation.weak, ...existingWeak])).slice(0, 4);

    const [session, updatedMateri] = await prisma.$transaction([
      prisma.studySession.create({
        data: {
          materiId: targetMateri.id,
          videoUrl: d.videoUrl || "https://www.youtube.com/watch?v=rfscVS0vtbw",
          videoTitle: d.videoTitle,
          platform: d.platform,
          difficulty: d.difficulty,
          topicMixJson: JSON.stringify(d.topicMix),
          score: evaluation.score,
          delta: evaluation.delta,
          reason: evaluation.reason,
          feedbackJson: JSON.stringify(evaluation),
        },
      }),
      prisma.materi.update({
        where: { id: targetMateri.id },
        data: {
          percent: newPercent,
          sessions: { increment: 1 },
          lastDelta: evaluation.delta,
          level: newLevel,
          weakPointsJson: JSON.stringify(mergedWeak),
          reviewIntervalDays: nextIntervalDays,
          nextReviewAt,
        },
      }),
    ]);

    const sync = await syncSkillsToPortfolio();

    return NextResponse.json({
      ok: true,
      sessionId: session.id,
      evaluation,
      score: evaluation.score,
      delta: evaluation.delta,
      newPercent: evaluation.after,
      reason: evaluation.reason,
      mastered: evaluation.mastered,
      missing: evaluation.weak,
      easierWay: evaluation.easierWay,
      dryRunTrace: evaluation.dryRun,
      verdict: evaluation.verdict,
      materi: serializeMateri(updatedMateri),
      sync,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Gagal mengevaluasi jawaban" },
      { status: 500 },
    );
  }
}

import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { serializeMateri } from "@/lib/data";

const INTERVALS = [1, 3, 7, 14, 30];

const ReviewActionSchema = z.object({
  action: z.enum(["complete", "snooze"]),
  days: z.number().int().min(1).max(60).optional(),
});

export async function POST(req: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params;
    const body = await req.json();
    const parsed = ReviewActionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message ?? "Payload review tidak valid" },
        { status: 400 },
      );
    }

    const existing = await prisma.materi.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ ok: false, error: "Materi tidak ditemukan" }, { status: 404 });
    }

    const { action, days } = parsed.data;
    let nextIntervalDays = existing.reviewIntervalDays ?? 3;
    let nextReviewAt: Date;

    if (action === "complete") {
      const nextStep = INTERVALS.find((step) => step > nextIntervalDays);
      nextIntervalDays = nextStep ?? 30;
      nextReviewAt = new Date(Date.now() + nextIntervalDays * 86400000);
    } else {
      const snoozeDays = days ?? 3;
      nextReviewAt = new Date(Date.now() + snoozeDays * 86400000);
    }

    const updated = await prisma.materi.update({
      where: { id },
      data: {
        reviewIntervalDays: nextIntervalDays,
        nextReviewAt,
      },
    });

    return NextResponse.json({
      ok: true,
      materi: serializeMateri(updated),
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Gagal memperbarui jadwal ulang" },
      { status: 500 },
    );
  }
}

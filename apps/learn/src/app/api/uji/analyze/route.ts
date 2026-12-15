import { NextResponse } from "next/server";
import { z } from "zod";
import { getMateri } from "@/lib/data";
import { extractVideoMetadata } from "@/lib/video-adapter";
import { analyzeVideoAndBuildExam } from "@/lib/ai";

const AnalyzeSchema = z.object({
  url: z.string().default(""),
  materiId: z.string().default("auto"),
  manualNotes: z.string().default(""),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = AnalyzeSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: "Payload analisis tidak valid" }, { status: 400 });
    }

    const { url, materiId, manualNotes } = parsed.data;
    if (!url.trim() && !manualNotes.trim()) {
      return NextResponse.json(
        { ok: false, error: "Tempel URL video atau isi catatan Rencana B terlebih dahulu." },
        { status: 400 },
      );
    }

    const [meta, allMateri] = await Promise.all([extractVideoMetadata(url, manualNotes), getMateri()]);
    const result = await analyzeVideoAndBuildExam(meta, allMateri, materiId);

    return NextResponse.json({
      ok: true,
      meta,
      transcriptSource: meta.transcriptSource,
      transcriptChars: meta.transcriptChars,
      transcriptLang: meta.transcriptLang,
      exam: result.exam,
      recommendedMateriId: result.recommendedMateriId,
      difficulty: result.difficulty,
      platform: result.platform,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Gagal menganalisis video" },
      { status: 500 },
    );
  }
}

import { NextResponse } from "next/server";
import { z } from "zod";
import { replyTutorChat } from "@/lib/ai";

const TutorChatSchema = z.object({
  videoTitle: z.string().default("Video Tutorial"),
  materiName: z.string().optional(),
  message: z.string().trim().min(1, "Pesan tidak boleh kosong"),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "ai", "assistant"]),
        content: z.string(),
      }),
    )
    .default([]),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = TutorChatSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: "Pesan tidak valid" }, { status: 400 });
    }

    const reply = await replyTutorChat({
      videoTitle: parsed.data.videoTitle,
      materiName: parsed.data.materiName,
      message: parsed.data.message,
      history: parsed.data.history.map((h) => ({
        role: h.role === "user" ? "user" : "assistant",
        content: h.content,
      })),
    });

    return NextResponse.json({ ok: true, reply });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Gagal membalas pesan tutor" },
      { status: 500 },
    );
  }
}

import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { replyGeneralChat } from "@/lib/ai";

const GeneralChatSchema = z.object({
  threadId: z.string().optional(),
  message: z.string().trim().min(1, "Pesan tidak boleh kosong"),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = GeneralChatSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: "Pesan tidak valid" }, { status: 400 });
    }

    const { message } = parsed.data;
    let threadId = parsed.data.threadId;

    let thread = threadId
      ? await prisma.generalThread.findUnique({
          where: { id: threadId },
          include: { messages: { orderBy: { createdAt: "asc" } } },
        })
      : null;

    if (!thread) {
      thread = await prisma.generalThread.create({
        data: { title: message.slice(0, 38) },
        include: { messages: { orderBy: { createdAt: "asc" } } },
      });
      threadId = thread.id;
    }

    const userMsg = await prisma.generalMessage.create({
      data: {
        threadId: thread.id,
        role: "user",
        content: message,
      },
    });

    const history = thread.messages.map((m) => ({
      role: (m.role === "user" ? "user" : "assistant") as "user" | "assistant",
      content: m.content,
    }));

    const replyContent = await replyGeneralChat({ history, message });

    const assistantMsg = await prisma.generalMessage.create({
      data: {
        threadId: thread.id,
        role: "assistant",
        content: replyContent,
      },
    });

    const newTitle = thread.title === "Percakapan baru" ? message.slice(0, 38) : thread.title;
    await prisma.generalThread.update({
      where: { id: thread.id },
      data: { title: newTitle, updatedAt: new Date() },
    });

    return NextResponse.json({
      ok: true,
      threadId: thread.id,
      title: newTitle,
      userMessage: { id: userMsg.id, role: "user", content: userMsg.content },
      assistantMessage: { id: assistantMsg.id, role: "ai", content: assistantMsg.content },
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Gagal memproses pesan AI" },
      { status: 500 },
    );
  }
}

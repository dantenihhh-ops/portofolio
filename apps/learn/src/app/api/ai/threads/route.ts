import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getConversations } from "@/lib/data";

const CreateThreadSchema = z.object({
  title: z.string().trim().min(1).max(80).default("Percakapan baru"),
});

export async function GET() {
  const threads = await getConversations();
  return NextResponse.json({ ok: true, threads });
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const parsed = CreateThreadSchema.safeParse(body);
    const title = parsed.success ? parsed.data.title : "Percakapan baru";

    const created = await prisma.generalThread.create({
      data: {
        title,
        messages: {
          create: {
            role: "assistant",
            content: "Halo! Ini ruang AI umum (terpisah dari Ruang Uji). Mau bahas ide proyek, konsep, atau debugging?",
          },
        },
      },
      include: { messages: { orderBy: { createdAt: "asc" } } },
    });

    return NextResponse.json(
      {
        ok: true,
        thread: {
          id: created.id,
          title: created.title,
          updated: "Baru saja",
          messages: created.messages.map((m) => ({
            id: m.id,
            role: m.role === "user" ? "user" : "ai",
            content: m.content,
          })),
        },
      },
      { status: 201 },
    );
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Gagal membuat percakapan" },
      { status: 500 },
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ ok: false, error: "ID thread wajib disertakan" }, { status: 400 });
    }
    await prisma.generalThread.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Gagal menghapus percakapan" },
      { status: 500 },
    );
  }
}

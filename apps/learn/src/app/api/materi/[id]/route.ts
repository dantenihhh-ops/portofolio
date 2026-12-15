import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { serializeMateri } from "@/lib/data";
import { syncSkillsToPortfolio } from "@/lib/sync";

const MAX_LOGO_DATA_URL_LEN = 1_450_000;

const UpdateMateriSchema = z.object({
  name: z.string().trim().min(1).max(80).optional(),
  level: z.enum(["Dasar", "Menengah", "Lanjut"]).optional(),
  description: z.string().max(400).optional(),
  showInPortfolio: z.boolean().optional(),
  showOnPortfolio: z.boolean().optional(),
  logoUrl: z
    .string()
    .max(MAX_LOGO_DATA_URL_LEN, "Ukuran logo melebihi batas 1MB")
    .refine(
      (v) =>
        v.startsWith("data:image/png;base64,") ||
        v.startsWith("data:image/jpeg;base64,") ||
        v.startsWith("data:image/jpg;base64,") ||
        v.startsWith("data:image/svg+xml;base64,") ||
        v.startsWith("data:image/webp;base64,") ||
        /^https?:\/\//i.test(v),
      "Format logo harus PNG, SVG, JPG, atau WebP",
    )
    .nullable()
    .optional(),
  order: z.number().int().optional(),
  weakPoints: z.array(z.string()).optional(),
});

export async function PATCH(req: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params;
    const body = await req.json();
    const parsed = UpdateMateriSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message ?? "Data pembaruan tidak valid" },
        { status: 400 },
      );
    }

    const d = parsed.data;
    const show = d.showOnPortfolio ?? d.showInPortfolio;

    const updated = await prisma.materi.update({
      where: { id },
      data: {
        ...(d.name !== undefined ? { name: d.name } : {}),
        ...(d.level !== undefined ? { level: d.level } : {}),
        ...(d.description !== undefined ? { description: d.description } : {}),
        ...(show !== undefined ? { showOnPortfolio: show } : {}),
        ...(d.logoUrl !== undefined ? { logoUrl: d.logoUrl } : {}),
        ...(d.order !== undefined ? { order: d.order } : {}),
        ...(d.weakPoints !== undefined ? { weakPointsJson: JSON.stringify(d.weakPoints) } : {}),
      },
    });

    const sync = await syncSkillsToPortfolio();
    return NextResponse.json({ ok: true, materi: serializeMateri(updated), sync });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Gagal memperbarui materi" },
      { status: 500 },
    );
  }
}

export async function DELETE(_req: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params;
    await prisma.materi.delete({ where: { id } });
    const sync = await syncSkillsToPortfolio();
    return NextResponse.json({ ok: true, sync });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Gagal menghapus materi" },
      { status: 500 },
    );
  }
}

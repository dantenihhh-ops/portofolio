import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getMateri, serializeMateri } from "@/lib/data";
import { syncSkillsToPortfolio } from "@/lib/sync";

const MAX_LOGO_DATA_URL_LEN = 1_450_000; // ~1MB file -> ~1.33MB base64 data URL

const logoSchema = z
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
  .optional();

const CreateMateriSchema = z.object({
  name: z.string().trim().min(1, "Nama materi wajib diisi").max(80),
  level: z.enum(["Dasar", "Menengah", "Lanjut"]).default("Dasar"),
  description: z.string().max(400).default(""),
  showInPortfolio: z.boolean().optional(),
  showOnPortfolio: z.boolean().optional(),
  logoUrl: logoSchema,
});

function toSlug(name: string): string {
  const base = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return base || `materi-${Date.now().toString(36)}`;
}

export async function GET() {
  const list = await getMateri();
  return NextResponse.json({ ok: true, materi: list });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = CreateMateriSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message ?? "Data materi tidak valid" },
        { status: 400 },
      );
    }

    const data = parsed.data;
    const baseSlug = toSlug(data.name);
    const existing = await prisma.materi.findUnique({ where: { slug: baseSlug } });
    const slug = existing ? `${baseSlug}-${Date.now().toString(36).slice(-4)}` : baseSlug;
    const count = await prisma.materi.count();

    const created = await prisma.materi.create({
      data: {
        name: data.name,
        slug,
        description: data.description,
        level: data.level,
        showOnPortfolio: data.showOnPortfolio ?? data.showInPortfolio ?? true,
        logoUrl: data.logoUrl ?? null,
        order: count + 1,
      },
    });

    const sync = await syncSkillsToPortfolio();
    return NextResponse.json({ ok: true, materi: serializeMateri(created, count), sync }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Gagal membuat materi" },
      { status: 500 },
    );
  }
}

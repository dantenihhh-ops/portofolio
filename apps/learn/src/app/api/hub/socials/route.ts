import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getRecentSyncLogs, syncProfileToPortfolio } from "@/lib/sync";

const CreateSocialSchema = z.object({
  platform: z.string().trim().min(1, "Platform wajib diisi"),
  label: z.string().trim().optional(),
  url: z.string().trim().url("URL harus valid (diawali https://)"),
});

const UpdateSocialSchema = z.object({
  id: z.string().min(1),
  platform: z.string().trim().min(1).optional(),
  label: z.string().trim().optional(),
  url: z.string().trim().url("URL harus valid").optional(),
  order: z.number().int().optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = CreateSocialSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message ?? "Data sosial media tidak valid" },
        { status: 400 },
      );
    }

    const count = await prisma.socialAccount.count();
    const created = await prisma.socialAccount.create({
      data: {
        platform: parsed.data.platform,
        label: parsed.data.label?.trim() || parsed.data.platform,
        url: parsed.data.url,
        order: count + 1,
      },
    });

    const sync = await syncProfileToPortfolio();
    const logs = await getRecentSyncLogs(15);
    return NextResponse.json({ ok: true, social: created, sync, logs }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Gagal menambah akun sosial media" },
      { status: 500 },
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const parsed = UpdateSocialSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message ?? "Data pembaruan tidak valid" },
        { status: 400 },
      );
    }

    const d = parsed.data;
    const updated = await prisma.socialAccount.update({
      where: { id: d.id },
      data: {
        ...(d.platform !== undefined ? { platform: d.platform } : {}),
        ...(d.label !== undefined ? { label: d.label || d.platform } : {}),
        ...(d.url !== undefined ? { url: d.url } : {}),
        ...(d.order !== undefined ? { order: d.order } : {}),
      },
    });

    const sync = await syncProfileToPortfolio();
    const logs = await getRecentSyncLogs(15);
    return NextResponse.json({ ok: true, social: updated, sync, logs });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Gagal memperbarui akun sosial media" },
      { status: 500 },
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ ok: false, error: "ID wajib disertakan" }, { status: 400 });
    }

    await prisma.socialAccount.delete({ where: { id } });
    const sync = await syncProfileToPortfolio();
    const logs = await getRecentSyncLogs(15);
    return NextResponse.json({ ok: true, sync, logs });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Gagal menghapus akun sosial media" },
      { status: 500 },
    );
  }
}

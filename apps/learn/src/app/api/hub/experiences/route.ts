import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getRecentSyncLogs, syncProfileToPortfolio } from "@/lib/sync";

const ExpTypeEnum = z.enum(["Magang", "Kerja", "Paruh Waktu", "Freelance", "Organisasi"]);

const CreateExperienceSchema = z.object({
  role: z.string().trim().min(1, "Peran / jabatan wajib diisi"),
  company: z.string().trim().min(1, "Perusahaan / organisasi wajib diisi"),
  type: ExpTypeEnum.default("Magang"),
  start: z.string().trim().min(1).default("2026"),
  end: z.string().trim().nullable().optional(),
  description: z.string().default(""),
});

const UpdateExperienceSchema = z.object({
  id: z.string().min(1),
  role: z.string().trim().min(1).optional(),
  company: z.string().trim().min(1).optional(),
  type: ExpTypeEnum.optional(),
  start: z.string().trim().min(1).optional(),
  end: z.string().trim().nullable().optional(),
  description: z.string().optional(),
  order: z.number().int().optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = CreateExperienceSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message ?? "Data pengalaman tidak valid" },
        { status: 400 },
      );
    }

    const d = parsed.data;
    const count = await prisma.experienceItem.count();
    const created = await prisma.experienceItem.create({
      data: {
        role: d.role,
        company: d.company,
        type: d.type,
        start: d.start,
        end: d.end ? d.end : null,
        description: d.description,
        order: count + 1,
      },
    });

    const sync = await syncProfileToPortfolio();
    const logs = await getRecentSyncLogs(15);
    return NextResponse.json({ ok: true, experience: created, sync, logs }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Gagal menambah pengalaman" },
      { status: 500 },
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const parsed = UpdateExperienceSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message ?? "Data pembaruan tidak valid" },
        { status: 400 },
      );
    }

    const d = parsed.data;
    const updated = await prisma.experienceItem.update({
      where: { id: d.id },
      data: {
        ...(d.role !== undefined ? { role: d.role } : {}),
        ...(d.company !== undefined ? { company: d.company } : {}),
        ...(d.type !== undefined ? { type: d.type } : {}),
        ...(d.start !== undefined ? { start: d.start } : {}),
        ...(d.end !== undefined ? { end: d.end ? d.end : null } : {}),
        ...(d.description !== undefined ? { description: d.description } : {}),
        ...(d.order !== undefined ? { order: d.order } : {}),
      },
    });

    const sync = await syncProfileToPortfolio();
    const logs = await getRecentSyncLogs(15);
    return NextResponse.json({ ok: true, experience: updated, sync, logs });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Gagal memperbarui pengalaman" },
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

    await prisma.experienceItem.delete({ where: { id } });
    const sync = await syncProfileToPortfolio();
    const logs = await getRecentSyncLogs(15);
    return NextResponse.json({ ok: true, sync, logs });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Gagal menghapus pengalaman" },
      { status: 500 },
    );
  }
}

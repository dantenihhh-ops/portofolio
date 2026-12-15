import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getRecentSyncLogs, syncProfileToPortfolio, syncSkillsToPortfolio } from "@/lib/sync";

const UpdateProfileSchema = z.object({
  name: z.string().trim().min(1, "Nama lengkap wajib diisi"),
  githubUsername: z.string().trim().default(""),
  major: z.string().trim().default(""),
  campus: z.string().trim().default(""),
  bio: z.string().default(""),
  status: z.string().default(""),
  birthDate: z.string().default(""),
  phone: z.string().default(""),
  address: z.string().default(""),
  personalEmail: z.string().trim().default(""),
  cvAccessCode: z.string().optional(),
  accessCode: z.string().optional(),
});

export async function PUT(req: Request) {
  try {
    const body = await req.json();
    const parsed = UpdateProfileSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message ?? "Data profil tidak valid" },
        { status: 400 },
      );
    }

    const d = parsed.data;
    const rawCode = (d.cvAccessCode ?? d.accessCode ?? "").trim();
    const cvAccessCodeHash = rawCode ? await bcrypt.hash(rawCode, 10) : undefined;

    const updated = await prisma.ownerProfile.update({
      where: { id: 1 },
      data: {
        name: d.name,
        githubUsername: d.githubUsername,
        major: d.major,
        campus: d.campus,
        bio: d.bio,
        status: d.status,
        birthDate: d.birthDate,
        phone: d.phone,
        address: d.address,
        personalEmail: d.personalEmail,
        ...(cvAccessCodeHash ? { cvAccessCodeHash } : {}),
      },
    });

    const [profileSync, skillsSync] = await Promise.all([syncProfileToPortfolio(), syncSkillsToPortfolio()]);
    const logs = await getRecentSyncLogs(15);

    return NextResponse.json({
      ok: true,
      profile: {
        name: updated.name,
        githubUsername: updated.githubUsername,
        major: updated.major,
        campus: updated.campus,
        bio: updated.bio,
        status: updated.status,
        photoUrl: null,
        lastUpdatedAt: (updated.lastSyncedAt ?? updated.updatedAt).toISOString(),
      },
      privateCv: {
        birthDate: updated.birthDate,
        phone: updated.phone,
        address: updated.address,
        personalEmail: updated.personalEmail,
        hasCvAccessCode: Boolean(updated.cvAccessCodeHash),
      },
      sync: { profile: profileSync, skills: skillsSync },
      logs,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Gagal menyimpan profil" },
      { status: 500 },
    );
  }
}

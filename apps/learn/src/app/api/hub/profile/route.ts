import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getRecentSyncLogs, syncProfileToPortfolio, syncSkillsToPortfolio } from "@/lib/sync";

const MAX_PHOTO_LEN = 1_500_000;

const photoFieldSchema = z
  .string()
  .max(MAX_PHOTO_LEN, "Ukuran foto melebihi batas")
  .refine(
    (v) =>
      v.startsWith("data:image/jpeg;base64,") ||
      v.startsWith("data:image/jpg;base64,") ||
      v.startsWith("data:image/png;base64,") ||
      v.startsWith("data:image/webp;base64,") ||
      /^https?:\/\//i.test(v) ||
      v.startsWith("/"),
    "Format foto harus JPG, PNG, atau WebP",
  )
  .nullable()
  .optional();

const UpdateProfileSchema = z.object({
  name: z.string().trim().min(1, "Nama lengkap wajib diisi"),
  githubUsername: z.string().trim().default(""),
  major: z.string().trim().default(""),
  campus: z.string().trim().default(""),
  bio: z.string().default(""),
  status: z.string().default(""),
  photoUrl: photoFieldSchema,
  lightAlterPhotoUrl: photoFieldSchema,
  darkAlterPhotoUrl: photoFieldSchema,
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
        ...(d.photoUrl !== undefined ? { photoUrl: d.photoUrl } : {}),
        ...(d.lightAlterPhotoUrl !== undefined ? { lightAlterPhotoUrl: d.lightAlterPhotoUrl } : {}),
        ...(d.darkAlterPhotoUrl !== undefined ? { darkAlterPhotoUrl: d.darkAlterPhotoUrl } : {}),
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
        photoUrl: updated.photoUrl ?? null,
        lightAlterPhotoUrl: updated.lightAlterPhotoUrl ?? null,
        darkAlterPhotoUrl: updated.darkAlterPhotoUrl ?? null,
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

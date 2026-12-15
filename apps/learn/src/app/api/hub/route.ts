import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getExperiences, getSocials } from "@/lib/data";
import { getRecentSyncLogs } from "@/lib/sync";

export async function GET() {
  try {
    const [owner, socials, experiences, logs] = await Promise.all([
      prisma.ownerProfile.findUnique({ where: { id: 1 } }),
      getSocials(),
      getExperiences(),
      getRecentSyncLogs(15),
    ]);

    const profile = owner
      ? {
          name: owner.name,
          githubUsername: owner.githubUsername,
          major: owner.major,
          campus: owner.campus,
          bio: owner.bio,
          status: owner.status,
          photoUrl: owner.photoUrl ?? null,
          lightAlterPhotoUrl: owner.lightAlterPhotoUrl ?? null,
          darkAlterPhotoUrl: owner.darkAlterPhotoUrl ?? null,
          lastUpdatedAt: (owner.lastSyncedAt ?? owner.updatedAt).toISOString(),
        }
      : null;

    const privateCv = owner
      ? {
          birthDate: owner.birthDate,
          phone: owner.phone,
          address: owner.address,
          personalEmail: owner.personalEmail,
          hasCvAccessCode: Boolean(owner.cvAccessCodeHash),
        }
      : null;

    return NextResponse.json({
      ok: true,
      profile,
      privateCv,
      hasCvAccessCode: Boolean(owner?.cvAccessCodeHash),
      socials,
      experiences,
      logs,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Gagal memuat data Hub" },
      { status: 500 },
    );
  }
}

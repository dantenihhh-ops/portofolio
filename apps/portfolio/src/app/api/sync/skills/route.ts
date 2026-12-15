import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { SkillSyncPayload, mockProfile } from "@eco/shared";
import { prisma } from "@/lib/prisma";
import { verifySyncSecret } from "@/lib/sync-auth";

export async function POST(request: Request) {
  if (!verifySyncSecret(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = SkillSyncPayload.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid SkillSyncPayload", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const now = new Date();
  const skills = parsed.data.skills;

  await prisma.$transaction(async (tx) => {
    await tx.skill.deleteMany();

    for (const skill of skills) {
      await tx.skill.create({
        data: {
          id: skill.id,
          name: skill.name,
          slug: skill.slug,
          logoUrl: skill.logoUrl,
          percent: skill.percent,
          sessions: skill.sessions,
          lastDelta: skill.lastDelta,
          level: skill.level,
          updatedAt: new Date(skill.updatedAt),
          order: skill.order,
        },
      });
    }

    await tx.profile.upsert({
      where: { id: 1 },
      update: { lastUpdatedAt: now },
      create: {
        id: 1,
        name: mockProfile.name,
        githubUsername: process.env.GITHUB_USERNAME?.trim() || "dantenihhh-ops",
        major: mockProfile.major,
        campus: mockProfile.campus,
        bio: mockProfile.bio,
        status: mockProfile.status,
        photoUrl: mockProfile.photoUrl,
        lastUpdatedAt: now,
      },
    });
  });

  revalidatePath("/");

  return NextResponse.json({
    ok: true,
    count: skills.length,
    lastUpdatedAt: now.toISOString(),
  });
}

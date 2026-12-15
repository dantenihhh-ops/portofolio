import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { ProfileSyncPayload } from "@eco/shared";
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

  const parsed = ProfileSyncPayload.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid ProfileSyncPayload", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { profile, socials, experiences, privateCv } = parsed.data;
  const now = new Date();

  await prisma.$transaction(async (tx) => {
    await tx.profile.upsert({
      where: { id: 1 },
      update: {
        name: profile.name,
        githubUsername: profile.githubUsername,
        major: profile.major,
        campus: profile.campus,
        bio: profile.bio,
        status: profile.status,
        photoUrl: profile.photoUrl,
        lightAlterPhotoUrl: profile.lightAlterPhotoUrl ?? null,
        darkAlterPhotoUrl: profile.darkAlterPhotoUrl ?? null,
        lastUpdatedAt: now,
      },
      create: {
        id: 1,
        name: profile.name,
        githubUsername: profile.githubUsername,
        major: profile.major,
        campus: profile.campus,
        bio: profile.bio,
        status: profile.status,
        photoUrl: profile.photoUrl,
        lightAlterPhotoUrl: profile.lightAlterPhotoUrl ?? null,
        darkAlterPhotoUrl: profile.darkAlterPhotoUrl ?? null,
        lastUpdatedAt: now,
      },
    });

    await tx.socialLink.deleteMany();
    for (const social of socials) {
      await tx.socialLink.create({
        data: {
          id: social.id,
          platform: social.platform,
          label: social.label,
          url: social.url,
          order: social.order,
        },
      });
    }

    await tx.experience.deleteMany();
    for (let i = 0; i < experiences.length; i++) {
      const exp = experiences[i];
      await tx.experience.create({
        data: {
          id: exp.id,
          role: exp.role,
          company: exp.company,
          type: exp.type,
          start: exp.start,
          end: exp.end,
          description: exp.description,
          order: i,
        },
      });
    }

    if (privateCv) {
      await tx.privateCv.upsert({
        where: { id: 1 },
        update: {
          birthDate: privateCv.birthDate,
          phone: privateCv.phone,
          address: privateCv.address,
          personalEmail: privateCv.personalEmail,
          cvAccessCodeHash: privateCv.cvAccessCodeHash,
        },
        create: {
          id: 1,
          birthDate: privateCv.birthDate,
          phone: privateCv.phone,
          address: privateCv.address,
          personalEmail: privateCv.personalEmail,
          cvAccessCodeHash: privateCv.cvAccessCodeHash,
        },
      });
    }
  });

  revalidatePath("/");

  return NextResponse.json({
    ok: true,
    lastUpdatedAt: now.toISOString(),
  });
}

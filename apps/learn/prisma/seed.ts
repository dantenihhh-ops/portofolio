import bcrypt from "bcryptjs";
import { PrismaClient } from "../src/generated/prisma";
import { mockExperiences, mockProfile, mockSocials } from "@eco/shared";
import {
  mockConversations,
  mockMateri,
  mockNews,
  mockPlaylists,
  mockPrivateCv,
  mockSessions,
  mockShorts,
  mockSyncLog,
} from "../src/lib/mock";

const prisma = new PrismaClient();

async function main() {
  const ownerPassword = process.env.OWNER_PASSWORD || "learn123";
  const passwordHash = await bcrypt.hash(ownerPassword, 10);
  const defaultCvCodeHash = await bcrypt.hash("123456", 10);

  // 1. OwnerProfile (id = 1, idempotent)
  const existingOwner = await prisma.ownerProfile.findUnique({ where: { id: 1 } });
  if (!existingOwner) {
    await prisma.ownerProfile.create({
      data: {
        id: 1,
        passwordHash,
        name: mockProfile.name,
        githubUsername: mockProfile.githubUsername,
        major: mockProfile.major,
        campus: mockProfile.campus,
        bio: mockProfile.bio,
        status: mockProfile.status,
        birthDate: mockPrivateCv.birthDate,
        phone: mockPrivateCv.phone,
        address: mockPrivateCv.address,
        personalEmail: mockPrivateCv.personalEmail,
        cvAccessCodeHash: defaultCvCodeHash,
        lastSyncedAt: new Date(mockProfile.lastUpdatedAt),
      },
    });
  }

  // 2. Materi (idempotent by slug)
  const slugToId = new Map<string, string>();
  const oldIdToRealId = new Map<string, string>();

  for (const m of mockMateri) {
    const row = await prisma.materi.upsert({
      where: { slug: m.slug },
      update: {},
      create: {
        name: m.name,
        slug: m.slug,
        description: m.description,
        logoUrl: m.logoUrl,
        percent: m.percent,
        sessions: m.sessions,
        lastDelta: m.lastDelta,
        level: m.level,
        showOnPortfolio: m.showInPortfolio,
        weakPointsJson: JSON.stringify(m.weakPoints),
        order: m.order,
      },
    });
    slugToId.set(m.slug, row.id);
    oldIdToRealId.set(m.id, row.id);
  }

  // 3. StudySession (seed only if empty)
  const sessionCount = await prisma.studySession.count();
  if (sessionCount === 0) {
    for (const s of mockSessions) {
      const realMateriId = oldIdToRealId.get(s.materiId) ?? Array.from(slugToId.values())[0];
      if (!realMateriId) continue;
      await prisma.studySession.create({
        data: {
          materiId: realMateriId,
          videoUrl: "https://www.youtube.com/watch?v=rfscVS0vtbw",
          videoTitle: s.videoTitle,
          platform: s.platform.toLowerCase(),
          difficulty: "Menengah",
          topicMixJson: JSON.stringify([{ name: s.materiName, percent: 100, tone: "cobalt" }]),
          score: s.score,
          delta: s.delta,
          reason: `Sesi awal tercatat dengan skor ${s.score} (${s.delta >= 0 ? "+" : ""}${s.delta}%).`,
          feedbackJson: JSON.stringify({
            verdict: s.score >= 65 ? "paham" : "belum",
          }),
          createdAt: new Date(s.date),
        },
      });
    }
  }

  // 4. SocialAccount (seed only if empty)
  const socialCount = await prisma.socialAccount.count();
  if (socialCount === 0) {
    for (const soc of mockSocials) {
      await prisma.socialAccount.create({
        data: {
          platform: soc.platform,
          label: soc.label,
          url: soc.url,
          order: soc.order,
        },
      });
    }
  }

  // 5. ExperienceItem (seed only if empty)
  const expCount = await prisma.experienceItem.count();
  if (expCount === 0) {
    for (let i = 0; i < mockExperiences.length; i++) {
      const ex = mockExperiences[i];
      await prisma.experienceItem.create({
        data: {
          role: ex.role,
          company: ex.company,
          type: ex.type,
          start: ex.start,
          end: ex.end,
          description: ex.description,
          order: i + 1,
        },
      });
    }
  }

  // 6. DiscoveryItem (seed only if empty: 16 shorts + playlists + news)
  const discCount = await prisma.discoveryItem.count();
  if (discCount === 0) {
    const sampleYtIds = ["rfscVS0vtbw", "kqtD5dpn9C8", "wBp0Rb-ZJak", "W6NZfCO5SIk", "HXV3zeQKqGY", "RGOj5yH7evk"];
    for (let i = 0; i < mockShorts.length; i++) {
      const sv = mockShorts[i];
      await prisma.discoveryItem.create({
        data: {
          kind: "short",
          title: sv.title,
          url: `https://www.youtube.com/watch?v=${sampleYtIds[i % sampleYtIds.length]}`,
          platform: sv.platform,
          materiTag: sv.materi,
          metaJson: JSON.stringify({ duration: sv.duration, tone: sv.tone }),
          scheduledLabel: "06:00",
        },
      });
    }

    for (const pl of mockPlaylists) {
      await prisma.discoveryItem.create({
        data: {
          kind: "playlist",
          title: pl.title,
          url: pl.url,
          platform: "YouTube",
          materiTag: pl.materi,
          metaJson: JSON.stringify({
            channel: pl.channel,
            videos: pl.videos,
            level: pl.level,
            matchPercent: pl.matchPercent,
          }),
          scheduledLabel: pl.foundAt,
        },
      });
    }

    for (const n of mockNews) {
      await prisma.discoveryItem.create({
        data: {
          kind: "news",
          title: n.title,
          url: "https://news.ycombinator.com",
          platform: n.source,
          materiTag: n.materi ?? (n.tag === "ai" ? "AI" : "Teknologi"),
          metaJson: JSON.stringify({
            summary: n.summary,
            source: n.source,
            tag: n.tag,
            materi: n.materi,
          }),
          scheduledLabel: n.time,
        },
      });
    }
  }

  // 7. GeneralThread + GeneralMessage (seed only if empty)
  const threadCount = await prisma.generalThread.count();
  if (threadCount === 0) {
    const starter = mockConversations[0];
    if (starter) {
      await prisma.generalThread.create({
        data: {
          title: starter.title,
          messages: {
            create: starter.messages.map((msg) => ({
              role: msg.role === "ai" ? "assistant" : "user",
              content: msg.content,
            })),
          },
        },
      });
    }
  }

  // 8. SyncLog (seed only if empty)
  const logCount = await prisma.syncLog.count();
  if (logCount === 0) {
    for (const line of mockSyncLog) {
      await prisma.syncLog.create({
        data: {
          endpoint: line.path,
          statusCode: line.status,
          summary: line.note,
        },
      });
    }
  }

  console.log("Seed Website Learn selesai (idempotent).");
}

main()
  .catch((err) => {
    console.error("Gagal seed Website Learn:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

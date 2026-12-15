import {
  mockExperiences,
  mockProfile,
  mockProjects,
  mockSkills,
  mockSocials,
  type Experience,
  type GithubProject,
  type PublicProfile,
  type SkillSyncItem,
  type SocialLink,
} from "@eco/shared";
import { prisma } from "@/lib/prisma";

/**
 * Konfigurasi aset foto utama & alter-ego.
 * Cukup ganti path di sini jika foto asli (misal /assets/photo.png) sudah tersedia.
 */
export const PHOTO_CONFIG = {
  defaultPhoto: "/assets/photo.jpg",
  lightAlterEgo: "/assets/rorschach.jpg",
  darkAlterEgo: "/assets/redhood.jpg",
} as const;

const VALID_LEVELS = new Set<SkillSyncItem["level"]>([
  "Dasar",
  "Menengah",
  "Lanjut",
]);

const VALID_EXP_TYPES = new Set<Experience["type"]>([
  "Magang",
  "Kerja",
  "Paruh Waktu",
  "Freelance",
  "Organisasi",
]);

function normalizeSkillLevel(level: string): SkillSyncItem["level"] {
  if (VALID_LEVELS.has(level as SkillSyncItem["level"])) {
    return level as SkillSyncItem["level"];
  }
  return "Dasar";
}

function normalizeExperienceType(type: string): Experience["type"] {
  if (VALID_EXP_TYPES.has(type as Experience["type"])) {
    return type as Experience["type"];
  }
  return "Kerja";
}

function parseStackJson(stackJson: string): string[] {
  try {
    const parsed = JSON.parse(stackJson);
    if (Array.isArray(parsed)) {
      return parsed.filter((item): item is string => typeof item === "string");
    }
  } catch {
    // Fallback to empty array on malformed JSON
  }
  return [];
}

/**
 * Lapisan akses data portofolio publik dari SQLite via Prisma.
 * PrivateCv TIDAK PERNAH diambil di fungsi publik mana pun.
 */
export async function getProfile(): Promise<PublicProfile> {
  try {
    const row = await prisma.profile.findUnique({ where: { id: 1 } });
    if (!row) {
      return {
        ...mockProfile,
        githubUsername: process.env.GITHUB_USERNAME || "dantenihhh-ops",
      };
    }
    return {
      name: row.name,
      githubUsername: row.githubUsername,
      major: row.major,
      campus: row.campus,
      bio: row.bio,
      status: row.status,
      photoUrl: row.photoUrl,
      lightAlterPhotoUrl: row.lightAlterPhotoUrl,
      darkAlterPhotoUrl: row.darkAlterPhotoUrl,
      lastUpdatedAt: row.lastUpdatedAt.toISOString(),
    };
  } catch {
    return {
      ...mockProfile,
      githubUsername: process.env.GITHUB_USERNAME || "dantenihhh-ops",
    };
  }
}

export async function getSkills(): Promise<SkillSyncItem[]> {
  try {
    const rows = await prisma.skill.findMany({
      orderBy: [{ order: "asc" }, { name: "asc" }],
    });
    if (rows.length === 0) {
      return [...mockSkills].sort((a, b) => a.order - b.order);
    }
    return rows.map((row) => ({
      id: row.id,
      name: row.name,
      slug: row.slug,
      logoUrl: row.logoUrl,
      percent: row.percent,
      sessions: row.sessions,
      lastDelta: row.lastDelta,
      level: normalizeSkillLevel(row.level),
      updatedAt: row.updatedAt.toISOString(),
      order: row.order,
    }));
  } catch {
    return [...mockSkills].sort((a, b) => a.order - b.order);
  }
}

export async function getSocials(): Promise<SocialLink[]> {
  try {
    const rows = await prisma.socialLink.findMany({
      orderBy: [{ order: "asc" }, { label: "asc" }],
    });
    if (rows.length === 0) {
      return [...mockSocials].sort((a, b) => a.order - b.order);
    }
    return rows.map((row) => ({
      id: row.id,
      platform: row.platform,
      label: row.label,
      url: row.url,
      order: row.order,
    }));
  } catch {
    return [...mockSocials].sort((a, b) => a.order - b.order);
  }
}

export async function getExperiences(): Promise<Experience[]> {
  try {
    const rows = await prisma.experience.findMany({
      orderBy: [{ order: "asc" }, { start: "desc" }],
    });
    if (rows.length === 0) {
      return mockExperiences;
    }
    return rows.map((row) => ({
      id: row.id,
      role: row.role,
      company: row.company,
      type: normalizeExperienceType(row.type),
      start: row.start,
      end: row.end,
      description: row.description,
    }));
  } catch {
    return mockExperiences;
  }
}

export async function getProjects(): Promise<GithubProject[]> {
  try {
    const rows = await prisma.githubProject.findMany({
      orderBy: [{ order: "asc" }, { stars: "desc" }],
    });
    if (rows.length === 0) {
      return mockProjects;
    }
    return rows.map((row) => ({
      id: row.id,
      name: row.name,
      summary: row.summary,
      problem: row.problem,
      stack: parseStackJson(row.stackJson),
      repoUrl: row.repoUrl,
      demoUrl: row.demoUrl,
      stars: row.stars,
      updatedAt: row.updatedAt,
    }));
  } catch {
    return mockProjects;
  }
}

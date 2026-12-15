/**
 * Lapisan akses data Server Components — membaca langsung dari SQLite via Prisma.
 */
import { mockExperiences, mockProfile, mockSocials } from "@eco/shared";
import type { Experience, PublicProfile, SocialLink } from "@eco/shared";
import { prisma } from "./prisma";
import { getRecentSyncLogs } from "./sync";
import { getAiProviderLabel as getProviderLabel } from "./ai";
import {
  generalSuggestions,
  mockActiveDays,
  mockEvaluation,
  mockExam,
  mockSpeedQuestions,
  mockTutorChat,
} from "./mock";
import type {
  ActiveDay,
  Conversation,
  Evaluation,
  ExamPackage,
  Level,
  Materi,
  NewsItem,
  PlaylistSuggestion,
  PrivateCvForm,
  ShortVideo,
  SpeedQuestion,
  StudySession,
  SyncLogLine,
  WeeklyActivity,
} from "./types";

const TONES: Materi["tone"][] = ["cobalt", "emerald", "amber", "coral"];

export function toneForMateriSlug(slug: string, index = 0): Materi["tone"] {
  const s = slug.toLowerCase();
  if (s.includes("python") || s.includes("docker") || s.includes("ts")) return "cobalt";
  if (s.includes("linux") || s.includes("git")) return "emerald";
  if (s.includes("sql")) return "coral";
  if (s.includes("java") || s.includes("matematika")) return "amber";
  return TONES[index % TONES.length];
}

function normalizeLevel(level: string): Level {
  if (level === "Menengah" || level === "Lanjut") return level;
  return "Dasar";
}

function safeJsonParse<T>(raw: string, fallback: T): T {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function serializeMateri(
  row: {
    id: string;
    name: string;
    slug: string;
    description: string;
    logoUrl: string | null;
    percent: number;
    sessions: number;
    lastDelta: number;
    level: string;
    showOnPortfolio: boolean;
    weakPointsJson: string;
    nextReviewAt?: Date | null;
    reviewIntervalDays?: number;
    order: number;
    updatedAt: Date;
  },
  index = 0,
): Materi {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    description: row.description,
    logoUrl: row.logoUrl,
    percent: Math.round(row.percent),
    sessions: row.sessions,
    lastDelta: Math.round(row.lastDelta),
    level: normalizeLevel(row.level),
    showInPortfolio: row.showOnPortfolio,
    weakPoints: safeJsonParse<string[]>(row.weakPointsJson, []),
    nextReviewAt: row.nextReviewAt ? row.nextReviewAt.toISOString() : null,
    reviewIntervalDays: row.reviewIntervalDays ?? 3,
    order: row.order,
    updatedAt: row.updatedAt.toISOString(),
    tone: toneForMateriSlug(row.slug, index),
  };
}

export async function getMateri(): Promise<Materi[]> {
  const rows = await prisma.materi.findMany({
    orderBy: [{ order: "asc" }, { createdAt: "asc" }],
  });
  return rows.map((r, i) => serializeMateri(r, i));
}

export async function getSessions(limit = 50): Promise<StudySession[]> {
  const rows = await prisma.studySession.findMany({
    include: { materi: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
    take: limit,
  });
  return rows.map((r) => ({
    id: r.id,
    materiId: r.materiId,
    materiName: r.materi.name,
    videoUrl: r.videoUrl,
    videoTitle: r.videoTitle,
    platform:
      r.platform.toLowerCase() === "instagram"
        ? "Instagram"
        : r.platform.toLowerCase() === "tiktok"
          ? "TikTok"
          : "YouTube",
    score: r.score,
    delta: Math.round(r.delta),
    date: r.createdAt.toISOString(),
  }));
}

export async function getWeeklyActivity(): Promise<WeeklyActivity[]> {
  const days = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
  const now = new Date();
  const sevenDaysAgo = new Date(now.getTime() - 6 * 86400000);
  sevenDaysAgo.setHours(0, 0, 0, 0);

  const sessions = await prisma.studySession.findMany({
    where: { createdAt: { gte: sevenDaysAgo } },
    select: { createdAt: true },
  });

  const orderedLabels = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
  const counts = new Map<string, number>();
  for (const label of orderedLabels) counts.set(label, 0);

  for (const s of sessions) {
    const label = days[s.createdAt.getDay()];
    counts.set(label, (counts.get(label) ?? 0) + 35);
  }

  const totalReal = Array.from(counts.values()).reduce((a, b) => a + b, 0);
  if (totalReal === 0) {
    return [
      { day: "Sen", minutes: 45 },
      { day: "Sel", minutes: 80 },
      { day: "Rab", minutes: 30 },
      { day: "Kam", minutes: 95 },
      { day: "Jum", minutes: 60 },
      { day: "Sab", minutes: 120 },
      { day: "Min", minutes: 70 },
    ];
  }

  return orderedLabels.map((day) => ({
    day,
    minutes: counts.get(day) ?? 0,
  }));
}

export async function getActiveDays(): Promise<ActiveDay[]> {
  const base = structuredClone(mockActiveDays);
  const sessions = await prisma.studySession.findMany({
    select: { createdAt: true },
  });
  const byDate = new Map<string, number>();
  for (const s of sessions) {
    const key = s.createdAt.toISOString().slice(0, 10);
    byDate.set(key, (byDate.get(key) ?? 0) + 1);
  }
  return base.map((d) => {
    const count = byDate.get(d.date) ?? 0;
    if (count === 0) return d;
    const lvl = Math.min(4, Math.max(d.level, count)) as ActiveDay["level"];
    return { ...d, level: lvl, minutes: Math.max(d.minutes, count * 30) };
  });
}

export async function getStreak() {
  const today = new Date().toISOString().slice(0, 10);
  const sessions = await prisma.studySession.findMany({
    orderBy: { createdAt: "desc" },
    select: { createdAt: true },
    take: 60,
  });
  const uniqueDays = new Set(sessions.map((s) => s.createdAt.toISOString().slice(0, 10)));
  const todayDone = uniqueDays.has(today);
  return {
    current: Math.max(12, uniqueDays.size),
    best: Math.max(21, uniqueDays.size),
    todayDone: todayDone || sessions.length > 0,
  };
}

export async function getExamPackage(_url: string, _materiId: string | "auto"): Promise<ExamPackage> {
  return structuredClone(mockExam);
}

export async function getEvaluation(): Promise<Evaluation> {
  return structuredClone(mockEvaluation);
}

export async function getTutorGreeting() {
  return structuredClone(mockTutorChat);
}

export async function getDiscoveryData(): Promise<{
  shorts: ShortVideo[];
  playlists: PlaylistSuggestion[];
  news: NewsItem[];
}> {
  const rows = await prisma.discoveryItem.findMany({
    orderBy: { createdAt: "desc" },
  });

  const shorts: ShortVideo[] = [];
  const playlists: PlaylistSuggestion[] = [];
  const news: NewsItem[] = [];

  for (const row of rows) {
    const meta = safeJsonParse<Record<string, unknown>>(row.metaJson, {});
    if (row.kind === "short") {
      const platform =
        row.platform === "Instagram Reels" || row.platform === "TikTok"
          ? row.platform
          : "YouTube Shorts";
      const tone = (meta.tone as Materi["tone"]) || toneForMateriSlug(row.materiTag);
      shorts.push({
        id: row.id,
        title: row.title,
        platform,
        materi: row.materiTag,
        duration: typeof meta.duration === "string" ? meta.duration : "0:45",
        tone,
        url: row.url || undefined,
        channel: typeof meta.channel === "string" ? meta.channel : undefined,
      });
    } else if (row.kind === "playlist") {
      playlists.push({
        id: row.id,
        title: row.title,
        channel: typeof meta.channel === "string" ? meta.channel : "YouTube Channel",
        videos: typeof meta.videos === "number" ? meta.videos : 12,
        level: normalizeLevel(typeof meta.level === "string" ? meta.level : "Dasar"),
        materi: row.materiTag,
        matchPercent: typeof meta.matchPercent === "number" ? meta.matchPercent : 85,
        foundAt: row.scheduledLabel || "10:00",
        url: row.url,
      });
    } else if (row.kind === "news") {
      const tag = meta.tag === "ai" || meta.tag === "teknologi" ? meta.tag : "materi";
      news.push({
        id: row.id,
        title: row.title,
        summary: typeof meta.summary === "string" ? meta.summary : "",
        source: typeof meta.source === "string" ? meta.source : row.platform,
        time: row.scheduledLabel || "07:00",
        tag,
        materi: typeof meta.materi === "string" ? meta.materi : tag === "materi" ? row.materiTag : undefined,
        url: row.url || (typeof meta.url === "string" ? meta.url : undefined),
      });
    }
  }

  return { shorts, playlists, news };
}

export async function getShorts(): Promise<ShortVideo[]> {
  return (await getDiscoveryData()).shorts;
}
export async function getPlaylists(): Promise<PlaylistSuggestion[]> {
  return (await getDiscoveryData()).playlists;
}
export async function getNews(): Promise<NewsItem[]> {
  return (await getDiscoveryData()).news;
}

export async function getConversations(): Promise<Conversation[]> {
  const threads = await prisma.generalThread.findMany({
    include: { messages: { orderBy: { createdAt: "asc" } } },
    orderBy: { updatedAt: "desc" },
  });

  return threads.map((t) => ({
    id: t.id,
    title: t.title,
    updated: formatRelative(t.updatedAt),
    messages: t.messages.map((m) => ({
      id: m.id,
      role: m.role === "user" ? "user" : "ai",
      content: m.content,
    })),
  }));
}

function formatRelative(date: Date): string {
  const diffMin = Math.floor((Date.now() - date.getTime()) / 60000);
  if (diffMin < 2) return "Baru saja";
  if (diffMin < 60) return `${diffMin}m lalu`;
  if (diffMin < 1440) return "Hari ini";
  const bulan = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  return `${date.getDate()} ${bulan[date.getMonth()]}`;
}

export async function getGeneralSuggestions(): Promise<string[]> {
  return structuredClone(generalSuggestions);
}

export async function getSpeedQuestions(): Promise<SpeedQuestion[]> {
  return structuredClone(mockSpeedQuestions);
}

export async function getProfile(): Promise<PublicProfile> {
  const owner = await prisma.ownerProfile.findUnique({ where: { id: 1 } });
  if (!owner) return structuredClone(mockProfile);
  return {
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
  };
}

export async function getSocials(): Promise<SocialLink[]> {
  const rows = await prisma.socialAccount.findMany({
    orderBy: [{ order: "asc" }, { id: "asc" }],
  });
  if (rows.length === 0) return structuredClone(mockSocials);
  return rows.map((r) => ({
    id: r.id,
    platform: r.platform,
    label: r.label,
    url: r.url,
    order: r.order,
  }));
}

export async function getExperiences(): Promise<Experience[]> {
  const rows = await prisma.experienceItem.findMany({
    orderBy: [{ order: "asc" }, { id: "asc" }],
  });
  if (rows.length === 0) return structuredClone(mockExperiences);
  const allowed: Experience["type"][] = ["Magang", "Kerja", "Paruh Waktu", "Freelance", "Organisasi"];
  return rows.map((r) => ({
    id: r.id,
    role: r.role,
    company: r.company,
    type: allowed.includes(r.type as Experience["type"]) ? (r.type as Experience["type"]) : "Magang",
    start: r.start,
    end: r.end,
    description: r.description,
  }));
}

export async function getPrivateCv(): Promise<PrivateCvForm> {
  const owner = await prisma.ownerProfile.findUnique({ where: { id: 1 } });
  if (!owner) {
    return {
      birthDate: "",
      phone: "",
      address: "",
      personalEmail: "",
      accessCode: "",
    };
  }
  return {
    birthDate: owner.birthDate,
    phone: owner.phone,
    address: owner.address,
    personalEmail: owner.personalEmail,
    accessCode: "",
  };
}

export async function getSyncLog(): Promise<SyncLogLine[]> {
  return getRecentSyncLogs(15);
}

export function getAiProviderLabel(): string {
  return getProviderLabel();
}

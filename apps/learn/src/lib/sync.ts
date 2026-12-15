import {
  ProfileSyncPayload,
  SkillSyncPayload,
  SYNC_HEADER,
  type Experience,
  type SkillSyncItem,
} from "@eco/shared";
import { prisma } from "./prisma";
import type { SyncLogLine } from "./types";

const PORTFOLIO_URL = (process.env.PORTFOLIO_URL || "http://127.0.0.1:3000").replace(/\/+$/, "");
const SYNC_SECRET = process.env.SYNC_SECRET || "dev-sync-secret-2026";

export interface SyncResult {
  ok: boolean;
  endpoint: string;
  statusCode: number;
  summary: string;
}

export interface GithubSyncResult {
  ok: boolean;
  statusCode: number;
  synced: number;
  source: string;
  summary: string;
}

function normalizeLevel(level: string): SkillSyncItem["level"] {
  if (level === "Menengah" || level === "Lanjut") return level;
  return "Dasar";
}

function normalizeExpType(type: string): Experience["type"] {
  const allowed: Experience["type"][] = ["Magang", "Kerja", "Paruh Waktu", "Freelance", "Organisasi"];
  return allowed.includes(type as Experience["type"]) ? (type as Experience["type"]) : "Magang";
}

async function postToPortfolio(endpoint: string, body: unknown, okSummary: string): Promise<SyncResult> {
  const url = `${PORTFOLIO_URL}${endpoint}`;
  let statusCode = 503;
  let summary = "Portofolio sedang offline (tersimpan lokal di Learn)";
  let ok = false;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4500);
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        [SYNC_HEADER]: SYNC_SECRET,
      },
      body: JSON.stringify(body),
      signal: controller.signal,
      cache: "no-store",
    });
    clearTimeout(timer);
    statusCode = res.status;
    if (res.ok) {
      ok = true;
      summary = okSummary;
    } else {
      const errText = await res.text().catch(() => "");
      summary = `Portofolio merespons ${res.status}${errText ? `: ${errText.slice(0, 80)}` : ""}`;
    }
  } catch {
    statusCode = 503;
    summary = "Portofolio tidak terjangkau (offline) — data aman tersimpan di Learn";
  }

  await prisma.syncLog.create({
    data: {
      endpoint,
      statusCode,
      summary,
    },
  });

  return { ok, endpoint, statusCode, summary };
}

export async function syncSkillsToPortfolio(): Promise<SyncResult> {
  const rows = await prisma.materi.findMany({
    where: { showOnPortfolio: true },
    orderBy: [{ order: "asc" }, { createdAt: "asc" }],
  });

  const payload = SkillSyncPayload.parse({
    skills: rows.map((m) => ({
      id: m.id,
      name: m.name,
      slug: m.slug,
      logoUrl: m.logoUrl ?? null,
      percent: Math.round(Math.min(100, Math.max(0, m.percent)) * 10) / 10,
      sessions: m.sessions,
      lastDelta: Math.round(m.lastDelta * 10) / 10,
      level: normalizeLevel(m.level),
      updatedAt: m.updatedAt.toISOString(),
      order: m.order,
    })),
    sentAt: new Date().toISOString(),
  });

  return postToPortfolio("/api/sync/skills", payload, `${payload.skills.length} materi publik terkirim`);
}

export async function syncProfileToPortfolio(): Promise<SyncResult> {
  const [owner, socials, experiences] = await Promise.all([
    prisma.ownerProfile.findUnique({ where: { id: 1 } }),
    prisma.socialAccount.findMany({ orderBy: [{ order: "asc" }, { id: "asc" }] }),
    prisma.experienceItem.findMany({ orderBy: [{ order: "asc" }, { id: "asc" }] }),
  ]);

  if (!owner) {
    const result: SyncResult = {
      ok: false,
      endpoint: "/api/sync/profile",
      statusCode: 404,
      summary: "Profil pemilik belum diinisialisasi",
    };
    await prisma.syncLog.create({
      data: { endpoint: result.endpoint, statusCode: result.statusCode, summary: result.summary },
    });
    return result;
  }

  const now = new Date();
  const hasValidPrivateEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(owner.personalEmail);

  const payload = ProfileSyncPayload.parse({
    profile: {
      name: owner.name || "Pemilik",
      githubUsername: owner.githubUsername,
      major: owner.major,
      campus: owner.campus,
      bio: owner.bio,
      status: owner.status,
      photoUrl: owner.photoUrl ?? null,
      lightAlterPhotoUrl: owner.lightAlterPhotoUrl ?? null,
      darkAlterPhotoUrl: owner.darkAlterPhotoUrl ?? null,
      lastUpdatedAt: now.toISOString(),
    },
    socials: socials
      .filter((s) => /^https?:\/\//i.test(s.url))
      .map((s) => ({
        id: s.id,
        platform: s.platform,
        label: s.label,
        url: s.url,
        order: s.order,
      })),
    experiences: experiences.map((e) => ({
      id: e.id,
      role: e.role,
      company: e.company,
      type: normalizeExpType(e.type),
      start: e.start,
      end: e.end,
      description: e.description,
    })),
    ...(hasValidPrivateEmail
      ? {
          privateCv: {
            birthDate: owner.birthDate,
            phone: owner.phone,
            address: owner.address,
            personalEmail: owner.personalEmail,
            cvAccessCodeHash: owner.cvAccessCodeHash,
          },
        }
      : {}),
    sentAt: now.toISOString(),
  });

  const res = await postToPortfolio(
    "/api/sync/profile",
    payload,
    `profil + ${payload.socials.length} sosmed + ${payload.experiences.length} pengalaman`,
  );

  if (res.ok) {
    await prisma.ownerProfile.update({
      where: { id: 1 },
      data: { lastSyncedAt: now },
    });
  }

  return res;
}

export async function syncGithubProjectsOnPortfolio(): Promise<GithubSyncResult> {
  const endpoint = "/api/github/sync";
  const url = `${PORTFOLIO_URL}${endpoint}`;
  let statusCode = 503;
  let ok = false;
  let synced = 0;
  let source = "offline";
  let summary = "Portofolio tidak terjangkau (offline) — gagal sync repo GitHub";

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        [SYNC_HEADER]: SYNC_SECRET,
      },
      body: JSON.stringify({ triggeredBy: "learn-hub" }),
      signal: controller.signal,
      cache: "no-store",
    });
    clearTimeout(timer);
    statusCode = res.status;

    const rawText = await res.text().catch(() => "");
    let parsed: Record<string, unknown> | null = null;
    try {
      parsed = rawText ? (JSON.parse(rawText) as Record<string, unknown>) : null;
    } catch {
      parsed = null;
    }

    if (res.ok) {
      ok = true;
      if (typeof parsed?.synced === "number") synced = parsed.synced;
      else if (typeof parsed?.count === "number") synced = parsed.count;
      else if (Array.isArray(parsed?.projects)) synced = parsed.projects.length;

      if (typeof parsed?.source === "string" && parsed.source.trim()) {
        source = parsed.source.trim();
      } else {
        source = "top-repos";
      }

      summary =
        typeof parsed?.summary === "string" && parsed.summary.trim()
          ? parsed.summary.trim()
          : `${synced} repo GitHub tersinkron (${source})`;
    } else {
      const errMsg =
        (typeof parsed?.error === "string" && parsed.error) ||
        (typeof parsed?.message === "string" && parsed.message) ||
        rawText.slice(0, 80);
      source = "error";
      summary = `Portofolio merespons ${res.status}${errMsg ? `: ${errMsg}` : ""}`;
    }
  } catch {
    statusCode = 503;
    ok = false;
    synced = 0;
    source = "offline";
    summary = "Portofolio tidak terjangkau (offline) — gagal sync repo GitHub";
  }

  await prisma.syncLog.create({
    data: {
      endpoint,
      statusCode,
      summary,
    },
  });

  return { ok, statusCode, synced, source, summary };
}

export async function pushAllToPortfolio() {
  const [skills, profile] = await Promise.all([syncSkillsToPortfolio(), syncProfileToPortfolio()]);
  const logs = await getRecentSyncLogs(15);
  return {
    ok: skills.ok && profile.ok,
    skills,
    profile,
    logs,
  };
}

export async function getRecentSyncLogs(limit = 15): Promise<SyncLogLine[]> {
  const rows = await prisma.syncLog.findMany({
    orderBy: { createdAt: "desc" },
    take: limit,
  });
  return rows.map((r) => {
    const d = r.createdAt;
    const time = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}:${String(d.getSeconds()).padStart(2, "0")}`;
    return {
      time,
      method: "POST",
      path: r.endpoint,
      status: r.statusCode,
      note: r.summary,
    };
  });
}

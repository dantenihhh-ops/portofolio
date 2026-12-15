import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { mockProfile } from "@eco/shared";
import { prisma } from "@/lib/prisma";
import { verifySyncSecret } from "@/lib/sync-auth";

interface GitHubRepoApiItem {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count?: number;
  language: string | null;
  topics?: string[];
  fork?: boolean;
  pushed_at?: string | null;
  updated_at?: string | null;
}

export async function GET() {
  try {
    const [count, profile] = await Promise.all([
      prisma.githubProject.count(),
      prisma.profile.findUnique({
        where: { id: 1 },
        select: { githubUsername: true, lastUpdatedAt: true },
      }),
    ]);

    return NextResponse.json({
      ok: true,
      count,
      githubUsername:
        profile?.githubUsername ||
        process.env.GITHUB_USERNAME?.trim() ||
        "dantenihhh-ops",
      topic: process.env.GITHUB_TOPIC?.trim() || "portfolio",
      lastUpdatedAt: profile?.lastUpdatedAt.toISOString() ?? null,
    });
  } catch (err) {
    console.error("[github/sync][GET]", err);
    return NextResponse.json(
      { error: "Gagal membaca status sinkronisasi GitHub." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const isAuthorized =
    verifySyncSecret(request) || process.env.NODE_ENV !== "production";

  if (!isAuthorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const profileRow = await prisma.profile
    .findUnique({ where: { id: 1 }, select: { githubUsername: true } })
    .catch(() => null);

  const username =
    (profileRow?.githubUsername &&
    profileRow.githubUsername.trim() &&
    profileRow.githubUsername !== "username"
      ? profileRow.githubUsername.trim()
      : process.env.GITHUB_USERNAME?.trim()) || "dantenihhh-ops";

  const topic = (process.env.GITHUB_TOPIC?.trim() || "portfolio").toLowerCase();
  const token = process.env.GITHUB_TOKEN?.trim();

  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "portfolio-app",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let repos: GitHubRepoApiItem[];
  try {
    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`,
      { headers, cache: "no-store" }
    );
    if (!res.ok) {
      return NextResponse.json(
        {
          error: `GitHub API merespons ${res.status}`,
          username,
        },
        { status: 502 }
      );
    }
    const json = (await res.json()) as unknown;
    if (!Array.isArray(json)) {
      return NextResponse.json(
        { error: "Respons GitHub API tidak valid." },
        { status: 502 }
      );
    }
    repos = json as GitHubRepoApiItem[];
  } catch (err) {
    console.error("[github/sync][POST] fetch failed:", err);
    return NextResponse.json(
      { error: "Gagal menghubungi GitHub API." },
      { status: 502 }
    );
  }

  const topicMatched = repos.filter(
    (repo) =>
      Array.isArray(repo.topics) &&
      repo.topics.some((t) => t.toLowerCase() === topic)
  );

  const source = topicMatched.length > 0 ? "topic" : "fallback-top-repos";
  const selected =
    topicMatched.length > 0
      ? topicMatched
      : repos.filter((repo) => !repo.fork).slice(0, 5);

  const now = new Date();

  await prisma.$transaction(async (tx) => {
    await tx.githubProject.deleteMany();

    for (let i = 0; i < selected.length; i++) {
      const repo = selected[i];
      const stackSet = new Set<string>();
      if (repo.language) stackSet.add(repo.language);
      if (Array.isArray(repo.topics)) {
        for (const t of repo.topics) {
          if (t.toLowerCase() !== topic && stackSet.size < 6) {
            stackSet.add(t);
          }
        }
      }
      const stack = Array.from(stackSet);
      const summary =
        repo.description?.trim() || "Proyek perangkat lunak di GitHub.";
      const homepage = repo.homepage?.trim() ?? "";
      const demoUrl = /^https?:\/\//i.test(homepage) ? homepage : null;
      const updatedIso = repo.pushed_at || repo.updated_at || now.toISOString();

      await tx.githubProject.create({
        data: {
          id: String(repo.id),
          name: repo.name,
          summary,
          problem: summary,
          stackJson: JSON.stringify(stack.length > 0 ? stack : ["GitHub"]),
          repoUrl: repo.html_url,
          demoUrl,
          stars: repo.stargazers_count ?? 0,
          updatedAt: updatedIso.slice(0, 10),
          order: i,
        },
      });
    }

    await tx.profile.upsert({
      where: { id: 1 },
      update: { lastUpdatedAt: now },
      create: {
        id: 1,
        name: mockProfile.name,
        githubUsername: username,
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
    synced: selected.length,
    source,
    lastUpdatedAt: now.toISOString(),
  });
}

import { prisma } from "./prisma";
import { toneForMateriSlug } from "./data";

const SHORT_PLATFORMS = ["YouTube Shorts", "TikTok", "Instagram Reels"] as const;
const SAMPLE_YT_IDS = ["rfscVS0vtbw", "kqtD5dpn9C8", "wBp0Rb-ZJak", "W6NZfCO5SIk", "HXV3zeQKqGY", "RGOj5yH7evk"];

const SHORT_TEMPLATES = [
  (m: string) => `Trik cepat ${m} dalam 45 detik`,
  (m: string) => `Kesalahan umum pemula di ${m}`,
  (m: string) => `Pola wajib hafal saat pakai ${m}`,
  (m: string) => `Debugging ${m} lebih hemat waktu`,
  (m: string) => `Shortcut & best practice ${m}`,
];

const EDUCATIONAL_CHANNELS = [
  { id: "UCsBjURrPoezykLs9EqgamOA", name: "Fireship", defaultHint: "javascript" },
  { id: "UCkXmLjEr95LVtGuIm3l2dPg", name: "Web Programming UNPAS", defaultHint: "javascript" },
  { id: "UCYO_jab_esuFRV4b17AJtAw", name: "3Blue1Brown", defaultHint: "matematika" },
  { id: "UC9x0AN7BWHpCDHSm9NiJFJQ", name: "NetworkChuck", defaultHint: "linux" },
  { id: "UCCezIgC97PvUuR4_gbFUs5g", name: "Corey Schafer", defaultHint: "python" },
] as const;

const CURATED_PLAYLISTS: Record<
  string,
  { title: string; channel: string; videos: number; url: string }
> = {
  python: {
    title: "Python Programming Tutorials — Dari Dasar ke Praktik",
    channel: "Corey Schafer",
    videos: 24,
    url: "https://www.youtube.com/playlist?list=PL-osiE80TeTt2d9bfVyTiXJA-UTHn6WwU",
  },
  linux: {
    title: "Linux for Hackers & SysAdmin — Visual Command Line",
    channel: "NetworkChuck",
    videos: 14,
    url: "https://www.youtube.com/playlist?list=PLIhvC56v63IJIujb5cyE13oLuyORZpdkL",
  },
  javascript: {
    title: "JavaScript Lanjutan & Modern Web Engineering",
    channel: "Web Programming UNPAS",
    videos: 26,
    url: "https://www.youtube.com/playlist?list=PLFIM0718LjIUGpY8NwE4zI-1fY51A-dN0",
  },
  matematika: {
    title: "Essence of Linear Algebra & Visual Math",
    channel: "3Blue1Brown",
    videos: 16,
    url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab",
  },
  sql: {
    title: "SQL & Relational Database Design Terstruktur",
    channel: "freeCodeCamp.org",
    videos: 12,
    url: "https://www.youtube.com/results?search_query=SQL+relational+database+full+course+playlist",
  },
  git: {
    title: "Git & GitHub Workflow Modern untuk Tim",
    channel: "Web Programming UNPAS",
    videos: 13,
    url: "https://www.youtube.com/playlist?list=PLFIM0718LjIVknj6sgsSceMqlq242-jNf",
  },
};

const MATERI_KEYWORDS: Record<string, string[]> = {
  python: ["python", "django", "flask", "fastapi", "pandas", "numpy", "pip", "pytest", "pytorch"],
  linux: ["linux", "bash", "ubuntu", "docker", "kubernetes", "ssh", "terminal", "shell", "network", "networking", "devops", "server"],
  javascript: ["javascript", "typescript", "react", "next.js", "nextjs", "node", "web", "css", "html", "frontend", "vue", "svelte"],
  typescript: ["typescript", "ts", "javascript", "react", "next.js", "node"],
  sql: ["sql", "postgres", "postgresql", "mysql", "sqlite", "database", "db", "prisma", "query"],
  git: ["git", "github", "gitlab", "commit", "branch", "pull request", "ci/cd"],
  matematika: ["math", "matematika", "linear algebra", "calculus", "neural", "graph", "probability", "fourier", "algorithm", "algoritma"],
};

interface MateriRef {
  name: string;
  slug: string;
  percent?: number;
}

function decodeXmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, num: string) => String.fromCharCode(Number(num)))
    .replace(/\s+/g, " ")
    .trim();
}

async function fetchWithTimeout(url: string, timeoutMs = 6000, headers?: Record<string, string>): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent": "WebsiteLearn/1.0 (+https://localhost)",
        ...headers,
      },
      cache: "no-store",
    });
  } finally {
    clearTimeout(timer);
  }
}

function clockLabel(date = new Date()): string {
  return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
}

function randomDiscoveryClock(): string {
  const now = new Date();
  const offsetMin = Math.floor(Math.random() * 45);
  const d = new Date(now.getTime() - offsetMin * 60_000);
  return clockLabel(d);
}

function matchMateriForText(
  text: string,
  materiList: MateriRef[],
  fallbackIndex: number,
  defaultHint?: string,
): { materi: MateriRef; matched: boolean } {
  const hay = text.toLowerCase();
  let best: { materi: MateriRef; score: number } | null = null;

  for (const m of materiList) {
    let score = 0;
    const nameLower = m.name.toLowerCase();
    const slugLower = m.slug.toLowerCase();
    if (hay.includes(nameLower) || hay.includes(slugLower)) score += 6;
    if (defaultHint && (slugLower.includes(defaultHint) || nameLower.includes(defaultHint))) score += 2;

    for (const [key, keywords] of Object.entries(MATERI_KEYWORDS)) {
      if (slugLower.includes(key) || nameLower.includes(key)) {
        for (const kw of keywords) {
          if (hay.includes(kw)) score += 3;
        }
      }
    }

    if (score > 0 && (!best || score > best.score)) {
      best = { materi: m, score };
    }
  }

  if (best) return { materi: best.materi, matched: true };
  const fallback = materiList[fallbackIndex % materiList.length] ?? { name: "Python", slug: "python" };
  return { materi: fallback, matched: false };
}

function isAiTopic(text: string): boolean {
  return /\b(ai|llm|gpt|gemini|claude|openai|anthropic|machine learning|deep learning|neural|agent|rag|transformer|copilot|diffusion|mistral|llama)\b/i.test(
    text,
  );
}

interface LiveVideoItem {
  videoId: string;
  title: string;
  channel: string;
  publishedAt: string;
  defaultHint?: string;
}

async function fetchYouTubeApiShorts(materiList: MateriRef[], apiKey: string): Promise<LiveVideoItem[]> {
  const queries = materiList.slice(0, 4).map((m) => `${m.name} programming tutorial tips`);
  const results = await Promise.allSettled(
    queries.map(async (q) => {
      const apiUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoDuration=short&maxResults=5&q=${encodeURIComponent(q)}&key=${encodeURIComponent(apiKey)}`;
      const res = await fetchWithTimeout(apiUrl, 6000, { Accept: "application/json" });
      if (!res.ok) return [] as LiveVideoItem[];
      const data = (await res.json()) as {
        items?: {
          id?: { videoId?: string };
          snippet?: { title?: string; channelTitle?: string; publishedAt?: string };
        }[];
      };
      return (data.items ?? [])
        .filter((it) => Boolean(it.id?.videoId && it.snippet?.title))
        .map((it) => ({
          videoId: it.id!.videoId!,
          title: decodeXmlEntities(it.snippet!.title!),
          channel: decodeXmlEntities(it.snippet!.channelTitle || "YouTube"),
          publishedAt: it.snippet!.publishedAt || new Date().toISOString(),
        }));
    }),
  );

  const collected: LiveVideoItem[] = [];
  for (const r of results) {
    if (r.status === "fulfilled") collected.push(...r.value);
  }
  return collected;
}

async function fetchYouTubeRssVideos(): Promise<LiveVideoItem[]> {
  const results = await Promise.allSettled(
    EDUCATIONAL_CHANNELS.map(async (ch) => {
      const rssUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${ch.id}`;
      const res = await fetchWithTimeout(rssUrl, 6000, { Accept: "application/atom+xml, application/xml, text/xml" });
      if (!res.ok) return [] as LiveVideoItem[];
      const xml = await res.text();
      const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) ?? [];
      const parsed: LiveVideoItem[] = [];
      for (const entry of entries.slice(0, 5)) {
        const videoIdMatch = entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/);
        const titleMatch = entry.match(/<title>([\s\S]*?)<\/title>/);
        const authorMatch = entry.match(/<author>[\s\S]*?<name>([\s\S]*?)<\/name>[\s\S]*?<\/author>/);
        const publishedMatch = entry.match(/<published>([^<]+)<\/published>/);
        if (videoIdMatch?.[1] && titleMatch?.[1]) {
          parsed.push({
            videoId: videoIdMatch[1].trim(),
            title: decodeXmlEntities(titleMatch[1]),
            channel: authorMatch?.[1] ? decodeXmlEntities(authorMatch[1]) : ch.name,
            publishedAt: publishedMatch?.[1]?.trim() || new Date().toISOString(),
            defaultHint: ch.defaultHint,
          });
        }
      }
      return parsed;
    }),
  );

  // Interleave channels so feed is diverse across topics
  const buckets: LiveVideoItem[][] = [];
  for (const r of results) {
    if (r.status === "fulfilled" && r.value.length > 0) {
      buckets.push(r.value);
    }
  }

  const interleaved: LiveVideoItem[] = [];
  const maxLen = buckets.reduce((acc, b) => Math.max(acc, b.length), 0);
  for (let i = 0; i < maxLen; i++) {
    for (const bucket of buckets) {
      if (bucket[i]) interleaved.push(bucket[i]);
    }
  }
  return interleaved;
}

export async function refreshShorts(scheduledLabel = "06:00"): Promise<{ count: number; liveSources: string[] }> {
  const materiList = await prisma.materi.findMany({
    orderBy: [{ order: "asc" }, { createdAt: "asc" }],
  });
  const targets: MateriRef[] =
    materiList.length > 0
      ? materiList.map((m) => ({ name: m.name, slug: m.slug, percent: m.percent }))
      : [{ name: "Python", slug: "python", percent: 40 }];

  const liveSources: string[] = [];
  const ytApiKey = process.env.YOUTUBE_API_KEY?.trim() || "";
  let liveVideos: LiveVideoItem[] = [];

  if (ytApiKey) {
    const apiVideos = await fetchYouTubeApiShorts(targets, ytApiKey).catch(() => []);
    if (apiVideos.length > 0) {
      liveVideos.push(...apiVideos);
      liveSources.push("YouTube Data API");
    }
  }

  if (liveVideos.length < 16) {
    const rssVideos = await fetchYouTubeRssVideos().catch(() => []);
    if (rssVideos.length > 0) {
      liveVideos.push(...rssVideos);
      liveSources.push("YouTube RSS");
    }
  }

  // Deduplicate by videoId
  const seen = new Set<string>();
  const uniqueLive = liveVideos.filter((v) => {
    if (!v.videoId || seen.has(v.videoId)) return false;
    seen.add(v.videoId);
    return true;
  });

  const items: {
    kind: string;
    title: string;
    url: string;
    platform: string;
    materiTag: string;
    metaJson: string;
    scheduledLabel: string;
  }[] = [];

  const maxLive = Math.min(uniqueLive.length, 18);
  for (let i = 0; i < maxLive; i++) {
    const v = uniqueLive[i];
    const { materi } = matchMateriForText(`${v.title} ${v.channel}`, targets, i, v.defaultHint);
    const tone = toneForMateriSlug(materi.slug, i);
    items.push({
      kind: "short",
      title: v.title,
      url: `https://www.youtube.com/watch?v=${v.videoId}`,
      platform: "YouTube Shorts",
      materiTag: materi.name,
      metaJson: JSON.stringify({
        duration: v.channel.slice(0, 18),
        channel: v.channel,
        publishedAt: v.publishedAt,
        tone,
        live: true,
      }),
      scheduledLabel,
    });
  }

  // Top up to at least 16 items from curated fallback only if live returned fewer than 16
  const minTotal = Math.max(16, targets.length * 3);
  for (let i = items.length; i < minTotal; i++) {
    const m = targets[i % targets.length];
    const tpl = SHORT_TEMPLATES[i % SHORT_TEMPLATES.length];
    const platform = SHORT_PLATFORMS[i % SHORT_PLATFORMS.length];
    const tone = toneForMateriSlug(m.slug, i);
    const duration = `0:${String(26 + ((i * 9) % 33)).padStart(2, "0")}`;
    items.push({
      kind: "short",
      title: tpl(m.name),
      url: `https://www.youtube.com/watch?v=${SAMPLE_YT_IDS[i % SAMPLE_YT_IDS.length]}`,
      platform,
      materiTag: m.name,
      metaJson: JSON.stringify({ duration, tone, live: false }),
      scheduledLabel,
    });
  }

  await prisma.$transaction([
    prisma.discoveryItem.deleteMany({ where: { kind: "short" } }),
    prisma.discoveryItem.createMany({ data: items }),
  ]);

  return { count: items.length, liveSources };
}

export async function refreshPlaylists(foundAt = randomDiscoveryClock()): Promise<{ count: number; liveSources: string[] }> {
  const materiList = await prisma.materi.findMany({
    orderBy: [{ percent: "asc" }, { order: "asc" }],
    take: 4,
  });

  const liveSources: string[] = [];
  const ytApiKey = process.env.YOUTUBE_API_KEY?.trim() || "";
  const channels = ["3Blue1Brown", "NetworkChuck", "Corey Schafer", "Web Programming UNPAS", "Fireship"];

  const items: {
    kind: string;
    title: string;
    url: string;
    platform: string;
    materiTag: string;
    metaJson: string;
    scheduledLabel: string;
  }[] = [];

  for (let idx = 0; idx < materiList.length; idx++) {
    const m = materiList[idx];
    const level = m.percent >= 70 ? "Lanjut" : m.percent >= 35 ? "Menengah" : "Dasar";
    const matchPercent = Math.min(97, Math.max(76, Math.round(95 - Math.abs(m.percent - 45) * 0.3)));

    let livePl: { title: string; channel: string; url: string } | null = null;
    if (ytApiKey) {
      try {
        const q = `${m.name} ${level} course playlist`;
        const apiUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=playlist&maxResults=1&q=${encodeURIComponent(q)}&key=${encodeURIComponent(ytApiKey)}`;
        const res = await fetchWithTimeout(apiUrl, 6000, { Accept: "application/json" });
        if (res.ok) {
          const data = (await res.json()) as {
            items?: { id?: { playlistId?: string }; snippet?: { title?: string; channelTitle?: string } }[];
          };
          const first = data.items?.[0];
          if (first?.id?.playlistId && first.snippet?.title) {
            livePl = {
              title: decodeXmlEntities(first.snippet.title),
              channel: decodeXmlEntities(first.snippet.channelTitle || "YouTube"),
              url: `https://www.youtube.com/playlist?list=${first.id.playlistId}`,
            };
          }
        }
      } catch {
        // fallback below
      }
    }

    if (livePl) {
      if (!liveSources.includes("YouTube Playlists API")) liveSources.push("YouTube Playlists API");
      items.push({
        kind: "playlist",
        title: livePl.title,
        url: livePl.url,
        platform: "YouTube",
        materiTag: m.name,
        metaJson: JSON.stringify({
          channel: livePl.channel,
          videos: 10 + ((idx * 4) % 15),
          level,
          matchPercent,
          live: true,
        }),
        scheduledLabel: foundAt,
      });
      continue;
    }

    const slugKey = Object.keys(CURATED_PLAYLISTS).find(
      (k) => m.slug.toLowerCase().includes(k) || m.name.toLowerCase().includes(k),
    );
    const curated = slugKey ? CURATED_PLAYLISTS[slugKey] : null;

    items.push({
      kind: "playlist",
      title: curated ? `${curated.title} (${level})` : `${m.name} ${level}: Visual & Praktik Terstruktur`,
      url:
        curated?.url ??
        `https://www.youtube.com/results?search_query=${encodeURIComponent(`${m.name} ${level} animated playlist`)}`,
      platform: "YouTube",
      materiTag: m.name,
      metaJson: JSON.stringify({
        channel: curated?.channel ?? channels[idx % channels.length],
        videos: curated?.videos ?? 8 + ((idx * 5) % 16),
        level,
        matchPercent,
        live: false,
      }),
      scheduledLabel: foundAt,
    });
  }

  if (items.length > 0) {
    await prisma.$transaction([
      prisma.discoveryItem.deleteMany({ where: { kind: "playlist" } }),
      prisma.discoveryItem.createMany({ data: items }),
    ]);
  }

  return { count: items.length, liveSources };
}

interface RawLiveNews {
  title: string;
  url: string;
  source: string;
  description?: string;
  tags?: string[];
  points?: number;
  comments?: number;
}

async function fetchHackerNews(): Promise<RawLiveNews[]> {
  const url =
    "https://hn.algolia.com/api/v1/search_by_date?query=AI+OR+Python+OR+Linux+OR+TypeScript&tags=story&hitsPerPage=8";
  const res = await fetchWithTimeout(url, 6000, { Accept: "application/json" });
  if (!res.ok) return [];
  const data = (await res.json()) as {
    hits?: {
      objectID?: string;
      title?: string;
      url?: string;
      points?: number;
      num_comments?: number;
      author?: string;
    }[];
  };
  return (data.hits ?? [])
    .filter((h) => Boolean(h.title))
    .map((h) => ({
      title: h.title!.trim(),
      url: h.url || `https://news.ycombinator.com/item?id=${h.objectID ?? ""}`,
      source: "Hacker News",
      points: h.points ?? 0,
      comments: h.num_comments ?? 0,
    }));
}

async function fetchDevToNews(): Promise<RawLiveNews[]> {
  const url = "https://dev.to/api/articles?per_page=8&top=7";
  const res = await fetchWithTimeout(url, 6000, { Accept: "application/json" });
  if (!res.ok) return [];
  const data = (await res.json()) as {
    title?: string;
    url?: string;
    description?: string;
    tag_list?: string[];
    positive_reactions_count?: number;
  }[];
  return (Array.isArray(data) ? data : [])
    .filter((a) => Boolean(a.title && a.url))
    .map((a) => ({
      title: a.title!.trim(),
      url: a.url!,
      source: "Dev.to",
      description: a.description?.trim() || "",
      tags: Array.isArray(a.tag_list) ? a.tag_list : [],
      points: a.positive_reactions_count ?? 0,
    }));
}

function buildIndonesianNewsSummary(item: RawLiveNews, topicLabel: string): string {
  if (item.description && item.description.length > 24) {
    const clean = item.description.replace(/\s+/g, " ").trim();
    const snippet = clean.length > 155 ? `${clean.slice(0, 152)}…` : clean;
    const tagStr = item.tags && item.tags.length > 0 ? ` Topik: ${item.tags.slice(0, 3).join(", ")}.` : "";
    return `${snippet}${tagStr}`;
  }
  const metrics =
    typeof item.points === "number" && item.points > 0
      ? ` (${item.points} poin${typeof item.comments === "number" && item.comments > 0 ? ` · ${item.comments} diskusi` : ""})`
      : "";
  return `Diskusi & rilis terbaru seputar ${topicLabel} dari ${item.source}${metrics}. Klik judul untuk membaca artikel lengkap.`;
}

export async function refreshNews(editionLabel?: string): Promise<{ count: number; liveSources: string[] }> {
  const hour = new Date().getHours();
  const timeLabel = editionLabel || (hour >= 15 ? "19:00" : "07:00");
  const materiList = await prisma.materi.findMany({
    orderBy: { order: "asc" },
  });
  const targets: MateriRef[] =
    materiList.length > 0
      ? materiList.map((m) => ({ name: m.name, slug: m.slug, percent: m.percent }))
      : [
          { name: "Python", slug: "python" },
          { name: "Linux", slug: "linux" },
          { name: "JavaScript", slug: "javascript" },
        ];

  const liveSources: string[] = [];
  const [hnRes, devtoRes] = await Promise.allSettled([fetchHackerNews(), fetchDevToNews()]);

  const hnItems = hnRes.status === "fulfilled" ? hnRes.value : [];
  const devtoItems = devtoRes.status === "fulfilled" ? devtoRes.value : [];

  if (hnItems.length > 0) liveSources.push("Hacker News");
  if (devtoItems.length > 0) liveSources.push("Dev.to");

  // Interleave HN and Dev.to for balanced variety
  const mergedLive: RawLiveNews[] = [];
  const maxLiveLen = Math.max(hnItems.length, devtoItems.length);
  for (let i = 0; i < maxLiveLen; i++) {
    if (devtoItems[i]) mergedLive.push(devtoItems[i]);
    if (hnItems[i]) mergedLive.push(hnItems[i]);
  }

  let newsItems: {
    kind: string;
    title: string;
    url: string;
    platform: string;
    materiTag: string;
    metaJson: string;
    scheduledLabel: string;
  }[] = [];

  if (mergedLive.length > 0) {
    const seenUrls = new Set<string>();
    const deduped = mergedLive
      .filter((item) => {
        if (seenUrls.has(item.url)) return false;
        seenUrls.add(item.url);
        return true;
      })
      .slice(0, 12);

    newsItems = deduped.map((item, idx) => {
      const searchStr = `${item.title} ${item.description ?? ""} ${(item.tags ?? []).join(" ")}`;
      const { materi, matched } = matchMateriForText(searchStr, targets, idx);
      const aiRelated = isAiTopic(searchStr);

      const tag: "materi" | "ai" | "teknologi" = matched ? "materi" : aiRelated ? "ai" : "teknologi";
      const materiTag = tag === "materi" ? materi.name : tag === "ai" ? "AI" : "Teknologi";
      const summary = buildIndonesianNewsSummary(item, materiTag);

      return {
        kind: "news",
        title: item.title,
        url: item.url,
        platform: item.source,
        materiTag,
        metaJson: JSON.stringify({
          summary,
          source: item.source,
          tag,
          materi: tag === "materi" ? materi.name : undefined,
          url: item.url,
          live: true,
        }),
        scheduledLabel: timeLabel,
      };
    });
  } else {
    // Graceful fallback when offline
    const m1 = targets[0]?.name ?? "Python";
    const m2 = targets[1]?.name ?? "Linux";
    const m3 = targets[2]?.name ?? "Git";
    newsItems = [
      {
        kind: "news",
        title: `Rilis ekosistem ${m1} mempercepat eksekusi & tooling lokal`,
        url: "https://news.ycombinator.com",
        platform: "Release Notes",
        materiTag: m1,
        metaJson: JSON.stringify({
          summary: `Pembaruan terbaru ${m1} fokus pada diagnostik error lebih jelas serta peningkatan performa skrip harian.`,
          source: "Release Notes",
          tag: "materi",
          materi: m1,
        }),
        scheduledLabel: timeLabel,
      },
      {
        kind: "news",
        title: "Model AI open-weight makin efisien untuk evaluasi kode lokal",
        url: "https://openrouter.ai",
        platform: "AI Digest",
        materiTag: "AI",
        metaJson: JSON.stringify({
          summary: "Latensi inferensi turun signifikan pada tugas code review dan dry-run fungsi kecil di perangkat pengembang.",
          source: "AI Digest",
          tag: "ai",
        }),
        scheduledLabel: timeLabel,
      },
      {
        kind: "news",
        title: `Optimalisasi workflow ${m2} untuk lingkungan pengembangan modern`,
        url: "https://lwn.net",
        platform: "LWN.net",
        materiTag: m2,
        metaJson: JSON.stringify({
          summary: `Teknik observabilitas dan manajemen proses di ${m2} membantu memangkas waktu debugging layanan lokal.`,
          source: "LWN.net",
          tag: "materi",
          materi: m2,
        }),
        scheduledLabel: timeLabel,
      },
      {
        kind: "news",
        title: "Standar web baru mempermudah transisi halaman tanpa library berat",
        url: "https://web.dev",
        platform: "web.dev",
        materiTag: "Teknologi",
        metaJson: JSON.stringify({
          summary: "Browser modern memperluas dukungan View Transitions dan API performa untuk aplikasi full-stack.",
          source: "web.dev",
          tag: "teknologi",
        }),
        scheduledLabel: timeLabel,
      },
      {
        kind: "news",
        title: `Tips menjaga histori ${m3} tetap bersih saat proyek berkembang`,
        url: "https://github.blog",
        platform: "GitHub Blog",
        materiTag: m3,
        metaJson: JSON.stringify({
          summary: `Alur kerja ${m3} yang disiplin memudahkan review kode dan rollback cepat ketika eksperimen gagal.`,
          source: "GitHub Blog",
          tag: "materi",
          materi: m3,
        }),
        scheduledLabel: timeLabel,
      },
      {
        kind: "news",
        title: "Agen AI edukasi bergeser dari rangkuman pasif ke verifikasi aktif",
        url: "https://techcrunch.com",
        platform: "Tekno Digest",
        materiTag: "AI",
        metaJson: JSON.stringify({
          summary: "Pendekatan kuis adaptif dan studi kasus interaktif terbukti meningkatkan retensi dibanding sekadar menonton video.",
          source: "Tekno Digest",
          tag: "ai",
        }),
        scheduledLabel: timeLabel,
      },
    ];
  }

  await prisma.$transaction([
    prisma.discoveryItem.deleteMany({ where: { kind: "news" } }),
    prisma.discoveryItem.createMany({ data: newsItems }),
  ]);

  return { count: newsItems.length, liveSources };
}

export async function refreshDiscoveryFeed() {
  const [shortsRes, playlistsRes, newsRes] = await Promise.all([
    refreshShorts("06:00"),
    refreshPlaylists(),
    refreshNews(),
  ]);

  const liveSources = Array.from(
    new Set([...shortsRes.liveSources, ...playlistsRes.liveSources, ...newsRes.liveSources]),
  );

  return {
    shortsCount: shortsRes.count,
    playlistsCount: playlistsRes.count,
    newsCount: newsRes.count,
    liveSources,
  };
}

export const refreshAllDiscovery = refreshDiscoveryFeed;

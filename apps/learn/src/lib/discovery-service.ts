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

function clockLabel(date = new Date()): string {
  return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
}

export async function refreshShorts(scheduledLabel = "06:00") {
  const materiList = await prisma.materi.findMany({
    orderBy: [{ order: "asc" }, { createdAt: "asc" }],
  });
  const targets = materiList.length > 0 ? materiList : [{ name: "Python", slug: "python" }];

  const items: {
    kind: string;
    title: string;
    url: string;
    platform: string;
    materiTag: string;
    metaJson: string;
    scheduledLabel: string;
  }[] = [];

  const totalCount = Math.max(16, targets.length * 3);
  for (let i = 0; i < totalCount; i++) {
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
      metaJson: JSON.stringify({ duration, tone }),
      scheduledLabel,
    });
  }

  await prisma.$transaction([
    prisma.discoveryItem.deleteMany({ where: { kind: "short" } }),
    prisma.discoveryItem.createMany({ data: items }),
  ]);

  return items.length;
}

export async function refreshPlaylists(foundAt = clockLabel()) {
  const materiList = await prisma.materi.findMany({
    orderBy: [{ percent: "asc" }, { order: "asc" }],
    take: 4,
  });

  const channels = ["3Blue1Brown", "NetworkChuck", "Computerphile", "Kelas Terbuka", "Ben Eater"];

  const items = materiList.map((m, idx) => {
    const level = m.percent >= 70 ? "Lanjut" : m.percent >= 35 ? "Menengah" : "Dasar";
    const matchPercent = Math.min(97, Math.max(76, Math.round(95 - Math.abs(m.percent - 45) * 0.3)));
    return {
      kind: "playlist",
      title: `${m.name} ${level}: Visual & Praktik Terstruktur`,
      url: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${m.name} ${level} animated playlist`)}`,
      platform: "YouTube",
      materiTag: m.name,
      metaJson: JSON.stringify({
        channel: channels[idx % channels.length],
        videos: 8 + ((idx * 5) % 16),
        level,
        matchPercent,
      }),
      scheduledLabel: foundAt,
    };
  });

  if (items.length > 0) {
    await prisma.$transaction([
      prisma.discoveryItem.deleteMany({ where: { kind: "playlist" } }),
      prisma.discoveryItem.createMany({ data: items }),
    ]);
  }

  return items.length;
}

export async function refreshNews(editionLabel?: string) {
  const hour = new Date().getHours();
  const timeLabel = editionLabel || (hour >= 15 ? "19:00" : "07:00");
  const materiList = await prisma.materi.findMany({
    orderBy: { order: "asc" },
    take: 3,
  });

  const m1 = materiList[0]?.name ?? "Python";
  const m2 = materiList[1]?.name ?? "Linux";
  const m3 = materiList[2]?.name ?? "Git";

  const newsItems = [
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

  await prisma.$transaction([
    prisma.discoveryItem.deleteMany({ where: { kind: "news" } }),
    prisma.discoveryItem.createMany({ data: newsItems }),
  ]);

  return newsItems.length;
}

export async function refreshAllDiscovery() {
  const [shortsCount, playlistsCount, newsCount] = await Promise.all([
    refreshShorts("06:00"),
    refreshPlaylists(),
    refreshNews(),
  ]);
  return { shortsCount, playlistsCount, newsCount };
}

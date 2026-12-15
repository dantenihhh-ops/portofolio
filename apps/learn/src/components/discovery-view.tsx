"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { IconArrowRight, IconClock, IconPlay, IconSync } from "@/components/icons";
import { Button, Card, Chip, SectionTitle, useToast } from "@/components/ui";
import type { NewsItem, PlaylistSuggestion, ShortVideo } from "@/lib/types";
import { cn, EASE, toneBg, toneSoft, toneText } from "@/lib/utils";

interface DiscoveryProps {
  shorts: ShortVideo[];
  playlists: PlaylistSuggestion[];
  news: NewsItem[];
}

const SAMPLE_VIDEO_IDS = [
  "rfscVS0vtbw",
  "kqtD5dpn9C8",
  "wBp0Rb-ZJak",
  "W6NZfCO5SIk",
  "HXV3zeQKqGY",
  "RGOj5yH7evk",
];

type NewsFilter = "semua" | NewsItem["tag"];

export function DiscoveryView({ shorts: initialShorts, playlists: initialPlaylists, news: initialNews }: DiscoveryProps) {
  const toast = useToast();
  const [shorts, setShorts] = useState<ShortVideo[]>(initialShorts);
  const [playlists, setPlaylists] = useState<PlaylistSuggestion[]>(initialPlaylists);
  const [news, setNews] = useState<NewsItem[]>(initialNews);
  const [refreshing, setRefreshing] = useState(false);

  const [materiFilter, setMateriFilter] = useState<string>("Semua");
  const [newsFilter, setNewsFilter] = useState<NewsFilter>("semua");

  const handleRefreshNow = async () => {
    if (refreshing) return;
    setRefreshing(true);
    try {
      const res = await fetch("/api/discovery/refresh", { method: "POST" });
      const data = (await res.json()) as {
        ok?: boolean;
        shortsCount?: number;
        playlistsCount?: number;
        newsCount?: number;
        liveSources?: string[];
        counts?: {
          shortsCount: number;
          playlistsCount: number;
          newsCount: number;
          liveSources?: string[];
        };
        shorts?: ShortVideo[];
        playlists?: PlaylistSuggestion[];
        news?: NewsItem[];
      };
      if (res.ok && data.ok) {
        if (data.shorts) setShorts(data.shorts);
        if (data.playlists) setPlaylists(data.playlists);
        if (data.news) setNews(data.news);
        setMateriFilter("Semua");
        const sCount = data.shortsCount ?? data.counts?.shortsCount ?? data.shorts?.length ?? 0;
        const pCount = data.playlistsCount ?? data.counts?.playlistsCount ?? data.playlists?.length ?? 0;
        const nCount = data.newsCount ?? data.counts?.newsCount ?? data.news?.length ?? 0;
        const sources = data.liveSources ?? data.counts?.liveSources ?? [];
        const modeLabel = sources.length > 0 ? "live" : "kurasi lokal";
        toast(`Disegarkan: ${sCount} video, ${pCount} playlist, ${nCount} berita (${modeLabel})`, "emerald");
      } else {
        toast("Gagal menyegarkan Discovery", "coral");
      }
    } catch {
      toast("Gagal menghubungi API Discovery", "coral");
    } finally {
      setRefreshing(false);
    }
  };

  const materiList = useMemo(() => ["Semua", ...Array.from(new Set(shorts.map((s) => s.materi)))], [shorts]);

  const filteredShorts = useMemo(
    () => (materiFilter === "Semua" ? shorts : shorts.filter((s) => s.materi === materiFilter)),
    [shorts, materiFilter],
  );

  const filteredNews = useMemo(
    () => (newsFilter === "semua" ? news : news.filter((n) => n.tag === newsFilter)),
    [news, newsFilter],
  );

  return (
    <div className="space-y-8">
      {/* Bagian 1: Video Pendek 06:00 */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Kurasi harian</p>
            <h2 className="text-xl font-bold">Video Pendek 06:00</h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Chip className="gap-1.5 bg-cobalt-soft text-cobalt font-mono">
              <IconClock size={12} />
              Diperbarui 06:00
            </Chip>
            <Chip className="bg-panel text-muted font-mono">{filteredShorts.length} video</Chip>
            <Button variant="soft" disabled={refreshing} onClick={handleRefreshNow} className="px-3.5 py-1.5 text-xs">
              <IconSync size={14} />
              {refreshing ? "Menyegarkan…" : "Segarkan Sekarang"}
            </Button>
          </div>
        </div>

        {/* Filter Materi */}
        <div className="flex flex-wrap gap-2">
          {materiList.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMateriFilter(m)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
                materiFilter === m
                  ? "bg-cobalt text-white"
                  : "border border-line bg-surface text-muted hover:text-ink",
              )}
            >
              {m}
            </button>
          ))}
        </div>

        {/* Grid Video Pendek (>=15 kartu) */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredShorts.map((video, idx) => {
            const targetUrl = video.url || `https://www.youtube.com/watch?v=${SAMPLE_VIDEO_IDS[idx % SAMPLE_VIDEO_IDS.length]}`;
            return (
              <motion.article
                key={video.id}
                initial={{ y: 10 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.28, delay: Math.min(idx * 0.02, 0.25), ease: EASE }}
                className="flex flex-col justify-between overflow-hidden rounded-[22px] border border-line bg-surface"
              >
                {/* Solid Tile Atas */}
                <div className={cn("flex h-28 flex-col justify-between p-4 text-white", toneBg[video.tone] ?? "bg-cobalt")}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#111318] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                      {video.platform}
                    </span>
                    <span className="truncate rounded-md bg-[#111318] px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
                      {video.duration}
                    </span>
                  </div>
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-[#111318] text-white">
                    <IconPlay size={14} />
                  </span>
                </div>

                {/* Isi Kartu */}
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <Chip className={cn("mb-2", toneSoft[video.tone] ?? "bg-cobalt-soft", toneText[video.tone] ?? "text-cobalt")}>
                      {video.materi}
                    </Chip>
                    <h3 className="text-sm font-bold leading-snug text-ink">{video.title}</h3>
                    {video.channel && (
                      <p className="mt-1 font-mono text-[11px] text-muted">{video.channel}</p>
                    )}
                  </div>

                  <Link
                    href={`/uji?url=${encodeURIComponent(targetUrl)}`}
                    className="mt-4 inline-flex items-center justify-between rounded-full border border-line bg-panel px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-cobalt hover:bg-cobalt hover:text-white"
                  >
                    <span>Uji pemahaman</span>
                    <IconArrowRight size={14} />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Bagian 2 & 3 Asimetris: Saran Playlist YouTube (5) + Tech & AI News (7) */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Saran Playlist YouTube */}
        <div className="space-y-4 lg:col-span-5">
          <SectionTitle
            kicker="Jadwal acak sesuai level %"
            title="Saran Playlist YouTube"
            right={<Chip className="bg-amber-soft text-amber font-mono">Otomatis</Chip>}
          />

          <div className="space-y-3">
            {playlists.map((pl) => (
              <Card key={pl.id} className="space-y-3 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Chip className="bg-cobalt-soft text-cobalt">{pl.materi}</Chip>
                    <Chip className="bg-panel text-muted">{pl.level}</Chip>
                  </div>
                  <span className="font-mono text-[11px] text-amber">Ditemukan pukul {pl.foundAt}</span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-ink">{pl.title}</h3>
                  <p className="mt-0.5 text-xs text-muted">
                    {pl.channel} · {pl.videos} video · Cocok {pl.matchPercent}% dengan levelmu
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <a
                    href={pl.url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-panel px-3.5 py-1.5 text-xs font-semibold text-ink hover:bg-panel-strong"
                  >
                    Buka Playlist ↗
                  </a>
                  <Link
                    href={`/uji?url=${encodeURIComponent("https://www.youtube.com/watch?v=rfscVS0vtbw")}`}
                    className="rounded-full bg-cobalt px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-cobalt-dark"
                  >
                    Uji di Ruang Uji
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Tech & AI News */}
        <div className="space-y-4 lg:col-span-7">
          <SectionTitle
            kicker="Ringkasan AI"
            title="Tech & AI News"
            right={
              <Chip className="gap-1.5 bg-emerald-soft text-emerald font-mono">
                <IconClock size={12} />
                Jadwal: 07:00 &amp; 19:00
              </Chip>
            }
          />

          <div className="flex flex-wrap gap-2">
            {(
              [
                ["semua", "Semua"],
                ["materi", "Materi"],
                ["ai", "AI"],
                ["teknologi", "Teknologi"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setNewsFilter(key)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
                  newsFilter === key
                    ? "bg-cobalt text-white"
                    : "border border-line bg-surface text-muted hover:text-ink",
                )}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {filteredNews.map((item) => (
              <Card key={item.id} className="p-4">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Chip
                      className={cn(
                        item.tag === "ai"
                          ? "bg-amber-soft text-amber"
                          : item.tag === "materi"
                            ? "bg-cobalt-soft text-cobalt"
                            : "bg-emerald-soft text-emerald",
                      )}
                    >
                      {item.tag === "ai" ? "AI" : item.tag === "materi" ? item.materi ?? "Materi" : "Teknologi"}
                    </Chip>
                    <span className="text-xs font-semibold text-muted">{item.source}</span>
                  </div>
                  <span className="font-mono text-[11px] text-muted">Edisi {item.time}</span>
                </div>
                {item.url ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block text-base font-bold leading-snug text-ink transition-colors hover:text-cobalt"
                  >
                    {item.title} ↗
                  </a>
                ) : (
                  <h3 className="text-base font-bold leading-snug text-ink">{item.title}</h3>
                )}
                <p className="mt-1.5 text-xs leading-relaxed text-muted">{item.summary}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

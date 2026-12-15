import { detectPlatform, youtubeId, type Platform } from "./utils";

export interface VideoMetadata {
  url: string;
  platform: Platform;
  videoId: string | null;
  title: string;
  author: string | null;
  thumbnailUrl: string | null;
  hasTranscript: boolean;
  notes: string;
}

/**
 * Adapter platform video:
 * - YouTube: mengambil judul & channel via oEmbed resmi (dengan timeout aman).
 * - Instagram / TikTok: stub aman yang menyarankan Rencana B (catatan manual).
 */
export async function extractVideoMetadata(url: string, manualNotes = ""): Promise<VideoMetadata> {
  const cleanUrl = url.trim();
  const cleanNotes = manualNotes.trim();
  const platform = detectPlatform(cleanUrl);
  const ytId = platform === "youtube" ? youtubeId(cleanUrl) : null;

  if (platform === "youtube" && cleanUrl) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 3500);
      const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(cleanUrl)}&format=json`;
      const res = await fetch(oembedUrl, {
        signal: controller.signal,
        headers: { Accept: "application/json" },
        cache: "no-store",
      });
      clearTimeout(timer);

      if (res.ok) {
        const data = (await res.json()) as {
          title?: string;
          author_name?: string;
          thumbnail_url?: string;
        };
        return {
          url: cleanUrl,
          platform,
          videoId: ytId,
          title: data.title?.trim() || fallbackTitle(cleanUrl, cleanNotes, platform),
          author: data.author_name?.trim() || null,
          thumbnailUrl: data.thumbnail_url || (ytId ? `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg` : null),
          hasTranscript: Boolean(cleanNotes),
          notes: cleanNotes,
        };
      }
    } catch {
      // Fall through ke fallback aman saat offline / oEmbed timeout
    }
  }

  return {
    url: cleanUrl,
    platform,
    videoId: ytId,
    title: fallbackTitle(cleanUrl, cleanNotes, platform),
    author: platform === "youtube" ? "YouTube Creator" : platform === "instagram" ? "Instagram Reels" : platform === "tiktok" ? "TikTok Creator" : null,
    thumbnailUrl: ytId ? `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg` : null,
    hasTranscript: Boolean(cleanNotes),
    notes: cleanNotes,
  };
}

function fallbackTitle(url: string, notes: string, platform: Platform): string {
  if (notes) {
    const firstLine = notes.split(/\r?\n/).find((l) => l.trim().length > 4)?.trim();
    if (firstLine) {
      return firstLine.length > 72 ? `${firstLine.slice(0, 69)}…` : firstLine;
    }
  }
  if (url.includes("rfscVS0vtbw")) return "Learn Python - Full Course & Automasi Linux";
  if (url.includes("kqtD5dpn9C8")) return "Python untuk Pemula dalam 1 Jam";
  if (url.includes("wBp0Rb-ZJak")) return "Linux Command Line & Shell Scripting";
  if (url.includes("W6NZfCO5SIk")) return "JavaScript Fundamentals & Event Loop";
  if (url.includes("HXV3zeQKqGY")) return "SQL Relasional: JOIN, Indeks, & Agregasi";
  if (url.includes("RGOj5yH7evk")) return "Git & GitHub Workflow Modern";
  if (platform === "instagram") return "Video Reels (Catatan Rencana B)";
  if (platform === "tiktok") return "Video TikTok (Catatan Rencana B)";
  return "Video Tutorial Pemrograman";
}

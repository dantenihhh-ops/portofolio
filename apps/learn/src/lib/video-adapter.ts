import { detectPlatform, youtubeId, type Platform } from "./utils";

export type TranscriptSource = "youtube-captions" | "manual" | "none";

export interface VideoMetadata {
  url: string;
  platform: Platform;
  videoId: string | null;
  title: string;
  author: string | null;
  thumbnailUrl: string | null;
  hasTranscript: boolean;
  notes: string;
  transcript: string | null;
  transcriptSource: TranscriptSource;
  transcriptLang?: string;
  transcriptChars: number;
}

const MAX_TRANSCRIPT_CHARS = 8000;

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, "&")
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, dec: string) => {
      const code = Number(dec);
      return Number.isFinite(code) ? String.fromCharCode(code) : "";
    })
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex: string) => {
      const code = parseInt(hex, 16);
      return Number.isFinite(code) ? String.fromCharCode(code) : "";
    });
}

function extractCaptionTracksJson(html: string): string | null {
  const marker = '"captionTracks":';
  const markerIdx = html.indexOf(marker);
  if (markerIdx === -1) return null;

  const startIdx = html.indexOf("[", markerIdx + marker.length);
  if (startIdx === -1) return null;

  let depth = 0;
  let inString = false;
  let escaped = false;

  for (let i = startIdx; i < html.length; i++) {
    const ch = html[i];
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === "\\") {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }

    if (ch === '"') {
      inString = true;
    } else if (ch === "[") {
      depth += 1;
    } else if (ch === "]") {
      depth -= 1;
      if (depth === 0) {
        return html.slice(startIdx, i + 1);
      }
    }
  }

  return null;
}

interface CaptionTrack {
  baseUrl?: string;
  languageCode?: string;
}

/**
 * Mengambil subtitle/transkrip otomatis dari halaman watch YouTube (tanpa API key).
 * Memprioritaskan Bahasa Indonesia (id), lalu Inggris (en), lalu track pertama.
 */
export async function fetchYouTubeTranscript(videoId: string): Promise<{ text: string; lang: string } | null> {
  if (!videoId) return null;

  try {
    const watchController = new AbortController();
    const watchTimer = setTimeout(() => watchController.abort(), 6000);
    const watchRes = await fetch(`https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`, {
      signal: watchController.signal,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
        "Accept-Language": "id,en-US;q=0.9,en;q=0.8",
      },
      cache: "no-store",
    });
    clearTimeout(watchTimer);

    if (!watchRes.ok) return null;
    const html = await watchRes.text();

    const tracksRaw = extractCaptionTracksJson(html);
    if (!tracksRaw) return null;

    const tracks = JSON.parse(tracksRaw) as CaptionTrack[];
    if (!Array.isArray(tracks) || tracks.length === 0) return null;

    const validTracks = tracks.filter((t) => typeof t.baseUrl === "string" && t.baseUrl.startsWith("http"));
    if (validTracks.length === 0) return null;

    const chosen =
      validTracks.find((t) => (t.languageCode ?? "").toLowerCase() === "id") ??
      validTracks.find((t) => (t.languageCode ?? "").toLowerCase().startsWith("id")) ??
      validTracks.find((t) => (t.languageCode ?? "").toLowerCase() === "en") ??
      validTracks.find((t) => (t.languageCode ?? "").toLowerCase().startsWith("en")) ??
      validTracks[0];

    if (!chosen?.baseUrl) return null;

    const captionController = new AbortController();
    const captionTimer = setTimeout(() => captionController.abort(), 6000);
    const captionRes = await fetch(chosen.baseUrl, {
      signal: captionController.signal,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
        "Accept-Language": "id,en-US;q=0.9,en;q=0.8",
      },
      cache: "no-store",
    });
    clearTimeout(captionTimer);

    if (!captionRes.ok) return null;
    const xml = await captionRes.text();

    // Ambil isi teks dari tag <text ...>...</text> atau strip semua tag XML
    const textMatches = Array.from(xml.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/gi)).map((m) => m[1] ?? "");
    const rawJoined =
      textMatches.length > 0 ? textMatches.join(" ") : xml.replace(/<[^>]+>/g, " ");

    // Decode double-encoded entities jika ada, lalu rapikan whitespace
    const normalized = decodeHtmlEntities(decodeHtmlEntities(rawJoined))
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    if (!normalized) return null;

    const capped = normalized.slice(0, MAX_TRANSCRIPT_CHARS);
    return {
      text: capped,
      lang: chosen.languageCode || "auto",
    };
  } catch {
    return null;
  }
}

/**
 * Adapter platform video:
 * - YouTube: mengambil judul & channel via oEmbed resmi + transkrip subtitle otomatis.
 * - Instagram / TikTok: stub aman yang menyarankan Rencana B (catatan manual).
 */
export async function extractVideoMetadata(url: string, manualNotes = ""): Promise<VideoMetadata> {
  const cleanUrl = url.trim();
  const cleanNotes = manualNotes.trim();
  const platform = detectPlatform(cleanUrl);
  const ytId = platform === "youtube" ? youtubeId(cleanUrl) : null;

  let title = fallbackTitle(cleanUrl, cleanNotes, platform);
  let author: string | null =
    platform === "youtube"
      ? "YouTube Creator"
      : platform === "instagram"
        ? "Instagram Reels"
        : platform === "tiktok"
          ? "TikTok Creator"
          : null;
  let thumbnailUrl: string | null = ytId ? `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg` : null;
  let autoTranscript: { text: string; lang: string } | null = null;

  if (platform === "youtube" && cleanUrl) {
    const oembedPromise = (async () => {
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
        if (!res.ok) return null;
        return (await res.json()) as {
          title?: string;
          author_name?: string;
          thumbnail_url?: string;
        };
      } catch {
        return null;
      }
    })();

    const transcriptPromise = ytId ? fetchYouTubeTranscript(ytId) : Promise.resolve(null);

    const [oembedData, ytTranscript] = await Promise.all([oembedPromise, transcriptPromise]);

    if (oembedData) {
      title = oembedData.title?.trim() || title;
      author = oembedData.author_name?.trim() || author;
      thumbnailUrl = oembedData.thumbnail_url || thumbnailUrl;
    }
    autoTranscript = ytTranscript;
  }

  let transcript: string | null = null;
  let transcriptSource: TranscriptSource = "none";
  let transcriptLang: string | undefined = undefined;

  if (cleanNotes) {
    transcriptSource = "manual";
    if (autoTranscript?.text) {
      transcript = `${cleanNotes}\n\n[Transkrip YouTube (${autoTranscript.lang})]: ${autoTranscript.text}`.slice(
        0,
        MAX_TRANSCRIPT_CHARS,
      );
      transcriptLang = autoTranscript.lang;
    } else {
      transcript = cleanNotes.slice(0, MAX_TRANSCRIPT_CHARS);
    }
  } else if (autoTranscript?.text) {
    transcript = autoTranscript.text;
    transcriptSource = "youtube-captions";
    transcriptLang = autoTranscript.lang;
  }

  return {
    url: cleanUrl,
    platform,
    videoId: ytId,
    title,
    author,
    thumbnailUrl,
    hasTranscript: Boolean(transcript),
    notes: cleanNotes,
    transcript,
    transcriptSource,
    transcriptLang,
    transcriptChars: transcript ? transcript.length : 0,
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

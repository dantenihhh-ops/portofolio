export function cn(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

export const EASE = [0.16, 1, 0.3, 1] as const;

export type Platform = "youtube" | "instagram" | "tiktok" | "unknown";

export function detectPlatform(url: string): Platform {
  const u = url.toLowerCase();
  if (/youtube\.com|youtu\.be/.test(u)) return "youtube";
  if (/instagram\.com/.test(u)) return "instagram";
  if (/tiktok\.com/.test(u)) return "tiktok";
  return "unknown";
}

export function youtubeId(url: string): string | null {
  const m =
    url.match(/youtu\.be\/([A-Za-z0-9_-]{11})/) ||
    url.match(/[?&]v=([A-Za-z0-9_-]{11})/) ||
    url.match(/youtube\.com\/(?:embed|shorts|live)\/([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}

export const toneBg: Record<string, string> = {
  cobalt: "bg-cobalt",
  amber: "bg-amber",
  emerald: "bg-emerald",
  coral: "bg-coral",
};
export const toneText: Record<string, string> = {
  cobalt: "text-cobalt",
  amber: "text-amber",
  emerald: "text-emerald",
  coral: "text-coral",
};
export const toneSoft: Record<string, string> = {
  cobalt: "bg-cobalt-soft",
  amber: "bg-amber-soft",
  emerald: "bg-emerald-soft",
  coral: "bg-coral-soft",
};
export const toneHex: Record<string, string> = {
  cobalt: "#2F6FED",
  amber: "#E59A18",
  emerald: "#1F9D68",
  coral: "#E04F5F",
};

export function formatDate(iso: string) {
  const d = new Date(iso);
  const bulan = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  return `${d.getDate()} ${bulan[d.getMonth()]}`;
}

export function uid(prefix = "id") {
  return `${prefix}-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`;
}

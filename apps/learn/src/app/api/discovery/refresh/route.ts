import { NextResponse } from "next/server";
import { refreshDiscoveryFeed } from "@/lib/discovery-service";
import { getDiscoveryData } from "@/lib/data";

export async function POST() {
  try {
    const summary = await refreshDiscoveryFeed();
    const data = await getDiscoveryData();
    return NextResponse.json({
      ok: true,
      counts: summary,
      shortsCount: summary.shortsCount,
      playlistsCount: summary.playlistsCount,
      newsCount: summary.newsCount,
      liveSources: summary.liveSources,
      ...data,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Gagal menyegarkan Discovery" },
      { status: 500 },
    );
  }
}

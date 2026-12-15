import { NextResponse } from "next/server";
import { getDiscoveryData } from "@/lib/data";

export async function GET() {
  try {
    const data = await getDiscoveryData();
    return NextResponse.json({ ok: true, ...data });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Gagal memuat data Discovery" },
      { status: 500 },
    );
  }
}

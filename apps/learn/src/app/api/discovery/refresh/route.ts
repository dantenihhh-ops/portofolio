import { NextResponse } from "next/server";
import { refreshAllDiscovery } from "@/lib/discovery-service";
import { getDiscoveryData } from "@/lib/data";

export async function POST() {
  try {
    const counts = await refreshAllDiscovery();
    const data = await getDiscoveryData();
    return NextResponse.json({ ok: true, counts, ...data });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Gagal menyegarkan Discovery" },
      { status: 500 },
    );
  }
}

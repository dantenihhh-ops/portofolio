import { NextResponse } from "next/server";
import { pushAllToPortfolio } from "@/lib/sync";

export async function POST() {
  try {
    const result = await pushAllToPortfolio();
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Gagal menyinkronkan ke Portofolio" },
      { status: 500 },
    );
  }
}

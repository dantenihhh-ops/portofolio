import { NextResponse } from "next/server";
import { SYNC_HEADER } from "@eco/shared";

const PORTFOLIO_URL = (process.env.PORTFOLIO_URL || "http://127.0.0.1:3000").replace(/\/+$/, "");
const SYNC_SECRET = process.env.SYNC_SECRET || "dev-sync-secret-2026";

/**
 * Owner proxy: mengambil PDF CV live dari Website Portofolio menggunakan x-sync-secret
 * lalu meneruskannya langsung ke browser pemilik.
 */
export async function GET() {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    const res = await fetch(`${PORTFOLIO_URL}/api/cv`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        [SYNC_HEADER]: SYNC_SECRET,
      },
      body: JSON.stringify({ ownerBypass: true }),
      signal: controller.signal,
      cache: "no-store",
    });
    clearTimeout(timer);

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      return NextResponse.json(
        {
          ok: false,
          error: `Gagal mengambil CV dari Portofolio (HTTP ${res.status})${text ? `: ${text.slice(0, 120)}` : ""}`,
        },
        { status: res.status === 401 || res.status === 403 ? res.status : 502 },
      );
    }

    const pdfBuffer = await res.arrayBuffer();
    const contentType = res.headers.get("content-type") || "application/pdf";
    const disposition = res.headers.get("content-disposition") || 'attachment; filename="CV-Live.pdf"';

    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Disposition": disposition,
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Website Portofolio sedang offline atau tidak dapat dihubungi untuk generate CV." },
      { status: 503 },
    );
  }
}

import { NextResponse } from "next/server";
import { getRecentSyncLogs, syncGithubProjectsOnPortfolio } from "@/lib/sync";

export async function POST() {
  try {
    const result = await syncGithubProjectsOnPortfolio();
    const logs = await getRecentSyncLogs(15);
    return NextResponse.json({
      ok: result.ok,
      result,
      logs,
    });
  } catch (err) {
    const logs = await getRecentSyncLogs(15).catch(() => []);
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "Gagal menyinkronkan repo GitHub",
        logs,
      },
      { status: 500 },
    );
  }
}

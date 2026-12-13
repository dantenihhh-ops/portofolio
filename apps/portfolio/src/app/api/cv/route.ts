import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    await request.json().catch(() => null);
  } catch {
    // Abaikan body yang tidak valid; endpoint ini masih stub tahap frontend.
  }

  return NextResponse.json(
    {
      error: "Generator PDF akan diaktifkan di tahap backend",
    },
    { status: 501 }
  );
}

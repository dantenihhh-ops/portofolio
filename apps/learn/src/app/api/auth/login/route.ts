import { NextResponse } from "next/server";

// TODO(backend): validasi password pemilik (bcrypt) lalu set cookie JWT httpOnly.
export async function POST() {
  return NextResponse.json(
    { ok: false, message: "Auth aktif di tahap backend" },
    { status: 501 },
  );
}

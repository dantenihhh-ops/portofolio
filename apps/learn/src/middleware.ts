import { NextResponse, type NextRequest } from "next/server";

/**
 * Placeholder proteksi akses pemilik.
 * TODO(backend): verifikasi cookie JWT `learn_session` (httpOnly) di sini.
 * Jika tidak valid -> redirect ke /login. Untuk tahap frontend semua request diizinkan.
 */
export function middleware(_req: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api/auth).*)"],
};

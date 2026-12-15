import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { buildSessionCookie, isSecureRequest, signSessionToken } from "@/lib/auth";

const LoginSchema = z.object({
  password: z.string().min(1, "Kata sandi wajib diisi"),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = LoginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, message: parsed.error.issues[0]?.message ?? "Input tidak valid" },
        { status: 400 },
      );
    }

    const owner = await prisma.ownerProfile.findUnique({ where: { id: 1 } });
    if (!owner) {
      return NextResponse.json(
        { ok: false, message: "Profil pemilik belum di-seed. Jalankan `npm run db:seed -w @eco/learn`." },
        { status: 500 },
      );
    }

    const valid = await bcrypt.compare(parsed.data.password, owner.passwordHash);
    if (!valid) {
      return NextResponse.json({ ok: false, message: "Kata sandi pemilik salah." }, { status: 401 });
    }

    const token = await signSessionToken();
    const res = NextResponse.json({ ok: true, message: "Berhasil masuk." });
    res.cookies.set(buildSessionCookie(token, isSecureRequest(req)));
    return res;
  } catch {
    return NextResponse.json({ ok: false, message: "Permintaan login tidak valid." }, { status: 400 });
  }
}

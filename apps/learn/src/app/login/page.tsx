"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { IconEye, IconLock } from "@/components/icons";
import { Button, Field, inputCls } from "@/components/ui";
import { EASE } from "@/lib/utils";

export default function LoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) return;
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string };
      if (res.ok && data.ok) {
        const params = new URLSearchParams(window.location.search);
        const nextPath = params.get("next");
        const safeTarget = nextPath && nextPath.startsWith("/") && !nextPath.startsWith("//") ? nextPath : "/";
        router.replace(safeTarget);
        router.refresh();
        return;
      }
      setErrorMsg(data.message ?? "Kata sandi salah.");
    } catch {
      setErrorMsg("Gagal menghubungi server autentikasi lokal.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg text-ink">
      <div className="mx-auto grid min-h-screen max-w-[1180px] grid-cols-1 items-center gap-8 px-5 py-10 lg:grid-cols-12">
        {/* Kolom kiri asimetris: konteks ruang privat */}
        <motion.section
          initial={{ y: 16 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="flex flex-col justify-between gap-8 lg:col-span-7"
        >
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-[18px] rounded-br-[6px] bg-cobalt font-display text-2xl font-extrabold text-white">
              L
            </span>
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-muted">Website Learn</p>
              <p className="text-sm font-semibold text-ink">Ruang Belajar Pribadi</p>
            </div>
          </div>

          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber bg-amber-soft px-3.5 py-1 font-mono text-xs font-semibold text-amber">
              <IconLock size={14} />
              AKSES PEMILIK · PRIVAT
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.035em] sm:text-5xl">
              Verifikasi paham, bukan sekadar selesai nonton.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Halaman ini bersifat privat dan hanya digunakan oleh pemilik untuk menguji pemahaman dari video
              tutorial, melacak progres materi, serta menyinkronkan keahlian terpilih ke Website Portofolio.
            </p>
          </div>

          <div className="grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-[20px] border border-line bg-surface p-4">
              <p className="font-mono text-[11px] uppercase text-muted">Mode</p>
              <p className="mt-1 font-display text-lg font-bold text-ink">Pemilik Tunggal</p>
            </div>
            <div className="rounded-[20px] border border-line bg-surface p-4">
              <p className="font-mono text-[11px] uppercase text-muted">Indeks Pencarian</p>
              <p className="mt-1 font-display text-lg font-bold text-coral">Diblokir (noindex)</p>
            </div>
            <div className="rounded-[20px] border border-line bg-surface p-4">
              <p className="font-mono text-[11px] uppercase text-muted">Sinkronisasi</p>
              <p className="mt-1 font-display text-lg font-bold text-emerald">Ke Portofolio</p>
            </div>
          </div>
        </motion.section>

        {/* Kolom kanan: form login pemilik */}
        <motion.section
          initial={{ y: 20 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.38, ease: EASE }}
          className="lg:col-span-5"
        >
          <div className="rounded-[28px] rounded-tr-[12px] border border-line bg-surface p-6 sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Otentikasi</p>
                <h2 className="mt-0.5 text-2xl font-bold">Akses Pemilik</h2>
              </div>
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-cobalt-soft text-cobalt">
                <IconLock size={20} />
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <Field
                label="Kata Sandi Pemilik"
                hint="Tidak ada pendaftaran publik. Hanya satu akun pemilik yang diizinkan."
              >
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan kata sandi pemilik…"
                    autoComplete="current-password"
                    className={`${inputCls} pr-11`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-muted hover:bg-panel hover:text-ink"
                  >
                    <IconEye size={17} />
                  </button>
                </div>
              </Field>

              <Button type="submit" variant="primary" disabled={loading || !password.trim()} className="w-full py-3">
                {loading ? "Memeriksa akses…" : "Masuk ke Ruang Belajar"}
              </Button>
            </form>

            {errorMsg && (
              <motion.div
                initial={{ y: 8 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.25, ease: EASE }}
                role="alert"
                className="mt-4 rounded-2xl border border-coral bg-coral-soft p-4 text-sm text-ink"
              >
                <p className="font-mono text-xs font-semibold text-coral">AKSES DITOLAK</p>
                <p className="mt-1 text-sm text-ink">{errorMsg}</p>
              </motion.div>
            )}

            <div className="mt-6 rounded-2xl border border-line bg-panel p-4 text-xs text-muted">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink">Info Pengembangan Lokal</p>
              <p className="mt-1 leading-relaxed">
                Kata sandi awal dari <code className="font-mono text-ink">.env</code> (<code>OWNER_PASSWORD</code>)
                adalah <code className="font-mono font-bold text-cobalt">learn123</code>. Ganti sebelum produksi.
              </p>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}

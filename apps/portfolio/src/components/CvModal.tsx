"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { formatDateTimeID } from "@/lib/format";
import { ArrowDownIcon, CloseIcon, LockIcon } from "./Icons";

interface CvModalProps {
  open: boolean;
  lastUpdatedAt: string;
  onClose: () => void;
}

export function CvModal({ open, lastUpdatedAt, onClose }: CvModalProps) {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const requestCv = async (mode: "private" | "public") => {
    setLoading(true);
    setNotice(null);
    try {
      const payload =
        mode === "private"
          ? { mode: "private" as const, code: code.trim() }
          : { mode: "public" as const };

      const res = await fetch("/api/cv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as {
          error?: string;
        } | null;
        setNotice({
          type: "error",
          text: data?.error ?? "Gagal memproses permintaan CV PDF.",
        });
        return;
      }

      const blob = await res.blob();
      const disposition = res.headers.get("Content-Disposition") ?? "";
      const match = /filename="([^"]+)"/i.exec(disposition);
      const filename = match?.[1] ?? "CV-Portofolio.pdf";

      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = filename;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);

      setNotice({
        type: "success",
        text:
          mode === "private"
            ? "CV PDF lengkap (dengan data privat) berhasil diunduh."
            : "CV PDF versi publik berhasil diunduh.",
      });
    } catch {
      setNotice({
        type: "error",
        text: "Gagal menghubungi server generator CV.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void requestCv("private");
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          style={{ backgroundColor: "var(--modal-backdrop)" }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="shape-card w-full max-w-lg p-6 sm:p-8"
            style={{
              backgroundColor: "var(--surface)",
              border: "2px solid var(--accent)",
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="cv-modal-title"
                  className="font-display heading-tight text-3xl sm:text-4xl"
                  style={{ color: "var(--text)" }}
                >
                  Unduh CV Live (PDF)
                </h2>
                <p
                  className="font-mono-tech mt-1.5 text-xs"
                  style={{ color: "var(--muted)" }}
                >
                  Terakhir portofolio berubah:{" "}
                  <strong style={{ color: "var(--text)" }}>
                    {formatDateTimeID(lastUpdatedAt)}
                  </strong>
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup modal unduh CV"
                className="shape-pill flex h-10 w-10 shrink-0 items-center justify-center"
                style={{
                  backgroundColor: "var(--surface-2)",
                  color: "var(--text)",
                }}
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            {/* Privacy Explanation */}
            <div
              className="shape-card-alt mt-5 flex gap-3.5 p-4"
              style={{ backgroundColor: "var(--surface-2)" }}
            >
              <LockIcon
                className="mt-0.5 h-5 w-5 shrink-0"
                style={{ color: "var(--accent)" }}
              />
              <p
                className="text-xs leading-relaxed sm:text-sm"
                style={{ color: "var(--text)" }}
              >
                Data sensitif (<strong>Tanggal Lahir</strong>,{" "}
                <strong>Alamat</strong>, <strong>Nomor HP</strong>, dan{" "}
                <strong>Email Pribadi</strong>) bersifat privat dan tidak pernah
                dipublikasikan di halaman web. Masukkan kode akses untuk
                menyertakan data lengkap pada PDF, atau pilih versi publik.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="cv-access-code"
                  className="font-mono-tech mb-2 block text-xs font-bold uppercase tracking-wider"
                  style={{ color: "var(--muted)" }}
                >
                  Kode Akses / PIN Privat
                </label>
                <input
                  id="cv-access-code"
                  type="password"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="Masukkan kode akses privat"
                  autoComplete="off"
                  className="shape-btn w-full px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                  style={{
                    backgroundColor: "var(--bg)",
                    color: "var(--text)",
                    border: "2px solid var(--line)",
                  }}
                />
              </div>

              {notice && (
                <div
                  role="status"
                  className="shape-btn p-3.5 text-xs font-medium leading-relaxed sm:text-sm"
                  style={{
                    backgroundColor:
                      notice.type === "error"
                        ? "#960F14"
                        : "#1E5E3A",
                    color: "#FFFFFF",
                    border: "1px solid var(--line)",
                  }}
                >
                  {notice.text}
                </div>
              )}

              <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                <button
                  type="submit"
                  disabled={loading}
                  className="shape-btn inline-flex flex-1 items-center justify-center gap-2 px-5 py-3 text-sm font-semibold disabled:opacity-50"
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "var(--accent-fg)",
                  }}
                >
                  <span>
                    {loading
                      ? "Memproses..."
                      : "Verifikasi & Generate CV PDF"}
                  </span>
                  <ArrowDownIcon className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  disabled={loading}
                  onClick={() => void requestCv("public")}
                  className="shape-btn inline-flex items-center justify-center px-5 py-3 text-sm font-semibold disabled:opacity-50"
                  style={{
                    backgroundColor: "var(--surface-2)",
                    color: "var(--text)",
                    border: "1px solid var(--line)",
                  }}
                >
                  Unduh versi publik
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

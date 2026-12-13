"use client";

import { AnimatePresence, motion } from "framer-motion";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { cn, EASE } from "@/lib/utils";
import { IconClose } from "./icons";

/* ---------- Button ---------- */
type BtnVariant = "primary" | "ghost" | "amber" | "danger" | "soft" | "emerald";
const variantCls: Record<BtnVariant, string> = {
  primary: "bg-cobalt text-white hover:bg-cobalt-dark",
  amber: "bg-amber text-[#1b1305] hover:bg-amber-dark",
  emerald: "bg-emerald text-white hover:bg-emerald-dark",
  danger: "bg-coral text-white hover:bg-coral-dark",
  ghost: "bg-transparent text-ink border border-line hover:bg-panel",
  soft: "bg-panel text-ink hover:bg-panel-strong",
};

export function Button({
  variant = "primary",
  className,
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: BtnVariant }) {
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 420, damping: 22 }}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50",
        variantCls[variant],
        className,
      )}
      {...(rest as React.ComponentProps<typeof motion.button>)}
    >
      {children}
    </motion.button>
  );
}

/* ---------- Switch ---------- */
export function Switch({
  checked,
  onChange,
  label,
  tone = "emerald",
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label?: string;
  tone?: "emerald" | "cobalt";
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border-2 transition-colors duration-200",
        checked ? (tone === "emerald" ? "border-emerald bg-emerald" : "border-cobalt bg-cobalt") : "border-line bg-panel-strong",
      )}
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className={cn("block h-4 w-4 rounded-full bg-white", checked ? "ml-[22px]" : "ml-[3px]")}
      />
    </button>
  );
}

/* ---------- Card ---------- */
export function Card({ className, children, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("rounded-[24px] border border-line bg-surface p-5", className)} {...rest}>
      {children}
    </div>
  );
}

export function Chip({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold", className)}>
      {children}
    </span>
  );
}

/* ---------- Field ---------- */
export const inputCls =
  "w-full rounded-2xl border border-line bg-bg px-4 py-2.5 text-sm text-ink placeholder:text-muted outline-none transition-colors duration-200 focus:border-cobalt";

export function Field({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-muted">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-[11px] text-muted">{hint}</span>}
    </label>
  );
}

/* ---------- Modal ---------- */
export function Modal({
  open,
  onClose,
  title,
  children,
  width = "max-w-lg",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  width?: string;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center bg-[#07080b] p-3 sm:items-center"
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className={cn("w-full rounded-[28px] rounded-tr-[12px] border border-line bg-surface p-6", width)}
            initial={{ y: 40, scale: 0.97 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 24, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <h2 className="text-xl font-bold">{title}</h2>
              <button onClick={onClose} aria-label="Tutup" className="rounded-full bg-panel p-2 text-muted hover:text-ink">
                <IconClose size={16} />
              </button>
            </div>
            <div className="scroll-thin max-h-[72vh] overflow-y-auto pr-1">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = "Hapus",
  onConfirm,
  onClose,
}: {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onClose: () => void;
}) {
  return (
    <Modal open={open} onClose={onClose} title={title} width="max-w-sm">
      <p className="text-sm text-muted">{message}</p>
      <div className="mt-6 flex justify-end gap-2">
        <Button variant="ghost" onClick={onClose}>
          Batal
        </Button>
        <Button
          variant="danger"
          onClick={() => {
            onConfirm();
            onClose();
          }}
        >
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  );
}

/* ---------- Toast ---------- */
type Toast = { id: number; text: string; tone: "cobalt" | "amber" | "emerald" | "coral" };
const ToastCtx = createContext<(text: string, tone?: Toast["tone"]) => void>(() => {});
export const useToast = () => useContext(ToastCtx);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const n = useRef(0);
  const push = useCallback((text: string, tone: Toast["tone"] = "cobalt") => {
    const id = ++n.current;
    setToasts((t) => [...t, { id, text, tone }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);
  const bar: Record<Toast["tone"], string> = {
    cobalt: "bg-cobalt",
    amber: "bg-amber",
    emerald: "bg-emerald",
    coral: "bg-coral",
  };
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="pointer-events-none fixed left-1/2 top-4 z-[100] flex w-[min(92vw,380px)] -translate-x-1/2 flex-col gap-2">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              layout
              initial={{ y: -24, scale: 0.95 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: -16, scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", stiffness: 380, damping: 26 }}
              className="pointer-events-auto flex items-stretch overflow-hidden rounded-2xl border border-line bg-panel text-sm text-ink"
              role="status"
            >
              <span className={cn("w-1.5", bar[t.tone])} />
              <span className="px-4 py-3">{t.text}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastCtx.Provider>
  );
}

/* ---------- Typing indicator: tiga batang berdenyut (bukan spinner) ---------- */
export function TypingBars() {
  const colors = ["bg-cobalt", "bg-amber", "bg-emerald"];
  return (
    <span className="inline-flex h-5 items-end gap-1" aria-label="AI sedang mengetik">
      {colors.map((c, i) => (
        <motion.span
          key={c}
          className={cn("block w-1.5 rounded-full", c)}
          animate={{ height: [6, 18, 6] }}
          transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.12, ease: [0.87, 0, 0.13, 1] }}
        />
      ))}
    </span>
  );
}

/* ---------- Section header ---------- */
export function SectionTitle({ title, kicker, right }: { title: string; kicker?: string; right?: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-3">
      <div>
        {kicker && <p className="font-mono text-[11px] uppercase tracking-wider text-muted">{kicker}</p>}
        <h2 className="text-lg font-bold">{title}</h2>
      </div>
      {right}
    </div>
  );
}

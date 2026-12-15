"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Materi } from "@/lib/types";

export type MateriInput = Pick<Materi, "name" | "level" | "description" | "showInPortfolio" | "logoUrl">;

interface MateriStore {
  materi: Materi[];
  refresh: () => Promise<void>;
  add: (input: MateriInput) => Promise<void>;
  update: (id: string, patch: Partial<Materi>) => Promise<void>;
  remove: (id: string) => Promise<void>;
}

const Ctx = createContext<MateriStore | null>(null);

export function MateriProvider({ initial, children }: { initial: Materi[]; children: React.ReactNode }) {
  const [materi, setMateri] = useState<Materi[]>(initial);

  const refresh = useCallback(async () => {
    try {
      const res = await fetch("/api/materi", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as { ok?: boolean; materi?: Materi[] };
      if (data.ok && Array.isArray(data.materi)) {
        setMateri(data.materi);
      }
    } catch {
      // biarkan state terakhir tetap tampil
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const add = useCallback(async (input: MateriInput) => {
    const res = await fetch("/api/materi", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    if (!res.ok) return;
    const data = (await res.json()) as { ok?: boolean; materi?: Materi };
    if (data.ok && data.materi) {
      setMateri((list) => [...list, data.materi!]);
    }
  }, []);

  const update = useCallback(async (id: string, patch: Partial<Materi>) => {
    // Optimistic update lalu sinkron dengan respons server
    setMateri((list) => list.map((m) => (m.id === id ? { ...m, ...patch, updatedAt: new Date().toISOString() } : m)));
    const res = await fetch(`/api/materi/${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (!res.ok) {
      await refresh();
      return;
    }
    const data = (await res.json()) as { ok?: boolean; materi?: Materi };
    if (data.ok && data.materi) {
      setMateri((list) => list.map((m) => (m.id === id ? data.materi! : m)));
    }
  }, [refresh]);

  const remove = useCallback(async (id: string) => {
    setMateri((list) => list.filter((m) => m.id !== id));
    const res = await fetch(`/api/materi/${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (!res.ok) {
      await refresh();
    }
  }, [refresh]);

  const value = useMemo(() => ({ materi, refresh, add, update, remove }), [materi, refresh, add, update, remove]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useMateri() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useMateri harus di dalam MateriProvider");
  return v;
}

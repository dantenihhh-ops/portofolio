"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { Materi } from "@/lib/types";
import { uid } from "@/lib/utils";

export type MateriInput = Pick<Materi, "name" | "level" | "description" | "showInPortfolio" | "logoUrl">;

interface MateriStore {
  materi: Materi[];
  add: (input: MateriInput) => void;
  update: (id: string, patch: Partial<Materi>) => void;
  remove: (id: string) => void;
}

const Ctx = createContext<MateriStore | null>(null);

const tones: Materi["tone"][] = ["cobalt", "amber", "emerald", "coral"];

/** State materi di client. TODO(backend): ganti aksi dengan server actions / API Prisma. */
export function MateriProvider({ initial, children }: { initial: Materi[]; children: React.ReactNode }) {
  const [materi, setMateri] = useState<Materi[]>(initial);

  const add = useCallback((input: MateriInput) => {
    setMateri((list) => [
      ...list,
      {
        ...input,
        id: uid("m"),
        slug: input.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
        percent: 0,
        sessions: 0,
        lastDelta: 0,
        updatedAt: new Date().toISOString(),
        order: list.length + 1,
        weakPoints: [],
        tone: tones[list.length % tones.length],
      },
    ]);
  }, []);

  const update = useCallback((id: string, patch: Partial<Materi>) => {
    setMateri((list) => list.map((m) => (m.id === id ? { ...m, ...patch, updatedAt: new Date().toISOString() } : m)));
  }, []);

  const remove = useCallback((id: string) => {
    setMateri((list) => list.filter((m) => m.id !== id));
  }, []);

  const value = useMemo(() => ({ materi, add, update, remove }), [materi, add, update, remove]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useMateri() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useMateri harus di dalam MateriProvider");
  return v;
}

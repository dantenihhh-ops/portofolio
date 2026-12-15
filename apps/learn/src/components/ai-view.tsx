"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { IconChat, IconPlus, IconSend, IconSpark, IconTrash } from "@/components/icons";
import { Button, Chip, inputCls, TypingBars } from "@/components/ui";
import type { ChatMessage, Conversation } from "@/lib/types";
import { cn, EASE, uid } from "@/lib/utils";

interface AiViewProps {
  initialConversations: Conversation[];
  suggestions: string[];
  providerLabel: string;
}

/** Merender teks balasan AI termasuk blok kode ```lang ... ``` dengan latar terminal solid. */
function MessageContent({ content }: { content: string }) {
  const parts = content.split(/(```[\s\S]*?```)/g);
  return (
    <div className="space-y-2.5 text-sm leading-relaxed">
      {parts.map((part, i) => {
        if (part.startsWith("```") && part.endsWith("```")) {
          const inner = part.slice(3, -3).trim();
          const firstNewline = inner.indexOf("\n");
          const lang = firstNewline !== -1 ? inner.slice(0, firstNewline).trim() : "code";
          const code = firstNewline !== -1 ? inner.slice(firstNewline + 1) : inner;
          return (
            <div key={i} className="overflow-hidden rounded-2xl border border-line bg-terminal">
              <div className="flex items-center justify-between border-b border-line bg-[#14171d] px-3.5 py-1.5">
                <span className="font-mono text-[10px] uppercase text-muted">{lang || "code"}</span>
                <span className="font-mono text-[10px] text-term-green">mono</span>
              </div>
              <pre className="scroll-thin overflow-x-auto p-3.5 font-mono text-xs leading-relaxed text-term-text">
                <code>{code}</code>
              </pre>
            </div>
          );
        }
        if (!part.trim()) return null;
        return (
          <p key={i} className="whitespace-pre-line">
            {part.trim()}
          </p>
        );
      })}
    </div>
  );
}

export function AiView({ initialConversations, suggestions, providerLabel }: AiViewProps) {
  const [conversations, setConversations] = useState<Conversation[]>(initialConversations);
  const [activeId, setActiveId] = useState<string>(initialConversations[0]?.id ?? "");
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const activeConv = conversations.find((c) => c.id === activeId) ?? conversations[0];

  const createConversation = async () => {
    try {
      const res = await fetch("/api/ai/threads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: "Percakapan baru" }),
      });
      const data = (await res.json()) as { ok?: boolean; thread?: Conversation };
      if (res.ok && data.ok && data.thread) {
        setConversations((prev) => [data.thread!, ...prev]);
        setActiveId(data.thread.id);
      }
    } catch {
      // ignore network error
    }
  };

  const deleteConversation = async (id: string) => {
    setConversations((prev) => {
      const next = prev.filter((c) => c.id !== id);
      if (activeId === id) {
        setActiveId(next[0]?.id ?? "");
      }
      return next;
    });
    try {
      await fetch(`/api/ai/threads?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    } catch {
      // ignore
    }
  };

  const sendMessage = async (text: string) => {
    const clean = text.trim();
    if (!clean || typing) return;

    const targetId = activeConv?.id;
    const tempUserId = uid("u");
    const userMsg: ChatMessage = { id: tempUserId, role: "user", content: clean };

    if (targetId) {
      setConversations((prev) =>
        prev.map((c) =>
          c.id === targetId
            ? {
                ...c,
                title: c.title === "Percakapan baru" ? clean.slice(0, 38) : c.title,
                updated: "Baru saja",
                messages: [...c.messages, userMsg],
              }
            : c,
        ),
      );
    }
    setInput("");
    setTyping(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ threadId: targetId, message: clean }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        threadId?: string;
        title?: string;
        userMessage?: ChatMessage;
        assistantMessage?: ChatMessage;
      };
      if (res.ok && data.ok && data.threadId && data.assistantMessage) {
        if (!targetId) {
          const fresh: Conversation = {
            id: data.threadId,
            title: data.title ?? clean.slice(0, 38),
            updated: "Baru saja",
            messages: [data.userMessage ?? userMsg, data.assistantMessage],
          };
          setConversations((prev) => [fresh, ...prev]);
          setActiveId(fresh.id);
        } else {
          setConversations((prev) =>
            prev.map((c) =>
              c.id === targetId
                ? {
                    ...c,
                    title: data.title ?? c.title,
                    updated: "Baru saja",
                    messages: [...c.messages, data.assistantMessage!],
                  }
                : c,
            ),
          );
        }
      }
    } finally {
      setTyping(false);
    }
  };

  return (
    <div className="grid min-h-[calc(100vh-170px)] grid-cols-1 gap-5 lg:grid-cols-12">
      {/* Sidebar Kiri: Daftar Percakapan */}
      <aside className="flex flex-col rounded-[24px] border border-line bg-surface p-4 lg:col-span-4 xl:col-span-3">
        <div className="mb-4 flex items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted">Riwayat</p>
            <h2 className="text-base font-bold">Percakapan</h2>
          </div>
          <Button variant="primary" onClick={createConversation} className="px-3 py-1.5 text-xs">
            <IconPlus size={14} />
            Baru
          </Button>
        </div>

        <div className="scroll-thin flex-1 space-y-2 overflow-y-auto pr-1">
          {conversations.map((conv) => {
            const active = conv.id === activeConv?.id;
            return (
              <div
                key={conv.id}
                className={cn(
                  "group flex items-center justify-between gap-2 rounded-2xl border px-3.5 py-3 transition-colors",
                  active
                    ? "border-cobalt bg-cobalt-soft text-ink"
                    : "border-line bg-bg text-muted hover:bg-panel hover:text-ink",
                )}
              >
                <button
                  type="button"
                  onClick={() => setActiveId(conv.id)}
                  className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                >
                  <IconChat size={15} className={cn("shrink-0", active ? "text-cobalt" : "text-muted")} />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-ink">{conv.title}</p>
                    <p className="font-mono text-[10px] text-muted">{conv.updated}</p>
                  </div>
                </button>
                {conversations.length > 1 && (
                  <button
                    type="button"
                    onClick={() => deleteConversation(conv.id)}
                    aria-label={`Hapus ${conv.title}`}
                    className="rounded-lg p-1 text-muted hover:bg-coral-soft hover:text-coral"
                  >
                    <IconTrash size={13} />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-4 rounded-2xl border border-line bg-panel p-3">
          <p className="font-mono text-[10px] uppercase tracking-wider text-muted">Provider Model</p>
          <p className="mt-0.5 text-xs font-bold text-ink">{providerLabel}</p>
        </div>
      </aside>

      {/* Area Chat Utama */}
      <section className="flex flex-col overflow-hidden rounded-[24px] border border-line bg-surface lg:col-span-8 xl:col-span-9">
        {/* Header Chat */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-panel px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-cobalt text-white">
              <IconSpark size={17} />
            </span>
            <div>
              <h2 className="text-sm font-bold text-ink">{activeConv?.title ?? "Area AI Umum"}</h2>
              <p className="text-[11px] text-muted">Terpisah dari tutor Ruang Uji · Bebas tanya topik apa saja</p>
            </div>
          </div>
          <Chip className="bg-cobalt-soft text-cobalt font-mono">{providerLabel}</Chip>
        </div>

        {/* Daftar Pesan */}
        <div className="scroll-thin flex-1 space-y-4 overflow-y-auto bg-bg p-5">
          {activeConv?.messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ y: 8 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
              className={cn(
                "max-w-[88%] rounded-[20px] px-4 py-3.5 sm:max-w-[78%]",
                msg.role === "user"
                  ? "ml-auto rounded-br-[6px] bg-cobalt text-white"
                  : "mr-auto rounded-bl-[6px] border border-line bg-surface text-ink",
              )}
            >
              <p
                className={cn(
                  "mb-1 font-mono text-[10px] font-bold uppercase tracking-wider",
                  msg.role === "user" ? "text-white" : "text-muted",
                )}
              >
                {msg.role === "user" ? "Kamu" : "AI Asisten"}
              </p>
              <MessageContent content={msg.content} />
            </motion.div>
          ))}

          {typing && (
            <div className="mr-auto inline-flex items-center gap-3 rounded-2xl rounded-bl-[6px] border border-line bg-surface px-4 py-3">
              <TypingBars />
              <span className="font-mono text-xs text-muted">Menyusun jawaban…</span>
            </div>
          )}
        </div>

        {/* Saran Prompt + Input */}
        <div className="border-t border-line bg-surface p-4">
          <div className="mb-3 flex flex-wrap gap-2">
            {suggestions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => sendMessage(s)}
                className="rounded-full border border-line bg-panel px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-cobalt hover:bg-cobalt-soft"
              >
                {s}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2.5"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tulis pertanyaan, minta penjelasan konsep, atau tempel potongan kode…"
              className={inputCls}
            />
            <Button type="submit" variant="primary" disabled={!input.trim() || typing} className="shrink-0 px-5">
              <IconSend size={16} />
              <span className="hidden sm:inline">Kirim</span>
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
}

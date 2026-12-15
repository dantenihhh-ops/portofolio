import OpenAI from "openai";
import type { Evaluation, ExamPackage, Materi, TopicMix } from "./types";
import type { VideoMetadata } from "./video-adapter";

const AI_BASE_URL = process.env.AI_BASE_URL || "https://openrouter.ai/api/v1";
const AI_API_KEY = process.env.AI_API_KEY?.trim() || "";
const AI_MODEL = process.env.AI_MODEL || "google/gemini-2.0-flash-001";

function getClient(): OpenAI | null {
  if (!AI_API_KEY) return null;
  return new OpenAI({
    apiKey: AI_API_KEY,
    baseURL: AI_BASE_URL,
  });
}

function parseJsonSafe<T>(raw: string): T | null {
  try {
    const cleaned = raw
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();
    return JSON.parse(cleaned) as T;
  } catch {
    return null;
  }
}

const TONE_MAP: Record<string, Materi["tone"]> = {
  python: "cobalt",
  linux: "emerald",
  matematika: "amber",
  javascript: "amber",
  typescript: "cobalt",
  sql: "coral",
  git: "emerald",
  docker: "cobalt",
};

function toneForName(name: string): Materi["tone"] {
  const lower = name.toLowerCase();
  for (const [k, tone] of Object.entries(TONE_MAP)) {
    if (lower.includes(k)) return tone;
  }
  return "cobalt";
}

function detectTopicMixLocal(
  text: string,
  allMateri: Pick<Materi, "id" | "name" | "slug" | "percent" | "tone">[],
  preferredMateriId?: string,
): { topicMix: TopicMix[]; recommendedMateriId: string; recommendedMateriName: string; difficulty: "Dasar" | "Menengah" | "Lanjut" } {
  const hay = text.toLowerCase();
  const scores: { materi: Pick<Materi, "id" | "name" | "slug" | "percent" | "tone">; score: number }[] = [];

  const keywordHints: Record<string, string[]> = {
    python: ["python", "pip", "pytest", "pandas", "fastapi", "django", "subprocess", "pathlib", "def "],
    linux: ["linux", "bash", "shell", "chmod", "chown", "cron", "systemd", "ubuntu", "terminal", "ssh", "grep"],
    javascript: ["javascript", "js", "node", "react", "next", "async", "promise", "event loop", "closure", "dom"],
    sql: ["sql", "postgres", "sqlite", "mysql", "join", "select", "group by", "index", "database"],
    git: ["git", "branch", "merge", "rebase", "commit", "pull request", "github", "stash"],
    matematika: ["matematika", "diskrit", "graf", "graph", "bfs", "dfs", "induksi", "logika", "himpunan"],
  };

  for (const m of allMateri) {
    let score = 0;
    if (hay.includes(m.name.toLowerCase()) || hay.includes(m.slug.toLowerCase())) {
      score += 5;
    }
    const hints = keywordHints[m.slug.toLowerCase()] ?? [];
    for (const h of hints) {
      if (hay.includes(h)) score += 2;
    }
    if (preferredMateriId && preferredMateriId !== "auto" && m.id === preferredMateriId) {
      score += 8;
    }
    if (score > 0) scores.push({ materi: m, score });
  }

  scores.sort((a, b) => b.score - a.score);

  if (scores.length === 0) {
    const fallback =
      allMateri.find((m) => m.id === preferredMateriId) ??
      allMateri[0] ?? { id: "default", name: "Python", slug: "python", percent: 40, tone: "cobalt" as const };
    return {
      topicMix: [{ name: fallback.name, percent: 100, tone: fallback.tone }],
      recommendedMateriId: fallback.id,
      recommendedMateriName: fallback.name,
      difficulty: "Menengah",
    };
  }

  const top = scores.slice(0, 2);
  const total = top.reduce((acc, s) => acc + s.score, 0);
  const mix: TopicMix[] =
    top.length === 1
      ? [{ name: top[0].materi.name, percent: 100, tone: top[0].materi.tone }]
      : (() => {
          const p1 = Math.max(55, Math.min(85, Math.round((top[0].score / total) * 100)));
          return [
            { name: top[0].materi.name, percent: p1, tone: top[0].materi.tone },
            { name: top[1].materi.name, percent: 100 - p1, tone: top[1].materi.tone },
          ];
        })();

  const difficulty: "Dasar" | "Menengah" | "Lanjut" =
    /advanced|lanjut|arsitektur|optimasi|concurrency|internals/.test(hay)
      ? "Lanjut"
      : /pemula|dasar|intro|nol|beginner|basics/.test(hay)
        ? "Dasar"
        : "Menengah";

  return {
    topicMix: mix,
    recommendedMateriId: top[0].materi.id,
    recommendedMateriName: top[0].materi.name,
    difficulty,
  };
}

export interface AnalyzeResult {
  exam: ExamPackage;
  recommendedMateriId: string;
  difficulty: "Dasar" | "Menengah" | "Lanjut";
  platform: VideoMetadata["platform"];
}

export async function analyzeVideoAndBuildExam(
  meta: VideoMetadata,
  allMateri: Pick<Materi, "id" | "name" | "slug" | "percent" | "tone">[],
  requestedMateriId: string | "auto",
): Promise<AnalyzeResult> {
  const transcriptText = meta.transcript || meta.notes || "";
  const combinedText = `${meta.title} ${meta.author ?? ""} ${transcriptText} ${meta.url}`;
  const localDetect = detectTopicMixLocal(combinedText, allMateri, requestedMateriId);

  const client = getClient();
  if (client) {
    try {
      const materiNames = allMateri.map((m) => `${m.name} (id:${m.id}, ${m.percent}%)`).join(", ");
      const transcriptMetaLabel =
        meta.transcriptSource === "youtube-captions"
          ? `Transkrip YouTube otomatis (${meta.transcriptLang ?? "auto"}, ${meta.transcriptChars} karakter)`
          : meta.transcriptSource === "manual"
            ? `Catatan Manual Rencana B (${meta.transcriptChars} karakter)`
            : "Tidak tersedia";
      const completion = await client.chat.completions.create({
        model: AI_MODEL,
        temperature: 0.4,
        messages: [
          {
            role: "system",
            content:
              "Kamu adalah mentor pemrograman senior untuk Website Learn. Jawab HANYA JSON valid tanpa markdown fence. Bahasa Indonesia jelas dan praktis.",
          },
          {
            role: "user",
            content: `Buat paket uji pemahaman 1 halaman untuk video berikut:
Judul: ${meta.title}
Platform: ${meta.platform}
Channel: ${meta.author ?? "-"}
Sumber Transkrip: ${transcriptMetaLabel}
Transkrip / Catatan: ${transcriptText || "(tidak ada)"}
Daftar Materi User: ${materiNames}
Materi dipilih user: ${requestedMateriId}

Kembalikan JSON tepat dengan struktur:
{
  "recommendedMateriId": "string (pilih id dari daftar materi user)",
  "difficulty": "Dasar" | "Menengah" | "Lanjut",
  "videoTitle": "string",
  "topicMix": [{ "name": "string", "percent": 75, "tone": "cobalt" | "emerald" | "amber" | "coral" }],
  "recommendation": "string",
  "questions": [
    { "id": "q1", "type": "mcq", "question": "string", "options": ["a","b","c","d"], "answerIndex": 1 },
    { "id": "q2", "type": "mcq", "question": "string", "options": ["a","b","c","d"], "answerIndex": 0 },
    { "id": "q3", "type": "mcq", "question": "string", "options": ["a","b","c","d"], "answerIndex": 2 },
    { "id": "q4", "type": "short", "question": "string", "hint": "string" },
    { "id": "q5", "type": "short", "question": "string", "hint": "string" }
  ],
  "caseStudy": { "title": "string", "prompt": "string", "starterCode": "string", "language": "python|javascript|bash|sql" },
  "terminal": [
    { "command": "string", "output": "string", "explanation_tool": "string", "explanation_strategy": "string", "sokudo_instruction": "string" },
    { "command": "string", "output": "string", "explanation_tool": "string", "explanation_strategy": "string", "sokudo_instruction": "string" }
  ]
}`,
          },
        ],
      });

      const raw = completion.choices[0]?.message?.content ?? "";
      const parsed = parseJsonSafe<ExamPackage & { recommendedMateriId?: string; difficulty?: "Dasar" | "Menengah" | "Lanjut" }>(raw);
      if (parsed && Array.isArray(parsed.questions) && parsed.caseStudy && Array.isArray(parsed.terminal)) {
        const validMateri = allMateri.find((m) => m.id === parsed.recommendedMateriId);
        return {
          exam: {
            videoTitle: parsed.videoTitle || meta.title,
            topicMix:
              Array.isArray(parsed.topicMix) && parsed.topicMix.length > 0
                ? parsed.topicMix.map((t) => ({
                    name: t.name,
                    percent: Number(t.percent) || 50,
                    tone: t.tone || toneForName(t.name),
                  }))
                : localDetect.topicMix,
            recommendation: parsed.recommendation || `Fokus utama video ini ada pada ${localDetect.recommendedMateriName}.`,
            questions: parsed.questions,
            caseStudy: parsed.caseStudy,
            terminal: parsed.terminal,
          },
          recommendedMateriId: validMateri?.id ?? localDetect.recommendedMateriId,
          difficulty: parsed.difficulty ?? localDetect.difficulty,
          platform: meta.platform,
        };
      }
    } catch {
      // Fallback ke generator lokal deterministik
    }
  }

  // Fallback lokal yang kaya dan sesuai materi terdeteksi
  const primary = localDetect.recommendedMateriName;
  const secondary = localDetect.topicMix[1]?.name;
  const lowerPrimary = primary.toLowerCase();

  const lang = lowerPrimary.includes("javascript")
    ? "javascript"
    : lowerPrimary.includes("sql")
      ? "sql"
      : lowerPrimary.includes("linux") || lowerPrimary.includes("git")
        ? "bash"
        : "python";

  const exam: ExamPackage = {
    videoTitle: meta.title,
    topicMix: localDetect.topicMix,
    recommendation: secondary
      ? `Video "${meta.title}" dominan ${primary} (${localDetect.topicMix[0].percent}%) dengan konteks ${secondary} (${localDetect.topicMix[1].percent}%). Sesi utama dicatat ke ${primary}.`
      : `Video "${meta.title}" berfokus penuh pada ${primary} tingkat ${localDetect.difficulty}.`,
    questions: buildLocalQuestions(primary, meta.title, transcriptText),
    caseStudy: buildLocalCaseStudy(primary, lang, meta.title),
    terminal: buildLocalTerminal(primary, lang),
  };

  return {
    exam,
    recommendedMateriId: localDetect.recommendedMateriId,
    difficulty: localDetect.difficulty,
    platform: meta.platform,
  };
}

function buildLocalQuestions(materiName: string, title: string, notes: string): ExamPackage["questions"] {
  const lower = materiName.toLowerCase();
  if (lower.includes("javascript")) {
    return [
      {
        id: "q1",
        type: "mcq",
        question: `Dalam konteks "${title}", antrean mana yang dieksekusi lebih dulu oleh Event Loop setelah Call Stack kosong?`,
        options: ["Macrotask (setTimeout)", "Microtask (Promise.then)", "DOM Render", "Web Worker"],
        answerIndex: 1,
      },
      {
        id: "q2",
        type: "mcq",
        question: "Apa manfaat utama memakai `async/await` dibanding nested `.then()`?",
        options: [
          "Membuat kode berjalan multi-thread",
          "Alur penanganan error lebih rapi dengan try/catch",
          "Menghapus kebutuhan Promise",
          "Menonaktifkan Event Loop",
        ],
        answerIndex: 1,
      },
      {
        id: "q3",
        type: "mcq",
        question: "Apa yang dimaksud closure pada fungsi JavaScript?",
        options: [
          "Fungsi yang tidak memiliki return",
          "Fungsi yang mengingat lexical scope tempat ia dibuat",
          "Fungsi yang otomatis dipanggil saat browser ditutup",
          "Variabel global di window",
        ],
        answerIndex: 1,
      },
      {
        id: "q4",
        type: "short",
        question: "Jelaskan kapan kamu memilih `Promise.all` dibanding `await` berurutan di dalam loop.",
        hint: "Bandingkan operasi independen vs dependen.",
      },
      {
        id: "q5",
        type: "short",
        question: notes
          ? "Sebutkan 1 poin terpenting dari catatan Rencana B yang kamu tulis dan contoh penerapannya."
          : "Berikan contoh nyata bug yang muncul jika lupa memakai `await` sebelum mengakses data JSON.",
        hint: "Pikirkan objek Promise yang belum resolve.",
      },
    ];
  }

  if (lower.includes("linux")) {
    return [
      {
        id: "q1",
        type: "mcq",
        question: "Arti izin `chmod 750 deploy.sh` di Linux adalah…",
        options: [
          "Owner rwx, group r-x, others tidak ada izin",
          "Semua user boleh eksekusi",
          "Owner hanya boleh baca",
          "Group boleh menulis dan menghapus",
        ],
        answerIndex: 0,
      },
      {
        id: "q2",
        type: "mcq",
        question: "Operator shell mana yang meneruskan stdout perintah kiri ke stdin perintah kanan?",
        options: [">>", "|", "&&", "2>&1"],
        answerIndex: 1,
      },
      {
        id: "q3",
        type: "mcq",
        question: "Perintah paling aman untuk mengecek status service systemd adalah…",
        options: ["rm -rf /etc/systemd", "systemctl status nama-service", "kill -9 1", "chmod 777 /var"],
        answerIndex: 1,
      },
      {
        id: "q4",
        type: "short",
        question: "Jelaskan perbedaan redirect `>` dan `>>`, serta kapan kamu mengarahkan `stderr` (`2>`).",
        hint: "Overwrite vs append, dan pemisahan log error.",
      },
      {
        id: "q5",
        type: "short",
        question: "Bagaimana caramu mencari proses yang memakan memori terbesar dari terminal?",
        hint: "ps aux --sort=-%mem atau htop.",
      },
    ];
  }

  if (lower.includes("sql")) {
    return [
      {
        id: "q1",
        type: "mcq",
        question: "Perbedaan utama `LEFT JOIN` dibanding `INNER JOIN` adalah…",
        options: [
          "LEFT JOIN selalu lebih cepat",
          "LEFT JOIN mempertahankan semua baris tabel kiri walau tidak punya pasangan di kanan",
          "INNER JOIN tidak butuh kondisi ON",
          "LEFT JOIN menghapus nilai NULL",
        ],
        answerIndex: 1,
      },
      {
        id: "q2",
        type: "mcq",
        question: "Klausa mana yang digunakan untuk memfilter hasil fungsi agregasi seperti `COUNT(*)`?",
        options: ["WHERE", "HAVING", "ORDER BY", "DISTINCT"],
        answerIndex: 1,
      },
      {
        id: "q3",
        type: "mcq",
        question: "Kapan menambahkan INDEX pada kolom tabel justru punya trade-off?",
        options: [
          "Saat tabel sering melakukan INSERT/UPDATE besar karena indeks ikut diperbarui",
          "Saat tabel dibaca dengan SELECT",
          "Saat memakai PRIMARY KEY",
          "Indeks tidak pernah punya biaya tambahan",
        ],
        answerIndex: 0,
      },
      {
        id: "q4",
        type: "short",
        question: "Jelaskan kenapa `SELECT *` sebaiknya dihindari pada query produksi.",
        hint: "Bandwidth, covering index, dan perubahan skema.",
      },
      {
        id: "q5",
        type: "short",
        question: "Bagaimana kamu mendeteksi apakah query lambat memakai indeks atau full table scan?",
        hint: "EXPLAIN / EXPLAIN ANALYZE.",
      },
    ];
  }

  // Default: Python / Umum
  return [
    {
      id: "q1",
      type: "mcq",
      question: `Dalam topik "${title}", modul Python mana yang direkomendasikan untuk menjalankan perintah shell secara aman?`,
      options: ["os.path", "subprocess", "shutil", "sys"],
      answerIndex: 1,
    },
    {
      id: "q2",
      type: "mcq",
      question: "Nilai `returncode` apa yang menandakan eksekusi perintah sistem berhasil tanpa error?",
      options: ["1", "True", "0", "None"],
      answerIndex: 2,
    },
    {
      id: "q3",
      type: "mcq",
      question: "Mengapa `subprocess.run([...])` dengan list argumen lebih disarankan daripada `shell=True`?",
      options: [
        "Agar output berwarna otomatis",
        "Mencegah command injection dari input yang tidak tepercaya",
        "Karena shell=True hanya jalan di Windows",
        "Agar tidak perlu import subprocess",
      ],
      answerIndex: 1,
    },
    {
      id: "q4",
      type: "short",
      question: "Jelaskan dengan kata-katamu sendiri perbedaan stdout dan stderr, serta kapan keduanya dipisah.",
      hint: "Pikirkan hasil normal vs pesan error/log.",
    },
    {
      id: "q5",
      type: "short",
      question: notes
        ? "Rangkum konsep inti dari catatan Rencana B yang kamu tempel dan sebutkan 1 edge case pentingnya."
        : "Jika skrip automasi gagal karena folder tujuan belum ada, bagaimana kamu menanganinya dengan bersih?",
      hint: "try/except atau pengecekan Path.exists().",
    },
  ];
}

function buildLocalCaseStudy(materiName: string, lang: string, title: string): ExamPackage["caseStudy"] {
  if (lang === "javascript") {
    return {
      title: "Fetch paralel dengan batas retry",
      prompt: `Berdasarkan "${title}", tulis fungsi async JavaScript yang mengambil data dari daftar URL secara paralel dan mengembalikan hanya hasil yang sukses tanpa menggagalkan seluruh batch.`,
      starterCode:
        "export async function fetchAllSafe(urls) {\n  // Gunakan Promise.allSettled lalu filter hasil sukses\n  return [];\n}\n",
      language: "javascript",
    };
  }
  if (lang === "sql") {
    return {
      title: "Laporan materi paling aktif",
      prompt:
        "Tulis query SQL untuk menampilkan nama materi, jumlah sesi, dan rata-rata skor untuk materi yang memiliki minimal 3 sesi, diurutkan dari rata-rata skor tertinggi.",
      starterCode:
        "SELECT m.name, COUNT(s.id) AS total_sesi, AVG(s.score) AS rata_skor\nFROM Materi m\n-- lengkapi JOIN, GROUP BY, HAVING, ORDER BY\n;",
      language: "sql",
    };
  }
  if (lang === "bash") {
    return {
      title: "Audit log error & rotasi aman",
      prompt:
        "Tulis perintah atau skrip shell untuk mencari 20 baris ERROR terbaru di /var/log/app/service.log dan menyimpannya ke /tmp/error-ringkas.txt tanpa menimpa file sebelumnya.",
      starterCode:
        "#!/usr/bin/env bash\nset -euo pipefail\nLOG_FILE=\"/var/log/app/service.log\"\n# tulis logika pengecekan file & grep di sini\n",
      language: "bash",
    };
  }
  return {
    title: `Pembersih log otomatis (${materiName})`,
    prompt:
      "Folder /var/log/app berisi file .log yang terus membesar. Tulis fungsi Python yang menghapus file .log lebih tua dari 7 hari dan mengembalikan total byte yang dibebaskan. Jelaskan juga penanganan saat folder tidak ada.",
    starterCode:
      "from pathlib import Path\nimport time\n\ndef bersihkan_log(folder: str, hari: int = 7) -> int:\n    batas = time.time() - hari * 86400\n    total = 0\n    # tulis logikamu di sini\n    return total\n",
    language: "python",
  };
}

function buildLocalTerminal(materiName: string, lang: string): ExamPackage["terminal"] {
  if (lang === "javascript") {
    return [
      {
        command: "node --watch test-fetch.mjs",
        output: "Menjalankan 4 request paralel...\nSukses: 3 | Gagal ditangani: 1\nDurasi total: 142ms",
        explanation_tool: "node --watch otomatis menjalankan ulang skrip setiap kali file disimpan.",
        explanation_strategy: "Uji dengan 1 URL gagal sengaja agar jalur error handling benar-benar terverifikasi.",
        sokudo_instruction: "Buka test-fetch.mjs di Sokudo IDE, aktifkan terminal split, dan amati waktu eksekusi.",
      },
      {
        command: "npx tsc --noEmit",
        output: "0 errors found. Type check selesai dalam 1.2s",
        explanation_tool: "tsc --noEmit memeriksa tipe TypeScript tanpa menghasilkan file build.",
        explanation_strategy: "Jalankan sebelum commit agar bug tipe tertangkap sebelum runtime.",
        sokudo_instruction: "Tambahkan tugas typecheck di panel Tasks Sokudo IDE.",
      },
    ];
  }
  return [
    {
      command: `python3 cek_disk.py --path /var/log/app --dry-run`,
      output: `[${materiName}] Memindai 42 file...\nFile > 7 hari : 13\nEstimasi dibebaskan: 218.4 MB (mode dry-run)`,
      explanation_tool: "Flag --dry-run memastikan skrip hanya menghitung tanpa menghapus file produksi.",
      explanation_strategy: "Selalu verifikasi hasil filter dengan mode baca sebelum menjalankan operasi destruktif.",
      sokudo_instruction: "Buka cek_disk.py di Sokudo IDE, tambahkan argparse --dry-run, lalu jalankan di terminal terpadu.",
    },
    {
      command: "ls -lh /var/log/app | head -n 5",
      output: "-rw-r--r-- 1 app app  12M Des  1 api.log\n-rw-r--r-- 1 app app 4.1M Des  2 worker.log\n-rw-r--r-- 1 app app 980K Des  9 cron.log",
      explanation_tool: "ls -lh menampilkan ukuran mudah dibaca; pipe ke head membatasi 5 baris pertama.",
      explanation_strategy: "Bandingkan tanggal modifikasi file secara manual dengan output skrip.",
      sokudo_instruction: "Gunakan panel Explorer Sokudo untuk mencocokkan daftar file di folder target.",
    },
  ];
}

export interface EvaluateInput {
  materiName: string;
  currentPercent: number;
  videoTitle: string;
  difficulty: string;
  questions: ExamPackage["questions"];
  mcqAnswers: Record<string, number>;
  shortAnswers: Record<string, string>;
  caseStudyText: string;
  caseStudyCode: string;
}

export async function evaluateSubmission(input: EvaluateInput): Promise<Evaluation> {
  // Hitung skor objektif MCQ terlebih dahulu sebagai jangkar akurasi
  const mcqs = input.questions.filter((q) => q.type === "mcq");
  let mcqCorrect = 0;
  for (const q of mcqs) {
    if (q.type === "mcq" && input.mcqAnswers[q.id] === q.answerIndex) {
      mcqCorrect += 1;
    }
  }
  const mcqRatio = mcqs.length > 0 ? mcqCorrect / mcqs.length : 0.7;

  const shorts = input.questions.filter((q) => q.type === "short");
  const shortFilled = shorts.filter((q) => (input.shortAnswers[q.id] ?? "").trim().length >= 12).length;
  const shortRatio = shorts.length > 0 ? shortFilled / shorts.length : 0.7;

  const hasExplanation = input.caseStudyText.trim().length >= 20;
  const hasCodeChanges = input.caseStudyCode.trim().length >= 60 && !input.caseStudyCode.includes("# tulis logikamu di sini\n    return total");
  const caseRatio = (hasExplanation ? 0.5 : 0.15) + (hasCodeChanges ? 0.5 : 0.2);

  const client = getClient();
  if (client) {
    try {
      const completion = await client.chat.completions.create({
        model: AI_MODEL,
        temperature: 0.3,
        messages: [
          {
            role: "system",
            content:
              "Kamu adalah penilai pemahaman belajar yang jujur dan ketat (skor bisa menaikkan ATAU menurunkan persentase penguasaan). Kembalikan HANYA JSON valid tanpa markdown fence.",
          },
          {
            role: "user",
            content: `Evaluasi jawaban siswa berikut:
Materi: ${input.materiName} (persentase saat ini: ${input.currentPercent}%)
Video: ${input.videoTitle} (tingkat: ${input.difficulty})
MCQ benar: ${mcqCorrect}/${mcqs.length}
Jawaban Isian Singkat: ${JSON.stringify(input.shortAnswers)}
Penjelasan Studi Kasus: ${input.caseStudyText || "(kosong)"}
Kode Studi Kasus:\n${input.caseStudyCode}

Aturan delta:
- Jika skor >= 85: delta +4 sampai +7
- Jika skor 70-84: delta +2 sampai +4
- Jika skor 55-69: delta 0 sampai +1
- Jika skor < 55: delta -2 sampai -5 (turun karena belum paham!)

Kembalikan JSON:
{
  "score": 0-100,
  "delta": number,
  "reason": "string penjelasan transparan",
  "mastered": ["string"],
  "weak": ["string"],
  "easierWay": "string",
  "dryRun": ["langkah 1", "langkah 2", "langkah 3"],
  "verdict": "paham" | "belum"
}`,
          },
        ],
      });

      const raw = completion.choices[0]?.message?.content ?? "";
      const parsed = parseJsonSafe<{
        score: number;
        delta: number;
        reason: string;
        mastered: string[];
        weak: string[];
        easierWay: string;
        dryRun: string[];
        verdict: "paham" | "belum";
      }>(raw);

      if (parsed && typeof parsed.score === "number" && typeof parsed.delta === "number") {
        const clampedScore = Math.max(0, Math.min(100, Math.round(parsed.score)));
        const after = Math.max(0, Math.min(100, Math.round(input.currentPercent + parsed.delta)));
        const actualDelta = after - Math.round(input.currentPercent);
        return {
          score: clampedScore,
          materiName: input.materiName,
          before: Math.round(input.currentPercent),
          after,
          delta: actualDelta,
          reason: parsed.reason,
          mastered: parsed.mastered?.length ? parsed.mastered : ["Konsep dasar dari video sudah terbaca"],
          weak: parsed.weak?.length ? parsed.weak : ["Perlu latihan variasi kasus tepi (edge case)"],
          easierWay: parsed.easierWay || "Pecah fungsi menjadi helper kecil agar mudah diuji satu per satu.",
          dryRun: parsed.dryRun?.length ? parsed.dryRun : ["Inisialisasi variabel", "Proses data utama", "Kembalikan hasil"],
          verdict: parsed.verdict === "belum" || clampedScore < 65 ? "belum" : "paham",
        };
      }
    } catch {
      // Fallback ke evaluator lokal
    }
  }

  // Evaluator lokal deterministik
  const score = Math.max(15, Math.min(98, Math.round(mcqRatio * 45 + shortRatio * 25 + caseRatio * 30)));
  let rawDelta = 0;
  if (score >= 85) rawDelta = 5;
  else if (score >= 70) rawDelta = 3;
  else if (score >= 55) rawDelta = 1;
  else if (score >= 40) rawDelta = -2;
  else rawDelta = -4;

  const before = Math.round(input.currentPercent);
  const after = Math.max(0, Math.min(100, before + rawDelta));
  const delta = after - before;
  const verdict: "paham" | "belum" = score >= 65 ? "paham" : "belum";

  const mastered: string[] = [];
  const weak: string[] = [];

  if (mcqCorrect >= Math.ceil(mcqs.length * 0.66)) {
    mastered.push(`Pemahaman konsep inti ${input.materiName} (${mcqCorrect}/${mcqs.length} pilihan ganda benar)`);
  } else {
    weak.push(`Masih ada kekeliruan pada soal konsep pilihan ganda (${mcqCorrect}/${mcqs.length} benar)`);
  }
  if (shortRatio >= 0.5) {
    mastered.push("Mampu menjelaskan konsep dengan kalimat sendiri pada isian singkat");
  } else {
    weak.push("Jawaban isian singkat masih terlalu singkat atau belum terisi lengkap");
  }
  if (hasExplanation) {
    mastered.push("Menjelaskan alur pendekatan dan edge case studi kasus");
  } else {
    weak.push("Penjelasan edge case (misal folder tidak ada / input kosong) belum lengkap");
  }
  if (hasCodeChanges) {
    mastered.push("Implementasi solusi kode sudah dikembangkan dari starter code");
  } else {
    weak.push("Kode solusi studi kasus masih minimal dan perlu dilengkapi");
  }

  return {
    score,
    materiName: input.materiName,
    before,
    after,
    delta,
    reason: `Skor ${score} pada video "${input.videoTitle}" (${input.difficulty}) dengan penguasaan awal ${before}%. MCQ benar ${mcqCorrect}/${mcqs.length}, isian singkat ${shortFilled}/${shorts.length}. ${delta >= 0 ? `Penguasaan naik ${delta >= 0 ? `+${delta}` : delta}%.` : `Karena beberapa konsep kunci belum tepat, persentase dikoreksi ${delta}%.`}`,
    mastered: mastered.length ? mastered : ["Sudah mulai mencoba mengerjakan paket uji"],
    weak: weak.length ? weak : ["Tingkatkan kerapian penanganan error agar siap produksi"],
    easierWay: `Gunakan fungsi kecil yang murni (pure) untuk memisahkan logika filter dari aksi I/O pada ${input.materiName}, sehingga mudah di-dry-run dan diuji ulang.`,
    dryRun: [
      `Input masuk ke fungsi solusi (${input.materiName})`,
      hasExplanation ? "Validasi kondisi awal / edge case dijalankan terlebih dahulu" : "Peringatan: validasi input awal belum terlihat eksplisit",
      `Iterasi elemen target & kalkulasi hasil (kode ${input.caseStudyCode.split("\n").length} baris)`,
      verdict === "paham" ? "Output sesuai spesifikasi studi kasus" : "Perlu perbaikan logika sebelum dijalankan di lingkungan nyata",
    ],
    verdict,
  };
}

export async function replyTutorChat(params: {
  videoTitle: string;
  materiName?: string;
  history: { role: "user" | "assistant"; content: string }[];
  message: string;
}): Promise<string> {
  const client = getClient();
  if (client) {
    try {
      const completion = await client.chat.completions.create({
        model: AI_MODEL,
        temperature: 0.5,
        messages: [
          {
            role: "system",
            content: `Kamu adalah tutor AI di Ruang Uji Website Learn. Bantu pengguna memahami video "${params.videoTitle}" (materi: ${params.materiName ?? "Umum"}) dengan bahasa Indonesia ringkas, jelas, dan langsung ke inti.`,
          },
          ...params.history.slice(-8),
          { role: "user", content: params.message },
        ],
      });
      const text = completion.choices[0]?.message?.content?.trim();
      if (text) return text;
    } catch {
      // fallback below
    }
  }

  const q = params.message.toLowerCase();
  if (q.includes("stderr") || q.includes("stdout")) {
    return "Bayangkan stdout sebagai jalur hasil normal, sedangkan stderr jalur khusus pesan error. Saat kamu menulis `python3 app.py 2> error.log`, hasil normal tetap tampil di layar tapi error tersimpan rapi di `error.log`.";
  }
  if (q.includes("cron") || q.includes("jadwal")) {
    return "Format cron adalah `menit jam tanggal bulan hari`. Untuk jalan setiap hari pukul 02:00, tulis `0 2 * * * /usr/bin/python3 /path/ke/skrip.py`. Ingat: selalu pakai path absolut di cron.";
  }
  if (q.includes("studi kasus") || q.includes("folder") || q.includes("kode")) {
    return `Untuk studi kasus "${params.videoTitle}", mulai dari pengecekan kondisi tepi lebih dulu (misal cek apakah folder/input valid). Setelah aman, baru jalankan loop utama dan kumpulkan hasil agregasinya.`;
  }
  return `Pertanyaan bagus terkait "${params.videoTitle}". Kuncinya adalah memisahkan langkah validasi input, pemrosesan inti, dan penanganan error secara eksplisit. Bagian mana yang masih bikin ragu?`;
}

export async function replyGeneralChat(params: {
  history: { role: "user" | "assistant"; content: string }[];
  message: string;
}): Promise<string> {
  const client = getClient();
  if (client) {
    try {
      const completion = await client.chat.completions.create({
        model: AI_MODEL,
        temperature: 0.6,
        messages: [
          {
            role: "system",
            content:
              "Kamu adalah asisten AI pribadi di Area AI Umum Website Learn (terpisah dari Ruang Uji). Jawab dengan bahasa Indonesia yang padat, terstruktur, dan sertakan contoh kode dalam blok ```lang ... ``` jika relevan.",
          },
          ...params.history.slice(-10),
          { role: "user", content: params.message },
        ],
      });
      const text = completion.choices[0]?.message?.content?.trim();
      if (text) return text;
    } catch {
      // fallback below
    }
  }

  const q = params.message.toLowerCase();
  if (q.includes("docker")) {
    return "Docker itu seperti kotak bekal standar untuk aplikasimu: kode, runtime, dan dependensinya dibungkus jadi satu image sehingga jalan sama persis di laptopmu maupun server.\n\nContoh menjalankan Python sekali pakai:\n```bash\ndocker run --rm python:3.12-slim python -c \"print('Halo dari container!')\"\n```";
  }
  if (q.includes("rest") && q.includes("graphql")) {
    return "Perbandingan singkat REST vs GraphQL:\n- REST: banyak endpoint (`/users`, `/posts`), mudah di-cache HTTP, cocok untuk CRUD standar.\n- GraphQL: satu endpoint, klien memilih sendiri field yang diminta sehingga menghindari over-fetching, tetapi butuh skema & caching lebih hati-hati.";
  }
  if (q.includes("regex") || q.includes("email")) {
    return "Untuk validasi email dasar, cukup cek pola sederhana lalu pastikan verifikasi sebenarnya lewat email konfirmasi:\n```ts\nconst emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;\nconsole.log(emailRegex.test(\"user@kampus.ac.id\")); // true\n```";
  }
  if (q.includes("jadwal") || q.includes("belajar")) {
    return "Rekomendasi jadwal belajar 1 minggu yang berkelanjutan:\n- Senin–Jumat: 1 blok 45 menit nonton + langsung uji di Ruang Uji.\n- Sabtu: 90 menit bangun mini-proyek gabungan 2 materi.\n- Minggu: 20 menit review titik lemah + Zona Refresh.";
  }
  return `Ringkasan untuk "${params.message.slice(0, 60)}":\n1. Definisikan masalah dan batasan input/output secara spesifik.\n2. Buat prototipe paling kecil yang bisa dijalankan dan diuji.\n3. Ukur hasilnya, lalu rapikan struktur kode dan edge case.\n\nKalau mau, kirim potongan kode atau error spesifiknya supaya bisa langsung dibedah.`;
}

export function getAiProviderLabel(): string {
  if (process.env.AI_PROVIDER_LABEL) return process.env.AI_PROVIDER_LABEL;
  return AI_API_KEY ? `${AI_MODEL} (Live)` : "OpenRouter / GitHub Models (Fallback Lokal)";
}

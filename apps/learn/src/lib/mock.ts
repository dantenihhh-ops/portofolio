import { mockSkills } from "@eco/shared";
import type {
  ActiveDay,
  ChatMessage,
  Conversation,
  Evaluation,
  ExamPackage,
  Materi,
  NewsItem,
  PlaylistSuggestion,
  PrivateCvForm,
  ShortVideo,
  SpeedQuestion,
  StudySession,
  SyncLogLine,
  WeeklyActivity,
} from "./types";

const extra: Record<string, Pick<Materi, "description" | "showInPortfolio" | "weakPoints" | "tone">> = {
  python: {
    description: "Dasar sampai menengah: struktur data, fungsi, file I/O, dan skrip automasi.",
    showInPortfolio: true,
    weakPoints: ["List comprehension bertingkat", "Decorator", "Error handling"],
    tone: "cobalt",
  },
  linux: {
    description: "Perintah shell harian, permission, proses, dan pengelolaan service.",
    showInPortfolio: true,
    weakPoints: ["chmod oktal", "Pipe & redirect"],
    tone: "emerald",
  },
  matematika: {
    description: "Logika proposisi, himpunan, relasi, dan teori graf dasar.",
    showInPortfolio: false,
    weakPoints: ["Pembuktian induksi", "Relasi ekuivalen"],
    tone: "amber",
  },
  javascript: {
    description: "Bahasa web: closure, async/await, DOM, dan modul ES.",
    showInPortfolio: true,
    weakPoints: ["Event loop", "this binding"],
    tone: "amber",
  },
  sql: {
    description: "Query relasional: JOIN, agregasi, subquery, dan indeks.",
    showInPortfolio: false,
    weakPoints: ["LEFT JOIN vs INNER JOIN", "GROUP BY + HAVING"],
    tone: "coral",
  },
  git: {
    description: "Version control: branch, merge, rebase, dan alur kerja tim.",
    showInPortfolio: true,
    weakPoints: ["Rebase interaktif"],
    tone: "emerald",
  },
};

export const mockMateri: Materi[] = mockSkills.map((s) => ({
  ...s,
  ...(extra[s.slug] ?? { description: "", showInPortfolio: false, weakPoints: [], tone: "cobalt" as const }),
  nextReviewAt: null,
  reviewIntervalDays: 3,
}));

export const mockSessions: StudySession[] = [
  { id: "ss1", materiId: "s1", materiName: "Python", videoUrl: "https://www.youtube.com/watch?v=rfscVS0vtbw", videoTitle: "Automasi Linux dengan Python", platform: "YouTube", score: 82, delta: 5, date: "2026-12-09T21:10:00+07:00" },
  { id: "ss2", materiId: "s4", materiName: "JavaScript", videoUrl: "https://www.youtube.com/watch?v=8aGhZQkoFbQ", videoTitle: "Event Loop dijelaskan visual", platform: "YouTube", score: 74, delta: 4, date: "2026-12-09T10:05:00+07:00" },
  { id: "ss3", materiId: "s2", materiName: "Linux", videoUrl: "https://www.youtube.com/watch?v=sWbUDq4S6Y8", videoTitle: "Permission file: chmod & chown", platform: "YouTube", score: 48, delta: -2, date: "2026-12-08T19:40:00+07:00" },
  { id: "ss4", materiId: "s3", materiName: "Matematika Diskrit", videoUrl: "https://www.youtube.com/watch?v=oDqjPvD54Ss", videoTitle: "Teori graf: BFS langkah demi langkah", platform: "YouTube", score: 70, delta: 3, date: "2026-12-07T08:15:00+07:00" },
  { id: "ss5", materiId: "s6", materiName: "Git", videoUrl: "https://www.youtube.com/watch?v=Uszj_k0DGsg", videoTitle: "Git branching tanpa panik", platform: "YouTube", score: 88, delta: 2, date: "2026-12-06T16:45:00+07:00" },
  { id: "ss6", materiId: "s5", materiName: "SQL", videoUrl: "https://www.youtube.com/watch?v=9yeOJ0ZMUYw", videoTitle: "JOIN dalam 12 menit", platform: "YouTube", score: 61, delta: 1, date: "2026-12-05T13:20:00+07:00" },
];

export const mockWeekly: WeeklyActivity[] = [
  { day: "Sen", minutes: 45 },
  { day: "Sel", minutes: 80 },
  { day: "Rab", minutes: 30 },
  { day: "Kam", minutes: 95 },
  { day: "Jum", minutes: 60 },
  { day: "Sab", minutes: 120 },
  { day: "Min", minutes: 70 },
];

/** 15 minggu x 7 hari, deterministik (tanpa Math.random agar SSR = client). */
export const mockActiveDays: ActiveDay[] = Array.from({ length: 105 }, (_, i) => {
  const seed = (i * 37 + 11) % 17;
  const level = (seed < 4 ? 0 : seed < 8 ? 1 : seed < 11 ? 2 : seed < 14 ? 3 : 4) as ActiveDay["level"];
  const d = new Date(Date.UTC(2026, 8, 1) + i * 86400000);
  return { date: d.toISOString().slice(0, 10), level, minutes: level * 25 };
});

export const mockStreak = { current: 12, best: 21, todayDone: true };

export const mockExam: ExamPackage = {
  videoTitle: "Automasi Linux dengan Python",
  topicMix: [
    { name: "Python", percent: 75, tone: "cobalt" },
    { name: "Linux", percent: 25, tone: "emerald" },
  ],
  recommendation:
    "Video ini dominan Python dengan konteks perintah Linux. Sesi dicatat ke Python; bagian shell juga bisa dicatat ke Linux sebagai sesi tambahan.",
  questions: [
    {
      id: "q1",
      type: "mcq",
      question: "Modul Python mana yang dipakai di video untuk menjalankan perintah shell dan menangkap output-nya?",
      options: ["os.path", "subprocess", "shutil", "sys"],
      answerIndex: 1,
    },
    {
      id: "q2",
      type: "mcq",
      question: "Apa hasil `subprocess.run([\"ls\", \"-l\"], capture_output=True).returncode` jika perintah berhasil?",
      options: ["1", "True", "0", "None"],
      answerIndex: 2,
    },
    {
      id: "q3",
      type: "mcq",
      question: "Kenapa video menyarankan list argumen, bukan string dengan shell=True?",
      options: [
        "Lebih cepat dieksekusi",
        "Menghindari injeksi perintah dari input pengguna",
        "Agar output berwarna",
        "Karena shell=True tidak ada di Linux",
      ],
      answerIndex: 1,
    },
    {
      id: "q4",
      type: "short",
      question: "Jelaskan dengan kata-katamu sendiri perbedaan stdout dan stderr, dan kapan kamu memisahkannya.",
      hint: "Pikirkan log error vs hasil normal.",
    },
    {
      id: "q5",
      type: "short",
      question: "Kalau skrip harus jalan tiap jam 02:00, alat Linux apa yang kamu pakai dan bagaimana barisnya?",
      hint: "crontab -e",
    },
  ],
  caseStudy: {
    title: "Pembersih log otomatis",
    prompt:
      "Folder /var/log/app berisi file .log yang terus membesar. Tulis fungsi Python yang menghapus file .log lebih tua dari 7 hari dan mencetak total ukuran yang dibebaskan. Jelaskan juga apa yang terjadi jika folder tidak ada.",
    starterCode:
      "import os\nimport time\n\ndef bersihkan_log(folder: str, hari: int = 7) -> int:\n    batas = time.time() - hari * 86400\n    total = 0\n    # tulis logikamu di sini\n    return total\n",
    language: "python",
  },
  terminal: [
    {
      command: "python3 cek_disk.py --path /var/log/app",
      output: "Memindai 42 file...\nFile > 7 hari : 13\nUkuran dibebaskan: 218.4 MB",
      explanation_tool: "python3 menjalankan skrip; argumen --path dibaca lewat argparse.",
      explanation_strategy: "Uji dulu dengan mode baca (tanpa hapus) agar yakin filter umur file benar.",
      sokudo_instruction: "Buka cek_disk.py di Sokudo IDE, tambahkan flag --dry-run, lalu jalankan dari terminal terpadu.",
    },
    {
      command: "ls -lh /var/log/app | head -n 5",
      output: "-rw-r--r-- 1 app app  12M Des  1 api.log\n-rw-r--r-- 1 app app 4.1M Des  2 worker.log\n-rw-r--r-- 1 app app 980K Des  9 cron.log",
      explanation_tool: "ls -lh menampilkan ukuran mudah dibaca; head membatasi 5 baris pertama.",
      explanation_strategy: "Bandingkan tanggal file dengan hasil skrip untuk validasi manual.",
      sokudo_instruction: "Pakai panel Explorer Sokudo untuk melihat folder yang sama dan cocokkan hasilnya.",
    },
    {
      command: "crontab -l",
      output: "0 2 * * * /usr/bin/python3 /opt/scripts/bersihkan_log.py",
      explanation_tool: "crontab -l menampilkan jadwal cron milik user aktif.",
      explanation_strategy: "Selalu pakai path absolut di cron karena PATH-nya minimal.",
      sokudo_instruction: "Simpan baris cron di file notes/cron.txt di Sokudo agar terdokumentasi.",
    },
  ],
};

export const mockEvaluation: Evaluation = {
  score: 82,
  materiName: "Python",
  before: 42,
  after: 47,
  delta: 5,
  reason:
    "Skor 82 pada video tingkat Menengah dengan persentase awal 42%. Logika subprocess sudah tepat, tapi penanganan folder tidak ada belum lengkap, jadi kenaikan dibatasi +5%.",
  mastered: [
    "Memakai subprocess.run dengan list argumen",
    "Membaca returncode untuk cek keberhasilan",
    "Menjadwalkan skrip dengan cron",
  ],
  weak: [
    "Belum menangani FileNotFoundError saat folder tidak ada",
    "Perhitungan ukuran memakai os.path.getsize sebelum cek umur file (boros)",
  ],
  easierWay:
    "Pakai pathlib: `Path(folder).glob(\"*.log\")` lalu `p.stat().st_mtime` dan `p.stat().st_size` dalam satu panggilan. Kode jadi lebih pendek dan mudah dibaca.",
  dryRun: [
    "batas = now - 604800 detik",
    "loop 42 file -> 13 lolos filter mtime < batas",
    "total += st_size untuk 13 file -> 229 004 492 byte",
    "os.remove dipanggil 13 kali",
    "return 229004492 (~218.4 MB)",
  ],
  verdict: "paham",
};

export const mockTutorChat: ChatMessage[] = [
  { id: "c1", role: "ai", content: "Halo! Aku tutor untuk video \"Automasi Linux dengan Python\". Tanyakan bagian yang masih membingungkan." },
];

export const tutorReplies = [
  "Bagus pertanyaannya. Intinya: subprocess.run menunggu perintah selesai, lalu mengembalikan objek CompletedProcess berisi returncode, stdout, dan stderr.",
  "Coba bayangkan stderr sebagai jalur khusus untuk pesan error. Kalau kamu redirect `2> error.log`, hasil normal tetap tampil di layar.",
  "Untuk soal studi kasus, mulai dari cek `os.path.isdir(folder)` dulu. Kalau False, kembalikan 0 dan cetak peringatan.",
  "Kamu sudah dekat. Ingat cron memakai PATH minimal, jadi tulis path python3 secara lengkap.",
];

const shortTitles: [string, string, ShortVideo["platform"], Materi["tone"]][] = [
  ["List comprehension dalam 30 detik", "Python", "YouTube Shorts", "cobalt"],
  ["chmod 755 itu artinya apa?", "Linux", "TikTok", "emerald"],
  ["Closure JS pakai analogi kotak bekal", "JavaScript", "Instagram Reels", "amber"],
  ["git stash menyelamatkan kerjaanmu", "Git", "YouTube Shorts", "emerald"],
  ["INNER vs LEFT JOIN visual", "SQL", "TikTok", "coral"],
  ["Decorator Python tanpa pusing", "Python", "Instagram Reels", "cobalt"],
  ["Pipe | di terminal itu seperti selang", "Linux", "YouTube Shorts", "emerald"],
  ["Event loop dalam 45 detik", "JavaScript", "TikTok", "amber"],
  ["Induksi matematika versi domino", "Matematika Diskrit", "YouTube Shorts", "amber"],
  ["f-string trik format angka", "Python", "TikTok", "cobalt"],
  ["Kenapa rebase bikin history rapi", "Git", "Instagram Reels", "emerald"],
  ["GROUP BY + HAVING sekali lihat", "SQL", "YouTube Shorts", "coral"],
  ["ps aux | grep cari proses nakal", "Linux", "TikTok", "emerald"],
  ["async/await vs then()", "JavaScript", "YouTube Shorts", "amber"],
  ["BFS vs DFS animasi singkat", "Matematika Diskrit", "Instagram Reels", "amber"],
  ["try/except yang benar", "Python", "YouTube Shorts", "cobalt"],
];

export const mockShorts: ShortVideo[] = shortTitles.map(([title, materi, platform, tone], i) => ({
  id: `sv${i + 1}`,
  title,
  materi,
  platform,
  tone,
  duration: `0:${String(28 + ((i * 7) % 31)).padStart(2, "0")}`,
}));

export const mockPlaylists: PlaylistSuggestion[] = [
  { id: "pl1", title: "Python Menengah: OOP sampai Testing", channel: "Kelas Terbuka", videos: 18, level: "Menengah", materi: "Python", matchPercent: 92, foundAt: "14:27", url: "https://www.youtube.com/playlist?list=PLpython" },
  { id: "pl2", title: "Linux Command Line dari Nol", channel: "NetworkChuck", videos: 24, level: "Dasar", materi: "Linux", matchPercent: 88, foundAt: "14:27", url: "https://www.youtube.com/playlist?list=PLlinux" },
  { id: "pl3", title: "Discrete Math Visual", channel: "3Blue1Brown", videos: 9, level: "Dasar", materi: "Matematika Diskrit", matchPercent: 81, foundAt: "09:52", url: "https://www.youtube.com/playlist?list=PLmath" },
  { id: "pl4", title: "SQL Joins & Indexing", channel: "Computerphile", videos: 7, level: "Dasar", materi: "SQL", matchPercent: 77, foundAt: "09:52", url: "https://www.youtube.com/playlist?list=PLsql" },
];

export const mockNews: NewsItem[] = [
  { id: "n1", title: "Python 3.14 resmi membawa mode free-threading", summary: "GIL kini bisa dimatikan secara opsional. Skrip CPU-bound berpotensi lebih cepat, tapi beberapa library C perlu pembaruan.", source: "python.org", time: "07:00", tag: "materi", materi: "Python" },
  { id: "n2", title: "Model open-weight baru unggul di benchmark kode", summary: "Model terbaru mencapai skor tinggi pada tugas perbaikan bug nyata. Bisa dipakai lewat OpenRouter dengan biaya rendah.", source: "The Verge", time: "07:00", tag: "ai" },
  { id: "n3", title: "Kernel Linux 6.13 mempercepat penjadwalan proses", summary: "Scheduler EEVDF disempurnakan. Dampaknya terasa pada laptop dengan banyak core efisiensi.", source: "LWN.net", time: "07:00", tag: "materi", materi: "Linux" },
  { id: "n4", title: "Browser utama mulai mendukung View Transitions lintas halaman", summary: "Animasi antar halaman kini bisa tanpa library tambahan. Framework seperti Next.js sedang menyiapkan integrasi.", source: "web.dev", time: "19:00", tag: "teknologi" },
  { id: "n5", title: "Agen AI untuk riset otomatis makin banyak dipakai kampus", summary: "Beberapa universitas memakai agen AI untuk merangkum literatur. Isu akurasi kutipan masih jadi perhatian.", source: "Kompas Tekno", time: "19:00", tag: "ai" },
  { id: "n6", title: "Git 2.48 menambah perintah untuk merapikan riwayat", summary: "Fitur baru memudahkan memecah commit besar tanpa rebase interaktif manual.", source: "GitHub Blog", time: "19:00", tag: "materi", materi: "Git" },
  { id: "n7", title: "Chip RISC-V lokal masuk ke perangkat IoT", summary: "Produsen dalam negeri merilis board RISC-V murah untuk pembelajaran sistem tertanam.", source: "Tekno Tempo", time: "07:00", tag: "teknologi" },
];

export const mockConversations: Conversation[] = [
  {
    id: "cv1",
    title: "Ide proyek akhir semester",
    updated: "Hari ini",
    messages: [
      { id: "m1", role: "user", content: "Kasih ide proyek akhir yang menggabungkan Python dan Linux." },
      { id: "m2", role: "ai", content: "Beberapa ide:\n1. Pemantau resource server yang mengirim ringkasan harian ke Telegram.\n2. Backup otomatis folder kuliah ke cloud dengan rotasi 7 hari.\n3. Dashboard log Nginx sederhana.\n\nContoh awal untuk ide 1:\n```python\nimport shutil\ntotal, used, free = shutil.disk_usage(\"/\")\nprint(f\"Sisa disk: {free // 2**30} GB\")\n```" },
    ],
  },
  { id: "cv2", title: "Ringkas paper transformer", updated: "Kemarin", messages: [{ id: "m3", role: "ai", content: "Paper ini memperkenalkan mekanisme attention yang menggantikan RNN untuk terjemahan." }] },
  { id: "cv3", title: "Rencana belajar 30 hari", updated: "3 Des", messages: [{ id: "m4", role: "ai", content: "Minggu 1 fokus dasar, minggu 2 latihan soal, minggu 3 proyek kecil, minggu 4 review." }] },
];

export const generalSuggestions = [
  "Jelaskan Docker seperti ke anak SMA",
  "Bandingkan REST dan GraphQL",
  "Buat jadwal belajar seminggu",
  "Contoh regex validasi email",
];

export const generalReplies = [
  "Pertanyaan menarik. Singkatnya, pikirkan ini sebagai tiga lapisan: masalah, alat, lalu cara mengukurnya.\n\nContoh kecil:\n```bash\ndocker run -it --rm python:3.12 python -c \"print('halo')\"\n```\nPerintah di atas menjalankan Python di container sekali pakai.",
  "Berikut ringkasannya:\n- Kelebihan: sederhana dan mudah di-cache.\n- Kekurangan: bisa over-fetching data.\n\nKalau mau, aku buatkan tabel perbandingan lengkap.",
  "Ini jadwal yang realistis: 45 menit fokus, 10 menit jeda, maksimal 4 blok per hari. Sisipkan Zona Refresh di blok ketiga agar tidak ngantuk.",
];

export const mockSpeedQuestions: SpeedQuestion[] = [
  { q: "Output `len([1, 2, 3])`?", options: ["2", "3", "4"], answer: 1, materi: "Python" },
  { q: "Perintah pindah direktori?", options: ["cd", "mv", "ls"], answer: 0, materi: "Linux" },
  { q: "`typeof null` di JS?", options: ["null", "object", "undefined"], answer: 1, materi: "JavaScript" },
  { q: "Membuat branch baru dan pindah?", options: ["git branch -d", "git switch -c", "git push"], answer: 1, materi: "Git" },
  { q: "Kata kunci filter setelah GROUP BY?", options: ["WHERE", "HAVING", "ORDER"], answer: 1, materi: "SQL" },
  { q: "chmod 7 berarti?", options: ["rwx", "r--", "rw-"], answer: 0, materi: "Linux" },
  { q: "`'ab' * 2` di Python?", options: ["abab", "error", "ab2"], answer: 0, materi: "Python" },
  { q: "p → q salah jika?", options: ["p S, q S", "p B, q S", "p S, q B"], answer: 1, materi: "Matematika Diskrit" },
  { q: "`[] == false` di JS?", options: ["true", "false", "error"], answer: 0, materi: "JavaScript" },
  { q: "Melihat proses berjalan?", options: ["ps aux", "cat", "touch"], answer: 0, materi: "Linux" },
  { q: "Dict kosong di Python?", options: ["[]", "{}", "()"], answer: 1, materi: "Python" },
  { q: "Gabung 2 tabel, semua baris kiri?", options: ["INNER JOIN", "LEFT JOIN", "CROSS JOIN"], answer: 1, materi: "SQL" },
  { q: "Simpan perubahan sementara?", options: ["git stash", "git reset", "git tag"], answer: 0, materi: "Git" },
  { q: "Jumlah sisi graf lengkap K4?", options: ["4", "6", "8"], answer: 1, materi: "Matematika Diskrit" },
  { q: "`range(3)` menghasilkan?", options: ["1,2,3", "0,1,2", "0,1,2,3"], answer: 1, materi: "Python" },
  { q: "Deklarasi konstan JS?", options: ["var", "let", "const"], answer: 2, materi: "JavaScript" },
];

export const mockPrivateCv: PrivateCvForm = {
  birthDate: "2004-05-17",
  phone: "+62 812-0000-0000",
  address: "Jl. Contoh No. 1, Kota Anda",
  personalEmail: "pribadi@example.com",
  accessCode: "",
};

export const mockSyncLog: SyncLogLine[] = [
  { time: "21:10:04", method: "POST", path: "/api/sync/skills", status: 200, note: "4 materi publik terkirim" },
  { time: "21:10:05", method: "POST", path: "/api/sync/profile", status: 200, note: "profil + 4 sosmed + 2 pengalaman" },
  { time: "19:40:12", method: "POST", path: "/api/sync/skills", status: 200, note: "Linux 33% -> 31%" },
  { time: "08:15:30", method: "POST", path: "/api/sync/skills", status: 304, note: "tidak ada perubahan publik" },
];

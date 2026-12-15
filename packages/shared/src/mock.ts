import type {
  Experience,
  GithubProject,
  PublicProfile,
  SkillSyncItem,
  SocialLink,
} from "./schemas";

/** Data contoh dipakai frontend sebelum backend & sinkronisasi aktif. */

export const mockProfile: PublicProfile = {
  name: "Nama Lengkap Anda",
  githubUsername: "username",
  major: "Teknik Informatika",
  campus: "Universitas Anda",
  bio: "Saya mendalami rekayasa perangkat lunak dan sistem yang terukur. Setiap skill di halaman ini diuji ulang oleh AI dari video yang saya pelajari, jadi angkanya bisa naik dan turun.",
  status: "Terbuka untuk magang 2027",
  photoUrl: null,
  lightAlterPhotoUrl: null,
  darkAlterPhotoUrl: null,
  lastUpdatedAt: "2026-12-10T00:39:00+07:00",
};

export const mockSkills: SkillSyncItem[] = [
  { id: "s1", name: "Python", slug: "python", logoUrl: null, percent: 42, sessions: 14, lastDelta: 5, level: "Menengah", updatedAt: "2026-12-09T21:10:00+07:00", order: 1 },
  { id: "s2", name: "Linux", slug: "linux", logoUrl: null, percent: 31, sessions: 9, lastDelta: -2, level: "Dasar", updatedAt: "2026-12-08T19:40:00+07:00", order: 2 },
  { id: "s3", name: "Matematika Diskrit", slug: "matematika", logoUrl: null, percent: 18, sessions: 5, lastDelta: 3, level: "Dasar", updatedAt: "2026-12-07T08:15:00+07:00", order: 3 },
  { id: "s4", name: "JavaScript", slug: "javascript", logoUrl: null, percent: 55, sessions: 20, lastDelta: 4, level: "Menengah", updatedAt: "2026-12-09T10:05:00+07:00", order: 4 },
  { id: "s5", name: "SQL", slug: "sql", logoUrl: null, percent: 27, sessions: 6, lastDelta: 1, level: "Dasar", updatedAt: "2026-12-05T13:20:00+07:00", order: 5 },
  { id: "s6", name: "Git", slug: "git", logoUrl: null, percent: 63, sessions: 11, lastDelta: 2, level: "Menengah", updatedAt: "2026-12-06T16:45:00+07:00", order: 6 },
];

export const mockSocials: SocialLink[] = [
  { id: "so1", platform: "github", label: "GitHub", url: "https://github.com/username", order: 1 },
  { id: "so2", platform: "instagram", label: "Instagram", url: "https://instagram.com/username", order: 2 },
  { id: "so3", platform: "linkedin", label: "LinkedIn", url: "https://linkedin.com/in/username", order: 3 },
  { id: "so4", platform: "youtube", label: "YouTube", url: "https://youtube.com/@username", order: 4 },
];

export const mockExperiences: Experience[] = [
  { id: "e1", role: "Frontend Developer Intern", company: "PT Teknologi Nusantara", type: "Magang", start: "2025-07", end: null, description: "Membangun antarmuka dashboard interaktif dengan Next.js dan integrasi REST API internal." },
  { id: "e2", role: "Asisten Lab Pemrograman", company: "Lab Informatika", type: "Paruh Waktu", start: "2024-09", end: "2025-06", description: "Membimbing praktikum Python dan Linux untuk mahasiswa tingkat awal." },
];

export const mockProjects: GithubProject[] = [
  { id: "p1", name: "learn-verifier", summary: "Website pribadi yang menguji pemahaman dari video tutorial memakai AI.", problem: "Menonton tutorial terasa paham, padahal belum tentu. Proyek ini mengukur pemahaman nyata lewat soal dan studi kasus yang dinilai AI.", stack: ["Next.js", "TypeScript", "Prisma", "SQLite"], repoUrl: "https://github.com/username/learn-verifier", demoUrl: null, stars: 12, updatedAt: "2026-12-09" },
  { id: "p2", name: "kasir-umkm", summary: "Aplikasi kasir ringan untuk warung dan UMKM.", problem: "Pencatatan penjualan warung masih di buku. Aplikasi ini mencatat transaksi dan stok secara offline-first.", stack: ["Laravel", "MySQL", "Alpine.js"], repoUrl: "https://github.com/username/kasir-umkm", demoUrl: "https://kasir.example.com", stars: 8, updatedAt: "2026-10-21" },
  { id: "p3", name: "log-sentinel", summary: "Skrip Python pemantau log server Linux.", problem: "Error server sering ketahuan terlambat. Skrip ini membaca log dan mengirim ringkasan ke Telegram.", stack: ["Python", "Bash", "systemd"], repoUrl: "https://github.com/username/log-sentinel", demoUrl: null, stars: 5, updatedAt: "2026-09-02" },
  { id: "p4", name: "graf-visual", summary: "Visualisasi algoritma graf untuk belajar matematika diskrit.", problem: "BFS dan Dijkstra sulit dibayangkan dari teks. Proyek ini menganimasikan langkahnya satu per satu.", stack: ["TypeScript", "Canvas"], repoUrl: "https://github.com/username/graf-visual", demoUrl: "https://graf.example.com", stars: 21, updatedAt: "2026-08-14" },
  { id: "p5", name: "dotfiles", summary: "Konfigurasi terminal, editor, dan shell pribadi.", problem: "Setup ulang laptop memakan waktu berjam-jam. Satu skrip memasang semuanya.", stack: ["Shell", "Lua"], repoUrl: "https://github.com/username/dotfiles", demoUrl: null, stars: 3, updatedAt: "2026-07-30" },
];

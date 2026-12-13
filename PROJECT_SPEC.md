# Project Blueprint: Portfolio + Website Learn + GitHub Ecosystem

Dokumen ini mencatat seluruh alur, fungsi, arsitektur koneksi, dan desain yang disepakati secara bertahap.

---

## Status Agenda Pembahasan
- [x] **1A. Fungsi Website Learn** *(Workflow per fitur lengkap & disetujui)*
- [x] **1B. Fungsi Website Portofolio** *(Lengkap & disetujui)*
- [x] **2. Koneksi antara Website Portofolio, Website Learn, & GitHub** *(Cara B: 2 app terpisah via API + kurasi repo GitHub)*
- [x] **3. Tampilan, Responsivitas, & Interaktivitas Kedua Website** *(Konsep UI Portofolio tercatat; menunggu konfirmasi final detail visual & aset karakter)*

---

## 1. Fungsi Tiap Website

### 1A. Website Learn (AI-Powered Comprehension & Mastery Verifier)
**Tujuan Utama:**
Mengukur apakah pengguna benar-benar memahami materi dari video tutorial yang dipelajari (bukan sekadar ingatan jangka pendek / meniru kode), sekaligus memetakan tingkat penguasaan (`%`) ke Website Portofolio.

**Cakupan Bidang:**
- Multi-domain / lintas bidang (tidak terbatas pada pemrograman seperti Python, tetapi juga hal umum seperti Tutorial Linux, Matematika, dan bidang lainnya).

**Alur Kerja Inti:**
1. **Input URL Video Tutorial & Deteksi Topik Otomatis (Extensible Multi-Platform + Rencana B):**
   - Saat ini fokus pada URL **YouTube**, namun memakai arsitektur *Platform Adapter* agar siap ditambah platform lain (Instagram, TikTok, atau media lainnya).
   - **Cara AI Mengetahui Topik Video (*Python vs Linux vs Python dalam Linux*):**
     - **Konteks Materi Pilihan + Analisis Isi Video:** Sistem membaca judul, deskripsi, dan transkrip/subtitle video, lalu AI mengklasifikasikan topik & irisan bidangnya (misal terdeteksi `Python 75% + Linux 25%` untuk video *"Automasi Linux dengan Python"*).
     - **Penyesuaian Soal Lintas Irisan:** Soal & studi kasus disesuaikan dengan kategori `%` yang sedang dipilih (misal menguji logika Python sambil memakai konteks perintah Linux di *Simulated Terminal*), sekaligus memberi notifikasi jika video sebenarnya lebih cocok ke kategori lain atau bisa dicatat ke dua materi.
     - **Smart Auto-Route:** Jika user menempel URL dari bar cepat tanpa memilih materi dulu, AI otomatis merekomendasikan materi yang paling cocok (atau menawarkan buat materi baru).
   - **Rencana B (Fallback):** Jika subtitle/konten video tidak tersedia atau diblokir platform, muncul input opsional catatan/transkrip manual agar AI tetap bisa membuat ujian.
2. **Pengujian Pemahaman (1 Paket Lengkap + Chat Tanya-Jawab):**
   - AI menghasilkan **1 paket soal + studi kasus** sekaligus dalam satu halaman berdasarkan video yang dipelajari + konteks riwayat materi.
   - Pengguna tetap bisa melakukan **tanya-jawab interaktif (chat)** dengan AI layaknya AI chat biasa untuk berdiskusi lebih dalam seputar materi/soal.
   - Untuk studi kasus pemrograman, pengguna menjawab dengan **teks penjelasan + potongan kode** (tanpa perlu live code execution sandbox).
3. **Evaluasi, Simulasi Logika, & Feedback Mendalam dari AI:**
   - AI menilai jawaban pengguna (benar semua, banyak salah, atau sebagian benar).
   - Output feedback AI mencakup:
     - Apa saja yang sudah dikuasai/dipahami dan apa yang masih kurang.
     - Cara/penjelasan agar materi lebih mudah dipahami.
     - Informasi penting jika ada kesalahan, alternatif cara yang lebih mudah/efisien, serta **penjelasan alur/prediksi hasil jika kode dijalankan (dry-run/trace)** atau simulasi logika sesuai bidangnya.
     - Kesimpulan apakah pengguna sudah benar-benar paham atau belum.
4. **Pengukuran Persentase Penguasaan (`%`) per Materi (Disetujui):**
   - Menggunakan **akumulasi bertahap berbasis evaluasi AI (Opsi B)**: AI menerima konteks `persentase saat ini + tingkat kesulitan video (Dasar/Menengah/Lanjut) + skor evaluasi jawaban`, lalu menghitung perubahan bertahap (*delta*, misal `+5%` atau `-2%`) beserta **alasan perubahannya** agar kenaikan/penurunan tetap stabil.
   - Setiap sesi tes video disimpan sebagai **riwayat di dalam materi tersebut** agar progres tercatat dan AI mengetahui apa yang sudah pernah dipelajari.
   - Perhitungan `%` berlaku **per kategori materi** (misal khusus Python saja, khusus Linux saja — bukan per satu video dan bukan gabungan semua materi).
   - Nilai `%` **bisa naik maupun turun** di dalam kategori materi tersebut sesuai hasil evaluasi.
   - Hasil `%` per materi disinkronkan ke Website Portofolio.
5. **Manajemen Topik Pembelajaran (CRUD), Upload Logo Skill, Profil/Sosmed, Pengalaman, Visibilitas, & Akses Pribadi (Disetujui):**
   - CRUD penuh untuk mengelompokkan materi/bidang yang dipelajari beserta nilai `%` masing-masing.
   - Setiap materi mendukung **upload gambar/logo** (ikon skill) yang akan otomatis tampil sebagai logo skill pada Website Portofolio saat materi dipublikasikan.
   - Setiap kategori materi memiliki opsi **Tampilkan di Portofolio (Ya / Tidak)** agar pengguna bisa memilih materi mana saja yang dipublikasikan ke Website Portofolio.
   - **Manajemen Profil, Akun Sosmed, & Pengalaman Kerja/Magang:** Website Learn juga menjadi pusat kelola link akun sosial media (GitHub, LinkedIn, Instagram, dll.), biodata/CV, serta CRUD riwayat pengalaman kerja/magang yang otomatis tersinkronisasi ke Website Portofolio.
   - Bersifat **pribadi** (dilindungi autentikasi agar hanya pemilik yang bisa mengakses, menguji, dan mengubah data penguasaan).

**Workflow Ringkas per Fitur (Website Learn):**
- `Auth` → Login pemilik → akses penuh dashboard, ruang uji AI, & sinkronisasi portofolio.
- `CRUD Materi + Logo` → Buat/ubah/hapus grup materi (Python, Linux, Matematika, dll.), upload gambar logo skill, pantau *Weak Points*, & atur visibilitas portofolio.
- `Video Analyzer → Generator Paket Soal` → Pilih materi → tempel URL → ekstrak konten (atau fallback manual Rencana B) → AI buat 1 paket pertanyaan + studi kasus dalam satu halaman.
- `Evaluation & AI Chat` → Jawab soal & studi kasus → submit → AI beri koreksi, poin kurang/paham, dry-run/simulasi kode, & cara paham lebih cepat → lanjut tanya-jawab bebas via chat kontekstual.
- `Mastery Engine & History Sync` → AI hitung delta `%` + alasan → simpan ke riwayat sesi materi → kirim update `%` terbaru ke Website Portofolio (jika materi berstatus tampil).
- `Re-Test & Weak Points` → Bisa mengulang uji pada video di riwayat dengan variasi soal baru, serta menyimpan ringkasan poin kelemahan terakhir (*Weak Points*) pada tiap materi.
- `Portfolio Hub (Profil, Sosmed, Pengalaman, Dynamic CV)` → Kelola biodata, data sensitif CV yang **tidak dipublikasikan** (Tanggal Lahir, Alamat, Nomor HP, Email pribadi + Kode Akses CV), CRUD link akun sosial media (masuk ke dropdown `Sosmed ▾` Navbar Portofolio), & CRUD pengalaman kerja/magang yang otomatis tersinkron ke Portofolio. Tidak perlu upload file PDF CV karena CV PDF di-generate otomatis secara live dari seluruh data terbaru.
- `Zona Refresh (Mini-Game Anti-Ngantuk)` → Akses cepat hiburan refleks (*Memory Grid / Arcade Reflex* & *60s Speed Sprint*) saat lelah/mengantuk di sela belajar agar fokus kembali segar.
- `Discovery & Feed Terjadwal (Video Pendek 06:00 + Playlist Acak + News)` →
  - **Video Pendek 06:00 Pagi:** Aktif otomatis tiap jam 06:00, menarik link video pendek relevan dari media sosial (minimal 15 video sesuai materi yang dipelajari) untuk ditonton di dalam website (beserta tombol cepat uji pemahaman jika tertarik).
  - **Saran Playlist YouTube (Jadwal Acak):** Aktif pada waktu acak untuk mencari & merekomendasikan link playlist YouTube yang levelnya pas dengan progres `%` saat ini.
  - **Tech & AI News Terjadwal:** Aktif pada jam tertentu untuk menarik berita terbaru seputar materi yang dipelajari, perkembangan AI, dan teknologi baru lengkap dengan ringkasan AI.
- `Area AI Umum (Terpisah dari Tutor Materi)` → Ruang chat AI bebas untuk topik umum, diskusi ide, riset, dan pertanyaan di luar materi ujian (tetap memakai API Key OpenRouter / GitHub Models).

### 1B. Website Portofolio
**Tujuan Utama:**
Menampilkan profil pribadi, bidang jurusan, progres penguasaan skill secara dinamis dari Website Learn, serta karya/proyek dari GitHub dengan desain sesuai kreativitas & imajinasi pemilik.

**Elemen Inti yang Wajib Ada:**
1. **Nama**
2. **Foto**
3. **Bidang Jurusan**
4. **Skill yang Dikuasai (`%`)** — menampilkan persentase penguasaan tiap materi yang nilainya berubah dinamis mengikuti sinkronisasi dari Website Learn, dilengkapi detail konteks (jumlah sesi tes & waktu terakhir diperbarui).
5. **Proyek yang Sudah Dikerjakan** — terhubung dan bersumber dari akun GitHub, dilengkapi ringkasan masalah yang diselesaikan, *tech stack*, serta link Repository & Live Demo.
6. **Akun Media Sosial**
7. **Tentang Saya (*Bio Singkat*) & Status Saat Ini** — pengenalan singkat, fokus belajar, dan status ketersediaan.
8. **Riwayat Pendidikan / Pengalaman / Pencapaian** — riwayat jurusan/kampus/sekolah, organisasi, atau sertifikasi/lomba.
9. **Kontak Langsung & Unduh CV Otomatis (*Dynamic Live PDF*)** — tidak memakai file PDF statis/upload; tombol Unduh CV men-generate PDF baru secara otomatis dari seluruh biodata, skill `%`, pengalaman, sosmed, & proyek GitHub terbaru, dilengkapi **stempel waktu terakhir portofolio diperbarui**. Data pribadi sensitif (Tanggal Lahir, Alamat, Nomor HP, Email pribadi) disimpan terpisah secara **privat (tidak dipublikasikan di web)** dan hanya disertakan/bisa diakses oleh pihak yang memiliki **Kode Akses CV**.

---

## 2. Koneksi Website Portofolio, Website Learn & GitHub

### Arsitektur Terpisah (Cara B — API & Webhook)
- **Website Learn (Private App)** dan **Website Portofolio (Public App)** dibangun sebagai **2 aplikasi terpisah** (masing-masing punya database/storage sendiri dan bisa di-deploy terpisah, misal di dalam subfolder `apps/learn` dan `apps/portfolio` atau 2 folder terpisah).
- Website Learn **terisolasi dan tidak untuk publik** (dilindungi autentikasi pribadi).

### Alur Sinkronisasi Website Learn → Website Portofolio
- Setiap kali ada perubahan `%` penguasaan setelah evaluasi AI, perubahan CRUD / toggle visibilitas materi (`Tampilkan di Portofolio = Ya/Tidak`), atau pembaruan **Profil, Akun Sosial Media, & Pengalaman Kerja/Magang**, Website Learn mengirim request terenkripsi/terautentikasi ke endpoint Website Portofolio (misal `POST /api/sync/skills` dan `POST /api/sync/profile`) dengan header `x-sync-secret` (`API_SECRET_KEY`).
- Data yang disinkronkan mencakup:
  - Materi berstatus publik: `nama_materi`, `logo_skill` (gambar hasil upload), `persentase`, `jumlah_sesi`, `waktu_update_terakhir`, dan metadata urutan/kategori.
  - Profil & Sosmed: `nama`, `jurusan`, `kampus`, `bio`, `last_updated_at`, dan daftar `akun_sosmed` (GitHub, LinkedIn, Instagram, dll.).
  - Data Privat CV *(hanya tersimpan di server & tidak pernah dikirim ke halaman publik; hanya dipakai oleh generator PDF setelah verifikasi `cv_access_code`)*: `tanggal_lahir`, `alamat`, `nomor_hp`, `email_pribadi`, `cv_access_code_hash`.
  - Pengalaman Kerja/Magang: daftar riwayat posisi, instansi, periode, dan deskripsi kontribusi.
- Website Portofolio menyimpan data tersebut secara lokal agar tetap cepat diakses pengunjung publik meskipun Website Learn sedang offline/privat.

### Alur Sinkronisasi GitHub → Website Portofolio
- Website Portofolio terhubung ke akun GitHub pemilik melalui **GitHub API** menggunakan **GitHub Personal Access Token (PAT)** di sisi server.
- **Kurasi Proyek (Repository Pilihan):** Hanya repository terpilih yang ditampilkan (misal berdasarkan GitHub Topic `portfolio` dan/atau daftar kurasi pilihan pemilik yang bisa disegarkan otomatis/manual).
- Data proyek di-*cache* di sisi server/database Portofolio (nama repo, deskripsi/ringkasan masalah, *tech stack*, link repo, link live demo, waktu update) dengan mekanisme re-sync berkala, tombol sync admin, atau webhook.

---

## 3. Tampilan, Responsivitas & Interaktivitas

### 3A. Website Learn (UI, Mini-Game Refresh, & AI Provider)
- **File Desain:** `design/learn-design.figcraft`
- **Palet Warna — *Vibrant Cobalt & Sunburst* (100% Warna Solid, Hidup, Tanpa Gradasi & Tanpa Neon):**
  - **Mode Terang (Fokus Siang Segar):** Latar putih bersih `#FFFFFF`, kartu `#F3F6FA`, aksen utama **Vibrant Cobalt Blue (`#2980B9` / `#2F6FED`)**, ditambah aksen energi fungsional **Sunburst Amber (`#E59A18`)** untuk streak/mini-game & **Fresh Emerald (`#1F9D68`)** untuk progress/sukses, teks `#111827`.
  - **Mode Gelap (Fokus Malam Tidak Ngantuk):** Latar crisp slate `#111318`, permukaan kartu `#1A1D24`, panel `#232832`, terminal/blok kode `#0A0A0A`, teks `#F5F7FA`, aksen **Cobalt Blue (`#2F6FED`)** + **Sunburst Amber (`#E59A18`)** + **Fresh Emerald (`#1F9D68`)**.
- **Tata Letak:** Floating slim icon dock + Bento Analytics Dashboard (Bar chart mingguan, Circular `%` gauge rings, Kalender Hari Aktif, Kartu Materi + Logo + Dashed `+ Tambah Materi`, dan kartu **Zona Refresh Anti-Ngantuk**), Ruang Uji Video 1 halaman (*Auto-Topic Detection*, *Simulated Terminal*, *AI Chat*), *Portfolio Hub*, *Zona Refresh Mini-Games*, dan *Private Login*.
- **AI Provider Layer (Configurable):** Menggunakan adapter OpenAI-compatible di server (`.env`: `AI_BASE_URL`, `AI_API_KEY`, `AI_MODEL`) sehingga bebas memakai API Key dari **OpenRouter**, **GitHub Models**, atau provider lain.

### 3B. Website Portofolio (UI & Interaktivitas)
- **Prinsip Anti-AI Slop (Wajib):**
  - Warna solid penuh (**tanpa gradasi, tanpa glassmorphism/blur, tanpa transparansi panel**).
  - Bentuk & tipografi berkarakter (layout asimetris/broken grid, sudut tajam/editorial non-generik, font ekspresif dengan tracking negatif pada heading + monospace untuk data teknis).
  - Responsif penuh di mobile dan desktop.
- **Dual-Identity Theme Switcher (Light Putih Rorschach ↔ Dark Red Hood):**
  - **Mode Light (Rorschach):** Menggunakan latar putih bersih solid (`#FFFFFF`), permukaan `#F5F1EB`, teks coklat tua (`#2E1605` / `#593418`), dan kombinasi aksen coklat gelap trench-coat Rorschach (`#63320D`) + hitam tinta (`#141414`). Foto pada hover/double-click menampilkan karakter **Rorschach**.
  - **Mode Dark (Red Hood):** Menggunakan basis `#0F0F0F`, surface `#1A1A1A`, teks `#F5F5F5`, dan aksen **merah darah** (`#960F14` / `#C42329`). Foto pada hover/double-click menampilkan karakter **Red Hood**.
- **Struktur & Bentuk Anti-AI Slop (File Desain: `design/portfolio-design.figcraft`):**
  - Inspirasi gabungan dari folder `referensi/`: Poster editorial bertipografi **Impact** (atau *Anton/Bebas Neue* di web) di belakang foto + aksen tulisan tangan **Segoe Script** + isi **Poppins**.
  - **Dropdown `Sosmed ▾` di Navbar:** Tautan akun sosial media yang dikelola & disinkronkan dari Website Learn muncul dalam menu dropdown dari satu button **`Sosmed ▾`** di navbar atas (tidak di bawah biodata).
  - **Tanpa garis pembatas**, **tanpa bundaran/titik kecil dekoratif** di samping teks, dan **tanpa tombol filter** (*Semua/Python/Linux*) di bagian proyek.
  - Tombol switch Light/Dark berbentuk **toggle switch ikon-saja** (tanpa teks di dalamnya).
  - **Daftar Skill Berjalan Horizontal (*Marquee*):** Tepat di bawah biodata terdapat barisan logo skill (hasil upload dari CRUD Website Learn) yang berjalan secara horizontal dilengkapi animasi `%` dan detail evaluasi saat hover/klik.
  - **Bagian Pengalaman Kerja / Magang:** Menampilkan riwayat kerja/magang yang dikelola dan disinkronkan dari Website Learn.
  - **Karya & Proyek GitHub:** Disajikan dalam format *Curved Arc Showcase Carousel* (kartu melengkung asimetris dengan kartu fokus di tengah; jika karya lebih dari 3, bisa digeser/swipe/drag atau pakai tombol `<` `>` dengan indikator angka seperti `02 / 07` — tanpa titik/bundaran indikator). Klik kartu untuk membuka modal solid berisi penjelasan proyek.
  - Background *micro-grid* halus `22px` yang bereaksi mengikuti kursor (*Crosshair Red Hood Merah Darah* di Dark ↔ *Inkblot Simetris Rorschach Hitam-Coklat* di Light Putih `#FFFFFF`).
- **Interactive Photo Reveal (Hover Spotlight + Double-Click Swap):**
  - Saat kursor diarahkan (*hover*) ke foto profil, hanya area lingkaran kecil mengikuti posisi kursor (`clip-path: circle(...)` solid tanpa blur) yang menyingkap karakter alter-ego sesuai mode aktif.
  - Saat foto di-**klik 2 kali (double-click)**, seluruh foto berubah menjadi karakter fiksi tersebut (Rorschach / Red Hood); double-click ulang mengembalikan ke foto asli. *(Di mobile/touch: mendukung double-tap/toggle).*
- **Interactive Cursor Background:**
  - Latar belakang bereaksi terhadap arah kursor secara geometris/solid (tanpa `radial-gradient` atau glow transparan), menyesuaikan konsep **Rorschach** (pola simetri inkblot/dot-matrix) vs **Red Hood** (koordinat/reticle taktikal).
- **Animasi Skill (`%`) & Proyek GitHub:**
  - Setiap skill dari Website Learn memiliki animasi bar/meter solid dan angka `%`.
  - Kartu proyek GitHub memiliki gerakan/interaksi saat hover & tampil, dan saat **diklik** membuka panel/modal solid berisi penjelasan lengkap proyek tersebut.

---

## 4. Tech Stack Final (Diputuskan 10 Des 2026)

**Bahasa:** TypeScript di seluruh lapisan (frontend, backend, worker, kontrak sinkronisasi) → satu bahasa, tipe data payload sinkron dijamin identik di kedua app.

| Lapisan | Website Portofolio (publik, port 3000) | Website Learn (privat, port 3001) |
|---|---|---|
| Framework | Next.js 15 (App Router) + React 19 | Next.js 15 (App Router) + React 19 |
| Styling & Animasi | Tailwind CSS v4 + Framer Motion | Tailwind CSS v4 + Framer Motion |
| Backend | Next.js Route Handlers (`/api/sync/*`, `/api/cv`, `/api/github`) | Next.js Route Handlers + Server Actions |
| Database | SQLite + Prisma (DB sendiri, cache data publik) | SQLite + Prisma (DB sendiri, data privat) |
| Auth | Tanpa login publik; `x-sync-secret` (HMAC) untuk endpoint sync; Kode Akses CV di-hash bcrypt | Login pemilik tunggal: password bcrypt + session cookie JWT (`jose`) + middleware |
| Integrasi | GitHub REST API (Octokit, PAT di server, kurasi topic `portfolio`, cache + revalidate) | AI OpenAI-compatible (`openai` SDK → OpenRouter / GitHub Models via `.env`), YouTube Data API + transkrip (Platform Adapter) |
| PDF CV | `@react-pdf/renderer` di route handler (data live + stempel `lastUpdatedAt`) | Tombol unduh memanggil generator yang sama via proxy |
| Penjadwal | — | Worker Node terpisah `node-cron` (06:00 shorts, playlist acak, news) |
| Validasi | Zod (skema dari `packages/shared`) | Zod (skema dari `packages/shared`) |

**Struktur Monorepo (npm workspaces):**
```
Portofolio/
├─ apps/portfolio   → Next.js publik
├─ apps/learn       → Next.js privat
└─ packages/shared  → tipe + skema Zod payload sinkron + data contoh
```
**Koneksi:** Learn → `POST {PORTFOLIO_URL}/api/sync/skills|profile` (header `x-sync-secret`) → Portofolio simpan ke DB sendiri → halaman publik membaca DB lokal (tetap jalan walau Learn offline). GitHub → Portofolio via server-side fetch.

**Alasan:** Next.js menyatukan frontend + backend dalam satu proyek per app (deploy terpisah sesuai Cara B), SQLite+Prisma ringan untuk pemilik tunggal & mudah migrasi ke PostgreSQL, Framer Motion untuk animasi spring/ease kustom, dan paket `shared` mencegah payload sinkron tidak cocok antar app.

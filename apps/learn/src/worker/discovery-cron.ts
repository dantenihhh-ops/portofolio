import cron from "node-cron";
import { refreshNews, refreshPlaylists, refreshShorts } from "../lib/discovery-service";

/**
 * Standalone Discovery Cron Worker untuk Website Learn.
 * Jalankan dengan: `npm run worker -w @eco/learn`
 *
 * Jadwal:
 * 1. `0 6 * * *` (06:00 setiap hari) -> refresh >=15 video pendek sesuai materi user.
 * 2. `0 * * * *` (cek tiap jam) -> pemicu acak 1x per hari untuk saran playlist YouTube sesuai % progres.
 * 3. `0 7,19 * * *` (07:00 & 19:00) -> refresh berita Tech & AI News.
 */

let lastPlaylistDay = "";
let plannedPlaylistHour = 9 + Math.floor(Math.random() * 11); // acak antara 09:00 - 19:00

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

console.log("[Discovery Worker] Aktif. Menunggu jadwal cron...");
console.log(`[Discovery Worker] Target jam acak playlist hari ini: ${String(plannedPlaylistHour).padStart(2, "0")}:00`);

// 1. Video Pendek 06:00 harian
cron.schedule("0 6 * * *", async () => {
  try {
    const count = await refreshShorts("06:00");
    console.log(`[Discovery Worker] [06:00] Video pendek diperbarui: ${count} item.`);
  } catch (err) {
    console.error("[Discovery Worker] Gagal refresh shorts:", err);
  }
});

// 2. Cek tiap jam untuk jadwal acak harian Saran Playlist YouTube
cron.schedule("0 * * * *", async () => {
  const now = new Date();
  const day = todayKey();
  if (lastPlaylistDay !== day && now.getHours() === 0) {
    plannedPlaylistHour = 9 + Math.floor(Math.random() * 11);
    console.log(`[Discovery Worker] Jadwal acak playlist baru hari ini: ${String(plannedPlaylistHour).padStart(2, "0")}:00`);
  }

  if (lastPlaylistDay !== day && now.getHours() >= plannedPlaylistHour) {
    try {
      const foundAt = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
      const count = await refreshPlaylists(foundAt);
      lastPlaylistDay = day;
      console.log(`[Discovery Worker] [${foundAt}] Saran playlist diperbarui: ${count} item.`);
    } catch (err) {
      console.error("[Discovery Worker] Gagal refresh playlists:", err);
    }
  }
});

// 3. Tech & AI News 07:00 & 19:00
cron.schedule("0 7,19 * * *", async () => {
  const edition = new Date().getHours() >= 15 ? "19:00" : "07:00";
  try {
    const count = await refreshNews(edition);
    console.log(`[Discovery Worker] [${edition}] Tech & AI News diperbarui: ${count} item.`);
  } catch (err) {
    console.error("[Discovery Worker] Gagal refresh news:", err);
  }
});

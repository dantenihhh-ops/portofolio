"use client";

import { useRef, useState } from "react";
import type { Experience, PublicProfile, SocialLink } from "@eco/shared";
import {
  IconDownload,
  IconEdit,
  IconLock,
  IconPlus,
  IconSync,
  IconTerminal,
  IconTrash,
  IconUpload,
} from "@/components/icons";
import { useMateri } from "@/components/materi-store";
import {
  Button,
  Card,
  Chip,
  ConfirmDialog,
  Field,
  inputCls,
  Modal,
  SectionTitle,
  Switch,
  useToast,
} from "@/components/ui";
import type { PrivateCvForm, SyncLogLine } from "@/lib/types";
import { cn } from "@/lib/utils";

interface HubProps {
  initialProfile: PublicProfile;
  initialSocials: SocialLink[];
  initialExperiences: Experience[];
  initialPrivateCv: PrivateCvForm;
  initialSyncLog: SyncLogLine[];
}

const EXP_TYPES: Experience["type"][] = ["Magang", "Kerja", "Paruh Waktu", "Freelance", "Organisasi"];

type PhotoSlotKey = "photoUrl" | "lightAlterPhotoUrl" | "darkAlterPhotoUrl";

const PHOTO_SLOTS: {
  key: PhotoSlotKey;
  title: string;
  subtitle: string;
  defaultLabel: string;
  badgeText: string;
  badgeCls: string;
}[] = [
  {
    key: "photoUrl",
    title: "Foto Utama Anda",
    subtitle: "Tampil di Hero Portofolio (Light & Dark)",
    defaultLabel: "Default: /assets/profile.jpg",
    badgeText: "Utama",
    badgeCls: "bg-cobalt-soft text-cobalt",
  },
  {
    key: "lightAlterPhotoUrl",
    title: "Karakter Mode Light — Rorschach",
    subtitle: "Kartu alter-ego saat Portofolio di mode terang",
    defaultLabel: "Default: /assets/rorschach.jpg",
    badgeText: "Light",
    badgeCls: "bg-amber-soft text-amber",
  },
  {
    key: "darkAlterPhotoUrl",
    title: "Karakter Mode Dark — Red Hood",
    subtitle: "Kartu alter-ego saat Portofolio di mode gelap",
    defaultLabel: "Default: /assets/redhood.jpg",
    badgeText: "Dark",
    badgeCls: "bg-coral-soft text-coral",
  },
];

function resizeImageToJpegDataUrl(file: File, maxW = 800, maxH = 1066, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        let { width, height } = img;
        const ratio = Math.min(maxW / width, maxH / height, 1);
        width = Math.max(1, Math.round(width * ratio));
        height = Math.max(1, Math.round(height * ratio));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          URL.revokeObjectURL(objectUrl);
          reject(new Error("Canvas tidak tersedia"));
          return;
        }
        ctx.fillStyle = "#111111";
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL("image/jpeg", quality);
        URL.revokeObjectURL(objectUrl);
        resolve(dataUrl);
      } catch (err) {
        URL.revokeObjectURL(objectUrl);
        reject(err);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Gagal memuat file gambar"));
    };
    img.src = objectUrl;
  });
}

export function HubView({
  initialProfile,
  initialSocials,
  initialExperiences,
  initialPrivateCv,
  initialSyncLog,
}: HubProps) {
  const { materi, update: updateMateri } = useMateri();
  const toast = useToast();

  // Profil publik
  const [profile, setProfile] = useState<PublicProfile>(initialProfile);
  // Data privat CV
  const [privateCv, setPrivateCv] = useState<PrivateCvForm>(initialPrivateCv);
  // Sosial media CRUD
  const [socials, setSocials] = useState<SocialLink[]>(initialSocials);
  const [socialModalOpen, setSocialModalOpen] = useState(false);
  const [editingSocial, setEditingSocial] = useState<SocialLink | null>(null);
  const [socialPlatform, setSocialPlatform] = useState("");
  const [socialLabel, setSocialLabel] = useState("");
  const [socialUrl, setSocialUrl] = useState("");
  const [deleteSocial, setDeleteSocial] = useState<SocialLink | null>(null);

  // Pengalaman CRUD
  const [experiences, setExperiences] = useState<Experience[]>(initialExperiences);
  const [expModalOpen, setExpModalOpen] = useState(false);
  const [editingExp, setEditingExp] = useState<Experience | null>(null);
  const [expRole, setExpRole] = useState("");
  const [expCompany, setExpCompany] = useState("");
  const [expType, setExpType] = useState<Experience["type"]>("Magang");
  const [expStart, setExpStart] = useState("");
  const [expEnd, setExpEnd] = useState("");
  const [expDesc, setExpDesc] = useState("");
  const [deleteExp, setDeleteExp] = useState<Experience | null>(null);

  // Sync API Log
  const [syncLog, setSyncLog] = useState<SyncLogLine[]>(initialSyncLog);
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPhotoKey, setSavingPhotoKey] = useState<PhotoSlotKey | null>(null);
  const [downloadingCv, setDownloadingCv] = useState(false);
  const [syncingGithub, setSyncingGithub] = useState(false);
  const [githubSyncInfo, setGithubSyncInfo] = useState<{
    synced: number;
    source: string;
    summary: string;
  } | null>(null);

  const photoInputRefs = useRef<Record<PhotoSlotKey, HTMLInputElement | null>>({
    photoUrl: null,
    lightAlterPhotoUrl: null,
    darkAlterPhotoUrl: null,
  });

  const publicMateri = materi.filter((m) => m.showInPortfolio);

  const persistProfile = async (nextProfile: PublicProfile, successMsg: string) => {
    const res = await fetch("/api/hub/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: nextProfile.name,
        githubUsername: nextProfile.githubUsername,
        major: nextProfile.major,
        campus: nextProfile.campus,
        bio: nextProfile.bio,
        status: nextProfile.status,
        photoUrl: nextProfile.photoUrl ?? null,
        lightAlterPhotoUrl: nextProfile.lightAlterPhotoUrl ?? null,
        darkAlterPhotoUrl: nextProfile.darkAlterPhotoUrl ?? null,
        birthDate: privateCv.birthDate,
        phone: privateCv.phone,
        address: privateCv.address,
        personalEmail: privateCv.personalEmail,
        cvAccessCode: privateCv.accessCode,
      }),
    });
    const data = (await res.json()) as {
      ok?: boolean;
      error?: string;
      profile?: PublicProfile;
      logs?: SyncLogLine[];
      sync?: { profile: { ok: boolean; summary: string }; skills: { ok: boolean; summary: string } };
    };
    if (!res.ok || !data.ok) {
      toast(data.error ?? "Gagal menyimpan profil", "coral");
      return false;
    }
    if (data.profile) setProfile(data.profile);
    setPrivateCv((prev) => ({ ...prev, accessCode: "" }));
    if (data.logs) setSyncLog(data.logs);
    const synced = data.sync?.profile.ok && data.sync?.skills.ok;
    toast(
      synced ? successMsg : `${successMsg} (tersimpan lokal, Portofolio offline)`,
      synced ? "emerald" : "amber",
    );
    return true;
  };

  const handlePhotoUpload = async (key: PhotoSlotKey, file: File | undefined) => {
    if (!file || savingPhotoKey) return;
    if (!file.type.startsWith("image/")) {
      toast("File harus berupa gambar (JPG, PNG, WebP).", "coral");
      return;
    }
    setSavingPhotoKey(key);
    try {
      const dataUrl = await resizeImageToJpegDataUrl(file, 800, 1066, 0.82);
      const nextProfile: PublicProfile = { ...profile, [key]: dataUrl };
      setProfile(nextProfile);
      await persistProfile(nextProfile, "Foto tersimpan & tersinkron ke Portofolio");
    } catch (err) {
      toast(err instanceof Error ? err.message : "Gagal memproses foto", "coral");
    } finally {
      setSavingPhotoKey(null);
      const inputEl = photoInputRefs.current[key];
      if (inputEl) inputEl.value = "";
    }
  };

  const handlePhotoReset = async (key: PhotoSlotKey) => {
    if (savingPhotoKey) return;
    setSavingPhotoKey(key);
    try {
      const nextProfile: PublicProfile = { ...profile, [key]: null };
      setProfile(nextProfile);
      await persistProfile(nextProfile, "Foto direset ke default Portofolio");
    } catch {
      toast("Gagal mereset foto", "coral");
    } finally {
      setSavingPhotoKey(null);
    }
  };

  const handleSaveAndSync = async (e: React.FormEvent) => {
    e.preventDefault();
    if (savingProfile) return;
    setSavingProfile(true);
    try {
      await persistProfile(profile, "Profil tersimpan & tersinkron ke Portofolio");
    } catch {
      toast("Gagal menghubungi server Hub", "coral");
    } finally {
      setSavingProfile(false);
    }
  };

  const handleSyncGithub = async () => {
    if (syncingGithub) return;
    setSyncingGithub(true);
    try {
      const res = await fetch("/api/hub/github-sync", { method: "POST" });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        result?: {
          ok: boolean;
          statusCode: number;
          synced: number;
          source: string;
          summary: string;
        };
        logs?: SyncLogLine[];
      };
      if (data.logs) setSyncLog(data.logs);
      if (res.ok && data.ok && data.result) {
        setGithubSyncInfo({
          synced: data.result.synced,
          source: data.result.source,
          summary: data.result.summary,
        });
        const sourceLabel = data.result.source === "topic" ? "topic portfolio" : data.result.source;
        toast(
          `Berhasil sync ${data.result.synced} repo GitHub (sumber: ${sourceLabel})`,
          "emerald",
        );
      } else {
        toast(
          data.result?.summary ?? data.error ?? "Gagal menyinkronkan repo GitHub ke Portofolio",
          data.result?.statusCode === 503 ? "amber" : "coral",
        );
      }
    } catch {
      toast("Gagal menghubungi endpoint sync GitHub", "coral");
    } finally {
      setSyncingGithub(false);
    }
  };

  const handleDownloadCv = async () => {
    if (downloadingCv) return;
    setDownloadingCv(true);
    try {
      const res = await fetch("/api/hub/cv");
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        toast(data.error ?? "Gagal mengunduh CV Live dari Portofolio", "amber");
        return;
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `CV-${profile.name.replace(/\s+/g, "-") || "Live"}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      toast("CV Live (PDF) berhasil diunduh", "emerald");
    } catch {
      toast("Gagal menghubungi proxy CV", "coral");
    } finally {
      setDownloadingCv(false);
    }
  };

  /* Socials CRUD handlers */
  const openAddSocial = () => {
    setEditingSocial(null);
    setSocialPlatform("");
    setSocialLabel("");
    setSocialUrl("");
    setSocialModalOpen(true);
  };
  const openEditSocial = (s: SocialLink) => {
    setEditingSocial(s);
    setSocialPlatform(s.platform);
    setSocialLabel(s.label);
    setSocialUrl(s.url);
    setSocialModalOpen(true);
  };
  const saveSocial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!socialPlatform.trim() || !socialUrl.trim()) return;
    try {
      const isEdit = Boolean(editingSocial);
      const res = await fetch("/api/hub/socials", {
        method: isEdit ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          isEdit
            ? {
                id: editingSocial!.id,
                platform: socialPlatform.trim(),
                label: socialLabel.trim() || socialPlatform.trim(),
                url: socialUrl.trim(),
              }
            : {
                platform: socialPlatform.trim(),
                label: socialLabel.trim() || socialPlatform.trim(),
                url: socialUrl.trim(),
              },
        ),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string; social?: SocialLink; logs?: SyncLogLine[] };
      if (!res.ok || !data.ok || !data.social) {
        toast(data.error ?? "Gagal menyimpan akun sosial media", "coral");
        return;
      }
      if (isEdit) {
        setSocials((list) => list.map((item) => (item.id === editingSocial!.id ? data.social! : item)));
        toast("Akun sosial media diperbarui", "cobalt");
      } else {
        setSocials((list) => [...list, data.social!]);
        toast("Akun sosial media ditambahkan", "emerald");
      }
      if (data.logs) setSyncLog(data.logs);
      setSocialModalOpen(false);
    } catch {
      toast("Gagal menghubungi API sosial media", "coral");
    }
  };

  /* Experience CRUD handlers */
  const openAddExp = () => {
    setEditingExp(null);
    setExpRole("");
    setExpCompany("");
    setExpType("Magang");
    setExpStart("");
    setExpEnd("");
    setExpDesc("");
    setExpModalOpen(true);
  };
  const openEditExp = (ex: Experience) => {
    setEditingExp(ex);
    setExpRole(ex.role);
    setExpCompany(ex.company);
    setExpType(ex.type);
    setExpStart(ex.start);
    setExpEnd(ex.end ?? "");
    setExpDesc(ex.description);
    setExpModalOpen(true);
  };
  const saveExp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!expRole.trim() || !expCompany.trim()) return;
    const payload = {
      role: expRole.trim(),
      company: expCompany.trim(),
      type: expType,
      start: expStart.trim() || "2026",
      end: expEnd.trim() ? expEnd.trim() : null,
      description: expDesc.trim(),
    };
    try {
      const isEdit = Boolean(editingExp);
      const res = await fetch("/api/hub/experiences", {
        method: isEdit ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(isEdit ? { id: editingExp!.id, ...payload } : payload),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        experience?: Experience;
        logs?: SyncLogLine[];
      };
      if (!res.ok || !data.ok || !data.experience) {
        toast(data.error ?? "Gagal menyimpan pengalaman", "coral");
        return;
      }
      if (isEdit) {
        setExperiences((list) => list.map((item) => (item.id === editingExp!.id ? data.experience! : item)));
        toast("Pengalaman diperbarui", "cobalt");
      } else {
        setExperiences((list) => [data.experience!, ...list]);
        toast("Pengalaman ditambahkan", "emerald");
      }
      if (data.logs) setSyncLog(data.logs);
      setExpModalOpen(false);
    } catch {
      toast("Gagal menghubungi API pengalaman", "coral");
    }
  };

  return (
    <div className="space-y-6">
      {/* Baris Atas: Profil Publik (7) + Data Privat CV (5) */}
      <form onSubmit={handleSaveAndSync} className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Profil Publik */}
        <Card className="space-y-4 lg:col-span-7">
          <SectionTitle
            kicker="Tampil di Website Portofolio"
            title="Profil Publik"
            right={<Chip className="bg-emerald-soft text-emerald">Publik</Chip>}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Nama Lengkap">
              <input
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className={inputCls}
              />
            </Field>
            <Field label="Username GitHub">
              <input
                value={profile.githubUsername}
                onChange={(e) => setProfile({ ...profile, githubUsername: e.target.value })}
                placeholder="username-github"
                className={inputCls}
              />
            </Field>
            <Field label="Jurusan">
              <input
                value={profile.major}
                onChange={(e) => setProfile({ ...profile, major: e.target.value })}
                className={inputCls}
              />
            </Field>
            <Field label="Kampus / Institusi">
              <input
                value={profile.campus}
                onChange={(e) => setProfile({ ...profile, campus: e.target.value })}
                className={inputCls}
              />
            </Field>
          </div>

          <Field label="Status Saat Ini">
            <input
              value={profile.status}
              onChange={(e) => setProfile({ ...profile, status: e.target.value })}
              placeholder="Contoh: Terbuka untuk magang Software Engineering"
              className={inputCls}
            />
          </Field>

          <Field label="Tentang Saya">
            <textarea
              rows={3}
              value={profile.bio}
              onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              className={inputCls}
            />
          </Field>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <Button type="button" variant="soft" disabled={downloadingCv} onClick={handleDownloadCv}>
              <IconDownload size={16} />
              {downloadingCv ? "Mengunduh CV…" : "Unduh CV Live (PDF) ↓"}
            </Button>
            <Button type="submit" variant="emerald" disabled={savingProfile}>
              <IconSync size={16} />
              {savingProfile ? "Menyimpan & Sync…" : "Simpan & Sync Profil"}
            </Button>
          </div>
        </Card>

        {/* Data Privat CV — Border Amber */}
        <div className="space-y-4 rounded-[24px] border-2 border-amber bg-surface p-5 lg:col-span-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-amber">Khusus Pemilik</p>
              <h2 className="text-lg font-bold text-ink">Data Privat CV</h2>
            </div>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-amber-soft text-amber">
              <IconLock size={17} />
            </span>
          </div>

          <p className="rounded-2xl bg-amber-soft px-3.5 py-2.5 text-xs font-semibold text-amber">
            Tidak dipublikasikan · hanya untuk pemilik &amp; pemegang kode akses
          </p>

          <div className="space-y-3">
            <Field label="Tanggal Lahir">
              <input
                type="date"
                value={privateCv.birthDate}
                onChange={(e) => setPrivateCv({ ...privateCv, birthDate: e.target.value })}
                className={inputCls}
              />
            </Field>
            <Field label="Nomor HP / WhatsApp">
              <input
                value={privateCv.phone}
                onChange={(e) => setPrivateCv({ ...privateCv, phone: e.target.value })}
                className={inputCls}
              />
            </Field>
            <Field label="Email Pribadi">
              <input
                type="email"
                value={privateCv.personalEmail}
                onChange={(e) => setPrivateCv({ ...privateCv, personalEmail: e.target.value })}
                className={inputCls}
              />
            </Field>
            <Field label="Alamat Lengkap">
              <textarea
                rows={2}
                value={privateCv.address}
                onChange={(e) => setPrivateCv({ ...privateCv, address: e.target.value })}
                className={inputCls}
              />
            </Field>
            <Field
              label="Kode Akses Unduh CV"
              hint="Dibagikan hanya ke HRD / perekrut terpilih untuk mengunduh CV lengkap."
            >
              <input
                type="password"
                value={privateCv.accessCode}
                onChange={(e) => setPrivateCv({ ...privateCv, accessCode: e.target.value })}
                placeholder="Atur kode akses rahasia…"
                className={inputCls}
              />
            </Field>
          </div>
        </div>
      </form>

      {/* Kartu Foto Profil & Karakter Alter-Ego (Portofolio) */}
      <Card className="space-y-4">
        <SectionTitle
          kicker="Visual identitas Portofolio"
          title="Foto Profil & Karakter Alter-Ego (Portofolio)"
          right={<Chip className="bg-cobalt-soft text-cobalt font-mono">3:4 · Auto-Sync</Chip>}
        />
        <p className="text-xs leading-relaxed text-muted">
          Unggah foto kustom (otomatis dikompres ke maks 800×1066 JPEG agar cepat tersinkron ke Portofolio meski sedang offline).
          Klik <span className="font-semibold text-ink">Reset Default</span> untuk kembali memakai aset bawaan Portofolio.
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {PHOTO_SLOTS.map((slot) => {
            const currentUrl = profile[slot.key] ?? null;
            const isBusy = savingPhotoKey === slot.key;
            return (
              <div
                key={slot.key}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-line bg-bg p-4"
              >
                <div>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <h3 className="text-xs font-bold text-ink">{slot.title}</h3>
                    <Chip className={slot.badgeCls}>{slot.badgeText}</Chip>
                  </div>
                  <p className="mb-3 text-[11px] text-muted">{slot.subtitle}</p>

                  {/* Preview 3:4 Solid */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-line bg-panel">
                    {currentUrl ? (
                      <img
                        src={currentUrl}
                        alt={slot.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center">
                        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-surface text-muted">
                          <IconUpload size={18} />
                        </span>
                        <p className="text-xs font-bold text-ink">Menggunakan Default</p>
                        <p className="font-mono text-[10px] text-muted">{slot.defaultLabel}</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <input
                    ref={(el) => {
                      photoInputRefs.current[slot.key] = el;
                    }}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handlePhotoUpload(slot.key, e.target.files?.[0])}
                  />
                  <Button
                    type="button"
                    variant="primary"
                    disabled={Boolean(savingPhotoKey)}
                    onClick={() => photoInputRefs.current[slot.key]?.click()}
                    className="flex-1 px-3 py-2 text-xs"
                  >
                    <IconUpload size={14} />
                    {isBusy ? "Menyimpan…" : currentUrl ? "Ganti Foto" : "Unggah Foto"}
                  </Button>
                  <Button
                    type="button"
                    variant="soft"
                    disabled={Boolean(savingPhotoKey) || !currentUrl}
                    onClick={() => handlePhotoReset(slot.key)}
                    className="px-3 py-2 text-xs"
                  >
                    Reset Default
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Kartu Repositori GitHub Pilihan */}
      <Card className="space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-muted">
              Integrasi GitHub → Portofolio
            </p>
            <h2 className="text-lg font-bold text-ink">Repositori GitHub Pilihan</h2>
            <p className="max-w-2xl text-xs leading-relaxed text-muted">
              Menarik repositori publik dari akun{" "}
              <span className="rounded-md bg-panel px-1.5 py-0.5 font-mono font-semibold text-ink">
                @{profile.githubUsername || "dantenihhh-ops"}
              </span>{" "}
              ke Website Portofolio. Repo bertag topic{" "}
              <span className="rounded-md bg-cobalt-soft px-1.5 py-0.5 font-mono font-semibold text-cobalt">
                portfolio
              </span>{" "}
              diprioritaskan; jika belum ada, otomatis mengambil repo teratas (<span className="font-mono">top-repos</span>).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {githubSyncInfo && (
              <Chip className="bg-emerald-soft text-emerald font-mono">
                {githubSyncInfo.synced} repo · {githubSyncInfo.source}
              </Chip>
            )}
            <Button type="button" variant="primary" disabled={syncingGithub} onClick={handleSyncGithub}>
              <IconSync size={16} />
              {syncingGithub ? "Menyinkronkan GitHub…" : "Sync Proyek GitHub ↻"}
            </Button>
          </div>
        </div>
      </Card>

      {/* Baris Tengah: Akun Sosial Media (5) + Pengalaman Kerja & Magang (7) */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Sosial Media CRUD */}
        <Card className="space-y-4 lg:col-span-5">
          <SectionTitle
            kicker="Tampil di navbar Portofolio (Sosmed ▾)"
            title="Akun Sosial Media"
            right={
              <Button variant="primary" onClick={openAddSocial} className="px-3 py-1.5 text-xs">
                <IconPlus size={14} />
                Tambah
              </Button>
            }
          />

          <div className="space-y-2.5">
            {socials.map((s) => (
              <div
                key={s.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-bg px-4 py-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-ink">{s.platform}</p>
                  <p className="truncate font-mono text-[11px] text-muted">{s.url}</p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openEditSocial(s)}
                    aria-label={`Ubah ${s.platform}`}
                    className="rounded-lg p-1.5 text-muted hover:bg-panel hover:text-ink"
                  >
                    <IconEdit size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteSocial(s)}
                    aria-label={`Hapus ${s.platform}`}
                    className="rounded-lg p-1.5 text-muted hover:bg-coral-soft hover:text-coral"
                  >
                    <IconTrash size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Pengalaman Kerja & Magang CRUD */}
        <Card className="space-y-4 lg:col-span-7">
          <SectionTitle
            kicker="Riwayat karier & CV"
            title="Pengalaman Kerja & Magang"
            right={
              <Button variant="primary" onClick={openAddExp} className="px-3 py-1.5 text-xs">
                <IconPlus size={14} />
                Tambah
              </Button>
            }
          />

          <div className="space-y-3">
            {experiences.map((ex) => (
              <div key={ex.id} className="rounded-2xl border border-line bg-bg p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-bold text-ink">{ex.role}</h3>
                      <Chip className="bg-cobalt-soft text-cobalt">{ex.type}</Chip>
                    </div>
                    <p className="mt-0.5 text-xs font-semibold text-muted">
                      {ex.company} · {ex.start} – {ex.end ?? "Sekarang"}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => openEditExp(ex)}
                      aria-label={`Ubah ${ex.role}`}
                      className="rounded-lg p-1.5 text-muted hover:bg-panel hover:text-ink"
                    >
                      <IconEdit size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteExp(ex)}
                      aria-label={`Hapus ${ex.role}`}
                      className="rounded-lg p-1.5 text-muted hover:bg-coral-soft hover:text-coral"
                    >
                      <IconTrash size={15} />
                    </button>
                  </div>
                </div>
                {ex.description && <p className="mt-2 text-xs leading-relaxed text-muted">{ex.description}</p>}
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* Baris Bawah: Ringkasan Visibilitas Materi (5) + Sync API Log Terminal (7) */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Card className="space-y-3 lg:col-span-5">
          <SectionTitle
            kicker="Kontrol sinkronisasi"
            title="Visibilitas Materi"
            right={
              <Chip className="bg-emerald-soft text-emerald font-mono">
                {publicMateri.length}/{materi.length} publik
              </Chip>
            }
          />
          <div className="space-y-2">
            {materi.map((m) => (
              <div
                key={m.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-bg px-3.5 py-2.5"
              >
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-ink">{m.name}</p>
                  <p className="font-mono text-[11px] text-muted">
                    {m.percent}% · {m.level}
                  </p>
                </div>
                <Switch
                  checked={m.showInPortfolio}
                  label={`Sinkronkan ${m.name}`}
                  onChange={(v) => {
                    updateMateri(m.id, { showInPortfolio: v });
                    toast(
                      v ? `${m.name} akan ikut tersinkron` : `${m.name} tidak ikut tersinkron`,
                      v ? "emerald" : "cobalt",
                    );
                  }}
                />
              </div>
            ))}
          </div>
        </Card>

        {/* Sync API Log Solid #0A0A0A */}
        <div className="flex flex-col overflow-hidden rounded-[24px] border border-line bg-terminal text-term-text lg:col-span-7">
          <div className="flex items-center justify-between border-b border-line bg-[#14171d] px-5 py-3.5">
            <div className="flex items-center gap-2">
              <IconTerminal size={16} className="text-term-green" />
              <span className="font-mono text-xs font-bold text-white">Sync API Log</span>
            </div>
            <span className="font-mono text-[11px] text-muted">
              Last Updated: {profile.lastUpdatedAt.slice(0, 16).replace("T", " ")}
            </span>
          </div>

          <div className="scroll-thin flex-1 space-y-2 overflow-y-auto p-5 font-mono text-xs leading-relaxed">
            {syncLog.map((line, i) => (
              <div key={`${line.time}-${i}`} className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <span className="text-muted">[{line.time}]</span>
                <span className="font-bold text-cobalt">{line.method}</span>
                <span className="text-white">{line.path}</span>
                <span className="text-muted">→</span>
                <span className={cn("font-bold", line.status === 200 ? "text-term-green" : "text-term-amber")}>
                  {line.status} {line.status === 200 ? "OK" : line.status === 304 ? "NOT MODIFIED" : line.status === 503 ? "OFFLINE" : "ERR"}
                </span>
                <span className="text-muted">· {line.note}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal Sosmed */}
      <Modal
        open={socialModalOpen}
        onClose={() => setSocialModalOpen(false)}
        title={editingSocial ? "Ubah Akun Sosial Media" : "Tambah Akun Sosial Media"}
      >
        <form onSubmit={saveSocial} className="space-y-4">
          <Field label="Platform">
            <input
              required
              value={socialPlatform}
              onChange={(e) => setSocialPlatform(e.target.value)}
              placeholder="Contoh: GitHub, LinkedIn, Instagram"
              className={inputCls}
            />
          </Field>
          <Field label="Label / Handle">
            <input
              value={socialLabel}
              onChange={(e) => setSocialLabel(e.target.value)}
              placeholder="Contoh: @username"
              className={inputCls}
            />
          </Field>
          <Field label="URL Profil">
            <input
              required
              type="url"
              value={socialUrl}
              onChange={(e) => setSocialUrl(e.target.value)}
              placeholder="https://..."
              className={inputCls}
            />
          </Field>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="ghost" onClick={() => setSocialModalOpen(false)}>
              Batal
            </Button>
            <Button type="submit" variant="primary">
              Simpan
            </Button>
          </div>
        </form>
      </Modal>

      {/* Modal Pengalaman */}
      <Modal
        open={expModalOpen}
        onClose={() => setExpModalOpen(false)}
        title={editingExp ? "Ubah Pengalaman" : "Tambah Pengalaman"}
      >
        <form onSubmit={saveExp} className="space-y-4">
          <Field label="Peran / Jabatan">
            <input
              required
              value={expRole}
              onChange={(e) => setExpRole(e.target.value)}
              placeholder="Contoh: Backend Developer Intern"
              className={inputCls}
            />
          </Field>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label="Perusahaan / Organisasi">
              <input
                required
                value={expCompany}
                onChange={(e) => setExpCompany(e.target.value)}
                className={inputCls}
              />
            </Field>
            <Field label="Tipe">
              <select
                value={expType}
                onChange={(e) => setExpType(e.target.value as Experience["type"])}
                className={inputCls}
              >
                {EXP_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </Field>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label="Mulai">
              <input
                value={expStart}
                onChange={(e) => setExpStart(e.target.value)}
                placeholder="Contoh: Jun 2026"
                className={inputCls}
              />
            </Field>
            <Field label="Selesai (kosongkan jika masih berjalan)">
              <input
                value={expEnd}
                onChange={(e) => setExpEnd(e.target.value)}
                placeholder="Contoh: Agu 2026"
                className={inputCls}
              />
            </Field>
          </div>
          <Field label="Ringkasan Kontribusi">
            <textarea
              rows={3}
              value={expDesc}
              onChange={(e) => setExpDesc(e.target.value)}
              className={inputCls}
            />
          </Field>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="ghost" onClick={() => setExpModalOpen(false)}>
              Batal
            </Button>
            <Button type="submit" variant="primary">
              Simpan
            </Button>
          </div>
        </form>
      </Modal>

      {/* Konfirmasi Hapus Sosmed */}
      <ConfirmDialog
        open={Boolean(deleteSocial)}
        title="Hapus Akun Sosial Media?"
        message={`Tautan "${deleteSocial?.platform ?? ""}" akan dihapus dari dropdown Sosmed Portofolio.`}
        onConfirm={async () => {
          if (deleteSocial) {
            const target = deleteSocial;
            setSocials((list) => list.filter((s) => s.id !== target.id));
            try {
              const res = await fetch(`/api/hub/socials?id=${encodeURIComponent(target.id)}`, { method: "DELETE" });
              const data = (await res.json()) as { logs?: SyncLogLine[] };
              if (data.logs) setSyncLog(data.logs);
              toast("Akun sosial media dihapus", "coral");
            } catch {
              toast("Gagal menghapus akun sosial media", "coral");
            }
          }
        }}
        onClose={() => setDeleteSocial(null)}
      />

      {/* Konfirmasi Hapus Pengalaman */}
      <ConfirmDialog
        open={Boolean(deleteExp)}
        title="Hapus Pengalaman?"
        message={`Pengalaman "${deleteExp?.role ?? ""}" di ${deleteExp?.company ?? ""} akan dihapus.`}
        onConfirm={async () => {
          if (deleteExp) {
            const target = deleteExp;
            setExperiences((list) => list.filter((x) => x.id !== target.id));
            try {
              const res = await fetch(`/api/hub/experiences?id=${encodeURIComponent(target.id)}`, {
                method: "DELETE",
              });
              const data = (await res.json()) as { logs?: SyncLogLine[] };
              if (data.logs) setSyncLog(data.logs);
              toast("Pengalaman dihapus", "coral");
            } catch {
              toast("Gagal menghapus pengalaman", "coral");
            }
          }
        }}
        onClose={() => setDeleteExp(null)}
      />
    </div>
  );
}

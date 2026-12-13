"use client";

import { useState } from "react";
import type { Experience, PublicProfile, SocialLink } from "@eco/shared";
import {
  IconDownload,
  IconEdit,
  IconLock,
  IconPlus,
  IconSync,
  IconTerminal,
  IconTrash,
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
import { cn, uid } from "@/lib/utils";

interface HubProps {
  initialProfile: PublicProfile;
  initialSocials: SocialLink[];
  initialExperiences: Experience[];
  initialPrivateCv: PrivateCvForm;
  initialSyncLog: SyncLogLine[];
}

const EXP_TYPES: Experience["type"][] = ["Magang", "Kerja", "Paruh Waktu", "Freelance", "Organisasi"];

function nowClock() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}:${String(d.getSeconds()).padStart(2, "0")}`;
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

  const publicMateri = materi.filter((m) => m.showInPortfolio);

  const handleSaveAndSync = (e: React.FormEvent) => {
    e.preventDefault();
    const stamp = new Date().toISOString();
    setProfile((p) => ({ ...p, lastUpdatedAt: stamp }));
    setSyncLog((prev) => [
      {
        time: nowClock(),
        method: "POST",
        path: "/api/sync/profile",
        status: 200,
        note: `profil + ${socials.length} sosmed + ${experiences.length} pengalaman · Last Updated: ${stamp.slice(0, 16).replace("T", " ")}`,
      },
      {
        time: nowClock(),
        method: "POST",
        path: "/api/sync/skills",
        status: 200,
        note: `${publicMateri.length} materi publik terkirim`,
      },
      ...prev,
    ]);
    toast("Profil tersimpan (pratinjau). Sinkronisasi otomatis aktif di tahap backend.", "emerald");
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
  const saveSocial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!socialPlatform.trim() || !socialUrl.trim()) return;
    if (editingSocial) {
      setSocials((list) =>
        list.map((item) =>
          item.id === editingSocial.id
            ? { ...item, platform: socialPlatform.trim(), label: socialLabel.trim() || socialPlatform.trim(), url: socialUrl.trim() }
            : item,
        ),
      );
      toast("Akun sosial media diperbarui", "cobalt");
    } else {
      setSocials((list) => [
        ...list,
        {
          id: uid("soc"),
          platform: socialPlatform.trim(),
          label: socialLabel.trim() || socialPlatform.trim(),
          url: socialUrl.trim(),
          order: list.length + 1,
        },
      ]);
      toast("Akun sosial media ditambahkan", "emerald");
    }
    setSocialModalOpen(false);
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
  const saveExp = (e: React.FormEvent) => {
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
    if (editingExp) {
      setExperiences((list) => list.map((item) => (item.id === editingExp.id ? { ...item, ...payload } : item)));
      toast("Pengalaman diperbarui", "cobalt");
    } else {
      setExperiences((list) => [{ id: uid("exp"), ...payload }, ...list]);
      toast("Pengalaman ditambahkan", "emerald");
    }
    setExpModalOpen(false);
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
            <Button
              type="button"
              variant="soft"
              onClick={() => toast("Unduh CV Live (PDF) aktif di tahap backend", "amber")}
            >
              <IconDownload size={16} />
              Unduh CV Live (PDF) ↓
            </Button>
            <Button type="submit" variant="emerald">
              <IconSync size={16} />
              Simpan &amp; Sync Profil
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
                  {line.status} {line.status === 200 ? "OK" : "NOT MODIFIED"}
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
        onConfirm={() => {
          if (deleteSocial) {
            setSocials((list) => list.filter((s) => s.id !== deleteSocial.id));
            toast("Akun sosial media dihapus", "coral");
          }
        }}
        onClose={() => setDeleteSocial(null)}
      />

      {/* Konfirmasi Hapus Pengalaman */}
      <ConfirmDialog
        open={Boolean(deleteExp)}
        title="Hapus Pengalaman?"
        message={`Pengalaman "${deleteExp?.role ?? ""}" di ${deleteExp?.company ?? ""} akan dihapus.`}
        onConfirm={() => {
          if (deleteExp) {
            setExperiences((list) => list.filter((x) => x.id !== deleteExp.id));
            toast("Pengalaman dihapus", "coral");
          }
        }}
        onClose={() => setDeleteExp(null)}
      />
    </div>
  );
}

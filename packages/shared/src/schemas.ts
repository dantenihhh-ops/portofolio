import { z } from "zod";

/**
 * Kontrak sinkronisasi Website Learn -> Website Portofolio.
 * Kedua app WAJIB memakai skema ini agar payload selalu cocok.
 */

export const SkillSyncItem = z.object({
  id: z.string(),
  name: z.string().min(1),
  slug: z.string().min(1),
  logoUrl: z.string().nullable(),
  percent: z.number().min(0).max(100),
  sessions: z.number().int().min(0),
  lastDelta: z.number(),
  level: z.enum(["Dasar", "Menengah", "Lanjut"]),
  updatedAt: z.string(),
  order: z.number().int(),
});
export type SkillSyncItem = z.infer<typeof SkillSyncItem>;

export const SkillSyncPayload = z.object({
  skills: z.array(SkillSyncItem),
  sentAt: z.string(),
});
export type SkillSyncPayload = z.infer<typeof SkillSyncPayload>;

export const SocialLink = z.object({
  id: z.string(),
  platform: z.string().min(1),
  label: z.string().min(1),
  url: z.string().url(),
  order: z.number().int(),
});
export type SocialLink = z.infer<typeof SocialLink>;

export const Experience = z.object({
  id: z.string(),
  role: z.string().min(1),
  company: z.string().min(1),
  type: z.enum(["Magang", "Kerja", "Paruh Waktu", "Freelance", "Organisasi"]),
  start: z.string(),
  end: z.string().nullable(),
  description: z.string(),
});
export type Experience = z.infer<typeof Experience>;

export const PublicProfile = z.object({
  name: z.string().min(1),
  githubUsername: z.string(),
  major: z.string(),
  campus: z.string(),
  bio: z.string(),
  status: z.string(),
  photoUrl: z.string().nullable(),
  lightAlterPhotoUrl: z.string().nullable().optional(),
  darkAlterPhotoUrl: z.string().nullable().optional(),
  lastUpdatedAt: z.string(),
});
export type PublicProfile = z.infer<typeof PublicProfile>;

/** Data privat: hanya di server, tidak pernah dikirim ke halaman publik. */
export const PrivateCvData = z.object({
  birthDate: z.string(),
  phone: z.string(),
  address: z.string(),
  personalEmail: z.string().email(),
  cvAccessCodeHash: z.string(),
});
export type PrivateCvData = z.infer<typeof PrivateCvData>;

export const ProfileSyncPayload = z.object({
  profile: PublicProfile,
  socials: z.array(SocialLink),
  experiences: z.array(Experience),
  privateCv: PrivateCvData.optional(),
  sentAt: z.string(),
});
export type ProfileSyncPayload = z.infer<typeof ProfileSyncPayload>;

export const GithubProject = z.object({
  id: z.string(),
  name: z.string(),
  summary: z.string(),
  problem: z.string(),
  stack: z.array(z.string()),
  repoUrl: z.string(),
  demoUrl: z.string().nullable(),
  stars: z.number().int(),
  updatedAt: z.string(),
});
export type GithubProject = z.infer<typeof GithubProject>;

export const SYNC_HEADER = "x-sync-secret";

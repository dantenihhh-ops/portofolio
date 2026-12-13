import {
  mockExperiences,
  mockProfile,
  mockProjects,
  mockSkills,
  mockSocials,
  type Experience,
  type GithubProject,
  type PublicProfile,
  type SkillSyncItem,
  type SocialLink,
} from "@eco/shared";

/**
 * Konfigurasi aset foto utama & alter-ego.
 * Cukup ganti path di sini jika foto asli (misal /assets/photo.png) sudah tersedia.
 */
export const PHOTO_CONFIG = {
  defaultPhoto: "/assets/photo.svg",
  lightAlterEgo: "/assets/rorschach.svg",
  darkAlterEgo: "/assets/redhood.svg",
} as const;

/**
 * Lapisan akses data portofolio.
 * Saat backend Prisma & sinkronisasi Website Learn aktif,
 * cukup ubah implementasi fungsi di file ini tanpa menyentuh komponen UI.
 */
export async function getProfile(): Promise<PublicProfile> {
  return mockProfile;
}

export async function getSkills(): Promise<SkillSyncItem[]> {
  return [...mockSkills].sort((a, b) => a.order - b.order);
}

export async function getSocials(): Promise<SocialLink[]> {
  return [...mockSocials].sort((a, b) => a.order - b.order);
}

export async function getExperiences(): Promise<Experience[]> {
  return mockExperiences;
}

export async function getProjects(): Promise<GithubProject[]> {
  return mockProjects;
}

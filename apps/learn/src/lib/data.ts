/**
 * Lapisan akses data. Saat ini mengembalikan mock; tahap backend cukup mengganti
 * isi fungsi ini dengan query Prisma / fetch tanpa mengubah komponen.
 */
import { mockExperiences, mockProfile, mockSocials } from "@eco/shared";
import type { Experience, PublicProfile, SocialLink } from "@eco/shared";
import {
  generalSuggestions,
  mockActiveDays,
  mockConversations,
  mockEvaluation,
  mockExam,
  mockMateri,
  mockNews,
  mockPlaylists,
  mockPrivateCv,
  mockSessions,
  mockShorts,
  mockSpeedQuestions,
  mockStreak,
  mockSyncLog,
  mockTutorChat,
  mockWeekly,
} from "./mock";
import type {
  ActiveDay,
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

const clone = <T,>(v: T): T => structuredClone(v);

export async function getMateri(): Promise<Materi[]> {
  return clone(mockMateri);
}
export async function getSessions(): Promise<StudySession[]> {
  return clone(mockSessions);
}
export async function getWeeklyActivity(): Promise<WeeklyActivity[]> {
  return clone(mockWeekly);
}
export async function getActiveDays(): Promise<ActiveDay[]> {
  return clone(mockActiveDays);
}
export async function getStreak() {
  return clone(mockStreak);
}
export async function getExamPackage(_url: string, _materiId: string | "auto"): Promise<ExamPackage> {
  return clone(mockExam);
}
export async function getEvaluation(): Promise<Evaluation> {
  return clone(mockEvaluation);
}
export async function getTutorGreeting() {
  return clone(mockTutorChat);
}
export async function getShorts(): Promise<ShortVideo[]> {
  return clone(mockShorts);
}
export async function getPlaylists(): Promise<PlaylistSuggestion[]> {
  return clone(mockPlaylists);
}
export async function getNews(): Promise<NewsItem[]> {
  return clone(mockNews);
}
export async function getConversations(): Promise<Conversation[]> {
  return clone(mockConversations);
}
export async function getGeneralSuggestions(): Promise<string[]> {
  return clone(generalSuggestions);
}
export async function getSpeedQuestions(): Promise<SpeedQuestion[]> {
  return clone(mockSpeedQuestions);
}
export async function getProfile(): Promise<PublicProfile> {
  return clone(mockProfile);
}
export async function getSocials(): Promise<SocialLink[]> {
  return clone(mockSocials);
}
export async function getExperiences(): Promise<Experience[]> {
  return clone(mockExperiences);
}
export async function getPrivateCv(): Promise<PrivateCvForm> {
  return clone(mockPrivateCv);
}
export async function getSyncLog(): Promise<SyncLogLine[]> {
  return clone(mockSyncLog);
}

export function getAiProviderLabel(): string {
  return process.env.AI_PROVIDER_LABEL ?? "OpenRouter / GitHub Models";
}

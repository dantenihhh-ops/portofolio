import type { SkillSyncItem } from "@eco/shared";

export type Level = SkillSyncItem["level"];

/** Materi = SkillSyncItem + data khusus Learn (tidak semua ikut sinkron). */
export interface Materi extends SkillSyncItem {
  description: string;
  showInPortfolio: boolean;
  weakPoints: string[];
  tone: "cobalt" | "amber" | "emerald" | "coral";
  nextReviewAt: string | null;
  reviewIntervalDays: number;
}

export interface StudySession {
  id: string;
  materiId: string;
  materiName: string;
  videoUrl: string;
  videoTitle: string;
  platform: "YouTube" | "Instagram" | "TikTok";
  score: number;
  delta: number;
  date: string;
}

export interface WeeklyActivity {
  day: string;
  minutes: number;
}

export interface ActiveDay {
  date: string;
  level: 0 | 1 | 2 | 3 | 4;
  minutes: number;
}

export type QuizQuestion =
  | { id: string; type: "mcq"; question: string; options: string[]; answerIndex: number }
  | { id: string; type: "short"; question: string; hint: string };

export interface CaseStudy {
  title: string;
  prompt: string;
  starterCode: string;
  language: string;
}

export interface TerminalStep {
  command: string;
  output: string;
  explanation_tool: string;
  explanation_strategy: string;
  sokudo_instruction: string;
}

export interface TopicMix {
  name: string;
  percent: number;
  tone: Materi["tone"];
}

export interface ExamPackage {
  videoTitle: string;
  topicMix: TopicMix[];
  recommendation: string;
  questions: QuizQuestion[];
  caseStudy: CaseStudy;
  terminal: TerminalStep[];
}

export interface Evaluation {
  score: number;
  materiName: string;
  before: number;
  after: number;
  delta: number;
  reason: string;
  mastered: string[];
  weak: string[];
  easierWay: string;
  dryRun: string[];
  verdict: "paham" | "belum";
}

export interface ChatMessage {
  id: string;
  role: "user" | "ai";
  content: string;
}

export interface ShortVideo {
  id: string;
  title: string;
  platform: "YouTube Shorts" | "Instagram Reels" | "TikTok";
  materi: string;
  duration: string;
  tone: Materi["tone"];
  url?: string;
  channel?: string;
}

export interface PlaylistSuggestion {
  id: string;
  title: string;
  channel: string;
  videos: number;
  level: Level;
  materi: string;
  matchPercent: number;
  foundAt: string;
  url: string;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  time: string;
  tag: "materi" | "ai" | "teknologi";
  materi?: string;
  url?: string;
}

export interface Conversation {
  id: string;
  title: string;
  updated: string;
  messages: ChatMessage[];
}

export interface SpeedQuestion {
  q: string;
  options: string[];
  answer: number;
  materi: string;
}

export interface PrivateCvForm {
  birthDate: string;
  phone: string;
  address: string;
  personalEmail: string;
  accessCode: string;
}

export interface SyncLogLine {
  time: string;
  method: "POST" | "GET";
  path: string;
  status: number;
  note: string;
}

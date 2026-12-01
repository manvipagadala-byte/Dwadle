export type Difficulty = "beginner" | "intermediate" | "advanced";
export type Mood = "curious" | "inspired" | "excited" | "confused" | "calm" | "challenged";

export interface Topic {
  _id: string;
  title: string;
  category: string;
  difficulty: Difficulty;
  readingTimeMinutes: number;
  description: string;
  interestingReason: string;
  quote: string;
  quoteAuthor: string;
  wikipedia: { summary: string; imageUrl: string | null; articleUrl: string | null } | null;
  youtube: { videoId: string | null; title: string | null; thumbnailUrl: string | null } | null;
  randomConnection: { name: string; category: string; blurb: string };
  aiQuestions: string[];
  rabbitHole: { title: string; level: string; reason: string }[];
  dateAssigned: string;
}

export interface JournalEntry {
  _id: string;
  topicId: string;
  topicTitle: string;
  topicCategory: string;
  date: string;
  creativeConnectionText: string;
  reflectionText: string;
  voiceTranscriptRaw?: string;
  mood: Mood | null;
  isFavorite: boolean;
  isBookmarked: boolean;
  tags: string[];
  readingTimeMinutes: number;
}

export interface Settings {
  darkMode: boolean;
  dailyReminderEnabled: boolean;
  dailyReminderTime: string;
  preferredCategories: string[];
  excludedCategories: string[];
  readingGoalMinutes: number;
  streak: { current: number; longest: number; lastCompletedDate: string | null };
}

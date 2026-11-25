export interface Topic {
  title: string;
  subtitle: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  readingTime: number;
  explanation: string;
  whyItMatters: string;
  quote: string;
  imageUrl: string;
  wikipedia: {
    pageTitle: string;
    pageId: number;
    canonicalUrl: string;
    summary: string;
    thumbnail: string | null;
    description: string | null;
  } | null;
}

export interface CreativeConnection {
  concept: string;
  category: string;
  userReflection: string;
}

export interface CreationChallenge {
  type: string;
  description: string;
  userResponse: string;
}

export interface JournalEntry {
  _id?: string;
  date: Date;
  topic: Topic;
  creativeConnection: CreativeConnection;
  creationChallenge: CreationChallenge;
  reflection: string;
  voiceReflection?: {
    transcript: string;
    audioUrl?: string;
  };
  mood?: 'curious' | 'amazed' | 'thoughtful' | 'inspired' | 'calm' | 'confused';
  tags: string[];
  isFavorite: boolean;
  timeSpentLearning: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Analytics {
  currentStreak: number;
  longestStreak: number;
  topicsExplored: number;
  categoriesExplored: string[];
  hoursSpentLearning: number;
  favoriteCategory: string;
  learningCalendar: {
    date: Date;
    completed: boolean;
    topic: string;
  }[];
}

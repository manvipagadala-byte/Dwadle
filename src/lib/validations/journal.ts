import { z } from 'zod';

// Topic schema
const TopicSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  subtitle: z.string().default(''),
  category: z.string().min(1, 'Category is required'),
  difficulty: z.enum(['beginner', 'intermediate', 'advanced']),
  readingTime: z.number().min(1, 'Reading time must be at least 1 minute'),
  explanation: z.string().min(1, 'Explanation is required'),
  whyItMatters: z.string().min(1, 'Why it matters is required'),
  quote: z.string().min(1, 'Quote is required'),
  imageUrl: z.string().url('Image URL must be valid'),
  wikipedia: z.object({
    pageTitle: z.string().optional(),
    pageId: z.number().optional(),
    canonicalUrl: z.string().url().optional(),
    summary: z.string().optional(),
    thumbnail: z.string().url().nullable().optional(),
    description: z.string().nullable().optional(),
  }).nullable().optional(),
});

// Creative Connection schema
const CreativeConnectionSchema = z.object({
  concept: z.string().min(1, 'Concept is required'),
  category: z.string().min(1, 'Category is required'),
  userReflection: z.string().default(''),
});

// Creation Challenge schema
const CreationChallengeSchema = z.object({
  type: z.string().min(1, 'Challenge type is required'),
  description: z.string().min(1, 'Challenge description is required'),
  userResponse: z.string().default(''),
});

// Voice Reflection schema
const VoiceReflectionSchema = z.object({
  transcript: z.string().min(1, 'Transcript is required'),
  audioUrl: z.string().url().optional(),
}).optional();

// Mood schema
const MoodSchema = z.enum(['curious', 'amazed', 'thoughtful', 'inspired', 'calm', 'confused']).optional();

// Main Journal Entry schema
export const JournalEntrySchema = z.object({
  userId: z.string().optional(),
  date: z.string().or(z.date()).transform(val => typeof val === 'string' ? new Date(val) : val),
  topic: TopicSchema,
  creativeConnection: CreativeConnectionSchema,
  creationChallenge: CreationChallengeSchema,
  reflection: z.string().min(1, 'Reflection is required'),
  voiceReflection: VoiceReflectionSchema,
  mood: MoodSchema,
  tags: z.array(z.string()).default([]),
  isFavorite: z.boolean().default(false),
  timeSpentLearning: z.number().min(0, 'Time spent learning must be non-negative').default(0),
});

// Create Journal Entry schema (for POST)
export const CreateJournalEntrySchema = JournalEntrySchema.omit({
  _id: true,
  createdAt: true,
  updatedAt: true,
});

// Update Journal Entry schema (for PUT)
export const UpdateJournalEntrySchema = JournalEntrySchema.partial().extend({
  _id: z.string().optional(),
});

// Favorite toggle schema (for PATCH)
export const FavoriteToggleSchema = z.object({
  isFavorite: z.boolean(),
});

// Query params schema for filtering
export const JournalQuerySchema = z.object({
  category: z.string().optional(),
  mood: MoodSchema,
  favorites: z.enum(['true', 'false']).optional(),
  tags: z.string().optional(),
  sortBy: z.enum(['newest', 'oldest', 'mostTime', 'alphabetical']).default('newest'),
  search: z.string().optional(),
});

// Types inferred from schemas
export type JournalEntry = z.infer<typeof JournalEntrySchema>;
export type CreateJournalEntry = z.infer<typeof CreateJournalEntrySchema>;
export type UpdateJournalEntry = z.infer<typeof UpdateJournalEntrySchema>;
export type FavoriteToggle = z.infer<typeof FavoriteToggleSchema>;
export type JournalQuery = z.infer<typeof JournalQuerySchema>;

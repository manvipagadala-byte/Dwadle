import mongoose, { Schema, Model } from 'mongoose';

interface ITopic {
  title: string;
  subtitle: string;
  category: string;
  difficulty: string;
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

interface ICreativeConnection {
  concept: string;
  category: string;
  userReflection?: string;
}

interface ICreationChallenge {
  type: string;
  description: string;
  userResponse?: string;
}

interface IVoiceReflection {
  transcript: string;
  audioUrl?: string;
}

interface IJournalEntry {
  userId?: mongoose.Types.ObjectId;
  date: Date;
  topic: ITopic;
  creativeConnection: ICreativeConnection;
  creationChallenge: ICreationChallenge;
  reflection: string;
  voiceReflection?: IVoiceReflection;
  mood?: string;
  tags: string[];
  isFavorite: boolean;
  timeSpentLearning: number;
  createdAt: Date;
  updatedAt: Date;
}

const TopicSchema = new Schema<ITopic>({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  category: { type: String, required: true },
  difficulty: { type: String, required: true },
  readingTime: { type: Number, required: true },
  explanation: { type: String, required: true },
  whyItMatters: { type: String, required: true },
  quote: { type: String, required: true },
  imageUrl: { type: String, required: true },
  wikipedia: {
    pageTitle: String,
    pageId: Number,
    canonicalUrl: String,
    summary: String,
    thumbnail: String,
    description: String,
  },
});

const CreativeConnectionSchema = new Schema<ICreativeConnection>({
  concept: { type: String, required: true },
  category: { type: String, required: true },
  userReflection: { type: String, default: '' },
});

const CreationChallengeSchema = new Schema<ICreationChallenge>({
  type: { type: String, required: true },
  description: { type: String, required: true },
  userResponse: { type: String, default: '' },
});

const VoiceReflectionSchema = new Schema<IVoiceReflection>({
  transcript: { type: String, required: true },
  audioUrl: { type: String },
});

const JournalEntrySchema = new Schema<IJournalEntry>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      index: true,
    },
    date: {
      type: Date,
      required: true,
      index: true,
    },
    topic: {
      type: TopicSchema,
      required: true,
    },
    creativeConnection: {
      type: CreativeConnectionSchema,
      required: true,
    },
    creationChallenge: {
      type: CreationChallengeSchema,
      required: true,
    },
    reflection: {
      type: String,
      required: true,
    },
    voiceReflection: {
      type: VoiceReflectionSchema,
    },
    mood: {
      type: String,
      enum: ['curious', 'amazed', 'thoughtful', 'inspired', 'calm', 'confused'],
    },
    tags: {
      type: [String],
      default: [],
    },
    isFavorite: {
      type: Boolean,
      default: false,
      index: true,
    },
    timeSpentLearning: {
      type: Number,
      required: true,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const JournalEntry: Model<IJournalEntry> =
  mongoose.models.JournalEntry ||
  mongoose.model<IJournalEntry>('JournalEntry', JournalEntrySchema);

export default JournalEntry;

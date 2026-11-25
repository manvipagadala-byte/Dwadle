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
  generatedAt: Date;
  usedCount: number;
  lastUsedAt: Date;
}

const TopicSchema = new Schema<ITopic>(
  {
    title: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true,
    },
    subtitle: {
      type: String,
      default: '',
    },
    category: {
      type: String,
      required: true,
    },
    difficulty: {
      type: String,
      required: true,
      enum: ['beginner', 'intermediate', 'advanced'],
    },
    readingTime: {
      type: Number,
      required: true,
    },
    explanation: {
      type: String,
      required: true,
    },
    whyItMatters: {
      type: String,
      required: true,
    },
    quote: {
      type: String,
      required: true,
    },
    imageUrl: {
      type: String,
      required: true,
    },
    wikipedia: {
      pageTitle: String,
      pageId: Number,
      canonicalUrl: String,
      summary: String,
      thumbnail: String,
      description: String,
    },
    generatedAt: {
      type: Date,
      default: Date.now,
    },
    usedCount: {
      type: Number,
      default: 0,
    },
    lastUsedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

const Topic: Model<ITopic> =
  mongoose.models.Topic || mongoose.model<ITopic>('Topic', TopicSchema);

export default Topic;

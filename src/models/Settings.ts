import mongoose, { Schema, Model } from 'mongoose';

interface ILearningCalendarEntry {
  date: Date;
  completed: boolean;
  topic: string;
}

interface IAnalytics {
  currentStreak: number;
  longestStreak: number;
  topicsExplored: number;
  categoriesExplored: string[];
  hoursSpentLearning: number;
  favoriteCategory: string;
  learningCalendar: ILearningCalendarEntry[];
}

interface ISettings {
  userId: mongoose.Types.ObjectId;
  analytics: IAnalytics;
  createdAt: Date;
  updatedAt: Date;
}

const LearningCalendarEntrySchema = new Schema<ILearningCalendarEntry>({
  date: { type: Date, required: true },
  completed: { type: Boolean, default: false },
  topic: { type: String, required: true },
});

const AnalyticsSchema = new Schema<IAnalytics>({
  currentStreak: {
    type: Number,
    default: 0,
  },
  longestStreak: {
    type: Number,
    default: 0,
  },
  topicsExplored: {
    type: Number,
    default: 0,
  },
  categoriesExplored: {
    type: [String],
    default: [],
  },
  hoursSpentLearning: {
    type: Number,
    default: 0,
  },
  favoriteCategory: {
    type: String,
    default: '',
  },
  learningCalendar: {
    type: [LearningCalendarEntrySchema],
    default: [],
  },
});

const SettingsSchema = new Schema<ISettings>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true,
    },
    analytics: {
      type: AnalyticsSchema,
      default: () => ({
        currentStreak: 0,
        longestStreak: 0,
        topicsExplored: 0,
        categoriesExplored: [],
        hoursSpentLearning: 0,
        favoriteCategory: '',
        learningCalendar: [],
      }),
    },
  },
  {
    timestamps: true,
  }
);

const Settings: Model<ISettings> =
  mongoose.models.Settings || mongoose.model<ISettings>('Settings', SettingsSchema);

export default Settings;

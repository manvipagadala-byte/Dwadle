import mongoose, { Schema, Model } from 'mongoose';

interface IUser {
  email: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
  settings: {
    theme: 'light' | 'dark' | 'auto';
    dailyReminder: boolean;
    reminderTime: string;
    language: string;
  };
  preferences: {
    favoriteCategories: string[];
    difficulty: 'beginner' | 'intermediate' | 'advanced';
  };
}

const UserSchema = new Schema<IUser>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    settings: {
      theme: {
        type: String,
        enum: ['light', 'dark', 'auto'],
        default: 'auto',
      },
      dailyReminder: {
        type: Boolean,
        default: false,
      },
      reminderTime: {
        type: String,
        default: '09:00',
      },
      language: {
        type: String,
        default: 'en',
      },
    },
    preferences: {
      favoriteCategories: {
        type: [String],
        default: [],
      },
      difficulty: {
        type: String,
        enum: ['beginner', 'intermediate', 'advanced'],
        default: 'intermediate',
      },
    },
  },
  {
    timestamps: true,
  }
);

const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);

export default User;

import { Schema, model, models, type Model } from "mongoose";

const SettingsSchema = new Schema({
  singletonKey: { type: String, default: "singleton", unique: true },
  darkMode: { type: Boolean, default: false },
  dailyReminderEnabled: { type: Boolean, default: false },
  dailyReminderTime: { type: String, default: "09:00" },
  preferredCategories: { type: [String], default: [] },
  excludedCategories: { type: [String], default: [] },
  readingGoalMinutes: { type: Number, default: 10 },
  streak: {
    current: { type: Number, default: 0 },
    longest: { type: Number, default: 0 },
    lastCompletedDate: { type: String, default: null },
  },
});

export const Settings: Model<any> = models.Settings || model("Settings", SettingsSchema);

export async function getOrCreateSettings() {
  return Settings.findOneAndUpdate(
    { singletonKey: "singleton" },
    { $setOnInsert: { singletonKey: "singleton" } },
    { upsert: true, new: true }
  );
}

import { Schema, model, models, type Model } from "mongoose";

const JournalEntrySchema = new Schema(
  {
    topicId: { type: Schema.Types.ObjectId, ref: "Topic", required: true, unique: true },
    topicTitle: { type: String, required: true },
    topicCategory: { type: String, required: true },
    date: { type: Date, default: Date.now },
    creativeConnectionText: { type: String, default: "" },
    reflectionText: { type: String, default: "" },
    voiceTranscriptRaw: { type: String, default: "" },
    mood: { type: String, default: null },
    isFavorite: { type: Boolean, default: false },
    isBookmarked: { type: Boolean, default: false },
    tags: { type: [String], default: [] },
    readingTimeMinutes: { type: Number, default: 0 },
  },
  { timestamps: true }
);
JournalEntrySchema.index({ date: -1 });

export const JournalEntry: Model<any> = models.JournalEntry || model("JournalEntry", JournalEntrySchema);

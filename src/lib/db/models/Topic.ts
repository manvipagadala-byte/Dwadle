import { Schema, model, models, type Model } from "mongoose";

const TopicSchema = new Schema({
  title: { type: String, required: true },
  titleNormalized: { type: String, required: true, unique: true },
  category: { type: String, required: true },
  difficulty: { type: String, enum: ["beginner", "intermediate", "advanced"], default: "intermediate" },
  readingTimeMinutes: { type: Number, default: 5 },
  description: { type: String, required: true },
  interestingReason: { type: String, default: "" },
  quote: { type: String, default: "" },
  quoteAuthor: { type: String, default: "" },
  wikipedia: { type: Schema.Types.Mixed, default: null },
  youtube: { type: Schema.Types.Mixed, default: null },
  article: { type: Schema.Types.Mixed, default: null },
  randomConnection: {
    name: { type: String, required: true },
    category: { type: String, default: "" },
    blurb: { type: String, default: "" },
  },
  aiQuestions: { type: [String], default: [] },
  rabbitHole: { type: [{ title: String, level: String, reason: String }], default: [] },
  dateAssigned: { type: Date, required: true, unique: true },
  createdAt: { type: Date, default: Date.now },
});

export const Topic: Model<any> = models.Topic || model("Topic", TopicSchema);

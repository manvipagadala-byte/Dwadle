import { NextResponse } from "next/server";
import { exampleTopic } from "@/data/exampleTopic";
import { generateTopic } from "@/services/gemini";
import { enrichTopicWithWikipedia } from "@/services/wikipedia";
import Topic from "@/models/Topic";
import connectDB from "@/lib/db";

export async function POST(request: Request) {
  try {
    await connectDB();

    let previousTopicTitles: string[] = [];

    try {
      const body = await request.json();
      previousTopicTitles = body.previousTopics || [];
    } catch {}

    let generatedTopic;

    if (process.env.USE_MOCK_TOPIC === "true") {
      console.log("🟡 Using Mock Topic");
      generatedTopic = exampleTopic;
    } else {
      console.log("🟢 Using Gemini Topic");

      if (previousTopicTitles.length === 0) {
        const usedTopics = await Topic.find()
          .select("title")
          .sort({ lastUsedAt: -1 })
          .limit(50);

        previousTopicTitles = usedTopics.map((t) => t.title);
      }

      generatedTopic = await generateTopic(previousTopicTitles);
    }

    const enrichedTopic = await enrichTopicWithWikipedia(generatedTopic);

    await Topic.findOneAndUpdate(
      { title: enrichedTopic.title },
      {
        ...enrichedTopic,
        lastUsedAt: new Date(),
        $inc: { usedCount: 1 },
      },
      {
        upsert: true,
        new: true,
      }
    );

    return NextResponse.json({
      success: true,
      source:
        process.env.USE_MOCK_TOPIC === "true"
          ? "mock"
          : "gemini",
      topic: enrichedTopic,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to generate topic",
      },
      {
        status: 500,
      }
    );
  }
}
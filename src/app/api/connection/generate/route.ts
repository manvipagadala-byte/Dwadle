import { NextResponse } from "next/server";
import { generateCreativeConnection } from "@/services/gemini";
import { exampleConnection } from "@/data/exampleConnection";

export async function POST(request: Request) {
  try {
    let topicTitle = "Black Holes";

    try {
      const body = await request.json();
      topicTitle = body.topicTitle || topicTitle;
    } catch {}

    let connection;

    if (process.env.USE_MOCK_TOPIC === "true") {
      console.log("🟡 Using Mock Connection");
      connection = exampleConnection;
    } else {
      console.log("🟢 Using Gemini Connection");
      connection = await generateCreativeConnection(topicTitle);
    }

    return NextResponse.json({
      success: true,
      source:
        process.env.USE_MOCK_TOPIC === "true"
          ? "mock"
          : "gemini",
      connection,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to generate connection",
      },
      {
        status: 500,
      }
    );
  }
}
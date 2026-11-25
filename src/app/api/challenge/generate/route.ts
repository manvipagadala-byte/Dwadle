import { NextResponse } from "next/server";
import { generateCreationChallenge } from "@/services/gemini";
import { exampleChallenge } from "@/data/exampleChallenge";

export async function POST(request: Request) {
  try {
    let topicTitle = "Black Holes";
    let connectionConcept = "Origami";

    try {
      const body = await request.json();

      topicTitle = body.topicTitle || topicTitle;
      connectionConcept =
        body.connectionConcept || connectionConcept;
    } catch {}

    let challenge;

    if (process.env.USE_MOCK_TOPIC === "true") {
      console.log("🟡 Using Mock Challenge");
      challenge = exampleChallenge;
    } else {
      console.log("🟢 Using Gemini Challenge");
      challenge = await generateCreationChallenge(
        topicTitle,
        connectionConcept
      );
    }

    return NextResponse.json({
      success: true,
      source:
        process.env.USE_MOCK_TOPIC === "true"
          ? "mock"
          : "gemini",
      challenge,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to generate challenge",
      },
      {
        status: 500,
      }
    );
  }
}
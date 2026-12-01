import { generateJSON } from "./gemini";

export interface RandomConnection { name: string; category: string; blurb: string }

export function generateRandomConnection(title: string, category: string) {
  return generateJSON<RandomConnection>(
    `Today's learning topic is "${title}" (${category}). Generate ONE random, intentionally unrelated object, concept, event, invention, emotion, profession, animal, food, or natural phenomenon — delightfully different from the topic and not in the "${category}" field.
Return ONLY JSON: {"name":string (e.g. "A Spoon"),"category":string (short label like "Everyday Object"),"blurb":string (one playful sentence under 20 words that does NOT hint at any connection)}`,
    1.0
  );
}

export async function generateReflectiveQuestions(title: string, description: string): Promise<string[]> {
  const r = await generateJSON<{ questions: string[] }>(
    `Topic: "${title}". Context: ${description}
Write exactly 5 short, open-ended reflective questions that provoke critical thinking and interdisciplinary connections (e.g. why did this change history, what would happen if it disappeared, what assumptions does it challenge, where else could the principle apply, what surprised experts). No yes/no questions. Write them fresh for this topic.
Return ONLY JSON: {"questions":[string,string,string,string,string]}`,
    0.85
  );
  return (r.questions || []).slice(0, 5);
}

export async function generateRabbitHole(title: string, category: string) {
  const r = await generateJSON<{ items: { title: string; level: string; reason: string }[] }>(
    `A learner finished "${title}" (${category}). Suggest exactly 5 related topics to learn next, ordered from beginner to advanced; interdisciplinary branches are welcome.
Return ONLY JSON: {"items":[{"title":string,"level":"beginner"|"intermediate"|"advanced","reason":string (one short sentence)}]}`,
    0.85
  );
  return (r.items || []).slice(0, 5);
}

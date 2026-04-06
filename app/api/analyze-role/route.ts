export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { extractText, getDocumentProxy } from "unpdf";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY!,
  baseURL: "https://openrouter.ai/api/v1",
});

export async function POST(req: Request) {
  const formData = await req.formData();
  const file = formData.get("file") as File | null;
  const role = formData.get("role") as string | null;

  if (!file) {
    return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
  }
  if (!role?.trim()) {
    return NextResponse.json({ error: "No role provided" }, { status: 400 });
  }

  const bytes = await file.arrayBuffer();
  const buffer = new Uint8Array(bytes);

  try {
    const pdf = await getDocumentProxy(buffer);
    const { text } = await extractText(pdf, { mergePages: true });
    const trimmedText = text.slice(0, 3000);

    const aiResponse = await openai.chat.completions.create({
      model: "openrouter/free",
      messages: [
        {
          role: "system",
          content: `You are a technical recruiter and career coach.
Given a resume and a target job role, return ONLY valid JSON, no extra text, no markdown:
{
  "roleMatch": <number 0-100>,
  "verdict": "<one line summary>",
  "ats_score":"<percentage 0%-100%>",
  "ats_feedback":"<short explanation>",
  "presentSkills": ["..."],
  "missingSkills": ["..."],
  "roadmap": ["..."]
}`,
        },
        {
          role: "user",
          content: `Target Role: ${role}\n\nResume:\n${trimmedText}`,
        },
      ],
    });

    const result = aiResponse.choices[0].message.content;
    console.log("result is: ",result)
    return NextResponse.json({ result });
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
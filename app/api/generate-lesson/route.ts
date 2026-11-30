
import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

export async function POST(request: Request) {
  try {
    const { topic, subject, language } = await request.json();

    if (!topic || !topic.trim()) {
      return NextResponse.json(
        { error: "Please enter a topic." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is missing from .env.local" },
        { status: 500 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });

    const prompt = `
Create an educational video lesson.

Topic: ${topic}
Subject: ${subject || "General"}
Language: ${language || "English"}

Generate exactly 5 educational scenes.

Return ONLY valid JSON in this format:

{
  "title": "Lesson title",
  "subject": "Subject",
  "scenes": [
    {
      "title": "Scene heading",
      "description": "Clear educational explanation",
      "accent": "#22d3ee"
    }
  ]
}

Requirements:
- Explain the topic accurately.
- Use simple student-friendly language.
- Each scene explains one important concept.
- Use five different attractive hex colors.
- Do not include Markdown or code fences.
`;

    let response;
    let lastError: unknown;

    // Retry up to 3 times for temporary server errors
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        response = await ai.models.generateContent({
          model: "gemini-3.8-flash",
          contents: prompt,
        });

        break;
      } catch (error) {
        lastError = error;

        const message =
          error instanceof Error ? error.message : String(error);

        const temporary =
          /503|UNAVAILABLE|high demand|429|RESOURCE_EXHAUSTED/i.test(
            message
          );

        if (!temporary || attempt === 3) {
          throw error;
        }

        await new Promise((resolve) =>
          setTimeout(resolve, attempt * 3000)
        );
      }
    }

    if (!response?.text) {
      throw lastError || new Error("AI returned an empty response.");
    }

    const cleaned = response.text
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    const lesson = JSON.parse(cleaned);

    if (
      !lesson.title ||
      !Array.isArray(lesson.scenes) ||
      lesson.scenes.length !== 5
    ) {
      throw new Error("AI returned an invalid lesson structure.");
    }

    return NextResponse.json({
      success: true,
      lesson,
    });

  } catch (error) {
    console.error("Lesson generation error:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unable to generate lesson. Please try again.",
      },
      { status: 500 }
    );
  }
}


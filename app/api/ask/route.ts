
import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Gemini API key is missing. Check your .env.local file." },
        { status: 500 }
      );
    }

    const body = await request.json();

    const { topic, subject, language } = body;

    if (!topic || !topic.trim()) {
      return NextResponse.json(
        { error: "Please enter a learning topic." },
        { status: 400 }
      );
    }

    const ai = new GoogleGenAI({
      apiKey,
    });

    const prompt = `
You are Learnova, an educational AI tutor.

Create a detailed visual learning lesson for students.

Topic: ${topic}
Subject: ${subject}
Language: ${language}

Return ONLY valid JSON.
Do not include Markdown code blocks.

Use this exact structure:

{
  "title": "Lesson title",
  "introduction": "Simple introduction",
  "scenes": [
    {
      "heading": "Scene heading",
      "narration": "Easy explanation",
      "visual": "Detailed visual description for animation"
    }
  ],
  "summary": "Short lesson summary",
  "quiz": [
    {
      "question": "Question",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "answer": "Option A"
    }
  ]
}

IMPORTANT:
- Create exactly 4 scenes.
- Create exactly 3 quiz questions.
- Each quiz question must have 4 options.
- The answer must exactly match one of its options.
- All lesson text must use the requested language.
- Explain concepts in simple student-friendly language.
- Give creative visual descriptions suitable for animated educational scenes.
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    const generatedText = response.text;

    if (!generatedText) {
      throw new Error("Gemini returned an empty response.");
    }

    const cleanedText = generatedText
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    const lesson = JSON.parse(cleanedText);

    if (
      !lesson.title ||
      !Array.isArray(lesson.scenes) ||
      !Array.isArray(lesson.quiz)
    ) {
      throw new Error("Gemini returned an invalid lesson format.");
    }

    return NextResponse.json({ lesson });

  } catch (error) {
    console.error("LEARNOVA VISUAL API ERROR:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unable to generate the visual lesson.",
      },
      { status: 500 }
    );
  }
}


import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { topic, subject, language } = await request.json();

    if (!topic?.trim()) {
      return NextResponse.json(
        { error: "Please enter a topic." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Groq API key is missing. Check your .env.local file." },
        { status: 500 }
      );
    }

    const prompt = `
Create a simple educational lesson for students.

Topic: ${topic}
Subject: ${subject}
Language: ${language}

Return ONLY valid JSON in this exact format:
{
  "topic": "${topic}",
  "subject": "${subject}",
  "language": "${language}",
  "scenes": [
    {
      "title": "Introduction",
      "description": "A clear explanation in the selected language."
    },
    {
      "title": "Main Concept",
      "description": "Explain the important concepts with examples."
    },
    {
      "title": "Interesting Facts",
      "description": "Give useful and interesting facts."
    },
    {
      "title": "Summary",
      "description": "Summarize what the student learned."
    }
  ]
}

Use simple language suitable for students.
Write every title and description in ${language}.
Do not include Markdown or text outside the JSON.
`;

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            {
              role: "user",
              content: prompt,
            },
          ],
          temperature: 0.7,
        }),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      console.error("Groq error:", result);

      return NextResponse.json(
        { error: result.error?.message || "AI lesson generation failed." },
        { status: response.status }
      );
    }

    const aiText = result.choices?.[0]?.message?.content;

    if (!aiText) {
      throw new Error("AI returned an empty lesson.");
    }

    const cleanedText = aiText
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    const lesson = JSON.parse(cleanedText);

    if (!Array.isArray(lesson.scenes) || lesson.scenes.length === 0) {
      throw new Error("AI returned an invalid lesson format.");
    }

    return NextResponse.json({
      success: true,
      freeMode: true,
      video: lesson,
    });

  } catch (error) {
    console.error("AI LESSON ERROR:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unable to generate the lesson.",
      },
      { status: 500 }
    );
  }
}

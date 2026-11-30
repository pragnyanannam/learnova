
import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { success: false, error: "Gemini API key is missing." },
        { status: 500 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });

    const availableModels = [];

    let page = await ai.models.list();

    while (true) {
      for (const model of page.page || []) {
        if (
          model.supportedActions?.includes("generateContent")
        ) {
          availableModels.push({
            name: model.name,
            displayName: model.displayName,
            supportedActions: model.supportedActions,
          });
        }
      }

      if (!page.hasNextPage()) {
        break;
      }

      page = await page.nextPage();
    }

    return NextResponse.json({
      success: true,
      total: availableModels.length,
      models: availableModels,
    });
  } catch (error) {
    console.error("Gemini model list error:", error);

    return NextResponse.json(
      {
        success: false,
        error: error.message || "Unable to list Gemini models.",
      },
      { status: 500 }
    );
  }
}

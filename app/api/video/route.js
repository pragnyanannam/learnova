
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { topic, prompt } = await request.json();

    const videoPrompt = (
      typeof prompt === "string" ? prompt :
      typeof topic === "string" ? topic : ""
    ).trim();

    if (!videoPrompt) {
      return NextResponse.json(
        { error: "Please enter a video topic." },
        { status: 400 }
      );
    }

    const apiKey = process.env.KLING_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "KLING_API_KEY is missing from .env.local" },
        { status: 500 }
      );
    }

    const response = await fetch(
      "https://api-singapore.klingai.com/text-to-video/kling-3.0",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: videoPrompt,
          settings: {
            resolution: "720p",
            aspect_ratio: "16:9",
            duration: 5,
            audio: "off",
            multi_shot: false
          },
          options: {
            watermark_info: {
              enabled: true
            }
          }
        })
      }
    );

    const data = await response.json();

    if (!response.ok || data.code !== 0) {
      return NextResponse.json(
        { error: data.message || "Kling video request failed." },
        { status: response.status || 500 }
      );
    }

    return NextResponse.json({
      success: true,
      videoId: data.data.id,
      status: data.data.status,
      message: "Kling video generation started."
    });

  } catch (error) {
    console.error("Kling API error:", error);

    return NextResponse.json(
      { error: "Unable to start video generation." },
      { status: 500 }
    );
  }
}

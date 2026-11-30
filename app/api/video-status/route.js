
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const videoId = searchParams.get("videoId");

    if (!videoId) {
      return NextResponse.json(
        { error: "Video ID is missing." },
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
      `https://api-singapore.klingai.com/tasks?task_ids=${encodeURIComponent(videoId)}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
        cache: "no-store",
      }
    );

    const data = await response.json();

    if (!response.ok || data.code !== 0) {
      return NextResponse.json(
        { error: data.message || "Unable to check video status." },
        { status: response.status || 500 }
      );
    }

    const task = Array.isArray(data.data)
      ? data.data[0]
      : data.data;

    if (!task) {
      return NextResponse.json(
        { error: "Video task not found." },
        { status: 404 }
      );
    }

    const status = task.status;
    const videoUrl =
      status === "succeeded"
        ? task.outputs?.[0]?.url || null
        : null;

    return NextResponse.json({
      success: true,
      videoId,
      status,
      progress:
        status === "succeeded"
          ? 100
          : status === "failed"
            ? 0
            : 50,
      videoUrl,
      error: status === "failed"
        ? task.message || "Video generation failed."
        : null,
    });
  } catch (error) {
    console.error("Kling status error:", error);

    return NextResponse.json(
      { error: "Unable to check video status." },
      { status: 500 }
    );
  }
}

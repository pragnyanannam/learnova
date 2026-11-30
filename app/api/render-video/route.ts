
import { NextResponse } from "next/server";
import { bundle } from "@remotion/bundler";
import {
  getCompositions,
  renderMedia,
} from "@remotion/renderer";
import path from "path";
import fs from "fs/promises";
import { randomUUID } from "crypto";

export const runtime = "nodejs";
export const maxDuration = 300;
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const { lesson } = await request.json();

    if (
      !lesson?.title ||
      !Array.isArray(lesson.scenes) ||
      lesson.scenes.length !== 5
    ) {
      return NextResponse.json(
        { error: "A valid five-scene lesson is required." },
        { status: 400 }
      );
    }

    const entryPoint = path.resolve(
      process.cwd(),
      "remotion",
      "index.tsx"
    );

    const serveUrl = await bundle({
      entryPoint,
    });

    const inputProps = {
      title: lesson.title,
      subject: lesson.subject || "General",
      scenes: lesson.scenes,
    };

    const compositions = await getCompositions(serveUrl, {
      inputProps,
    });

    const composition = compositions.find(
      (item) => item.id === "LearningVideo"
    );

    if (!composition) {
      throw new Error("LearningVideo composition was not found.");
    }

    const outputFolder = path.join(
      process.cwd(),
      "public",
      "generated"
    );

    await fs.mkdir(outputFolder, { recursive: true });

    const filename = `${randomUUID()}.mp4`;
    const outputLocation = path.join(outputFolder, filename);

    await renderMedia({
      composition,
      serveUrl,
      codec: "h264",
      outputLocation,
      inputProps,
    });

    return NextResponse.json({
      success: true,
      videoUrl: `/generated/${filename}`,
    });
  } catch (error) {
    console.error("Video rendering error:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unable to render video.",
      },
      { status: 500 }
    );
  }
}

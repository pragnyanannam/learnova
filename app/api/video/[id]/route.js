
import { Client } from "magic-hour";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  try {
    const apiKey = process.env.MAGIC_HOUR_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Magic Hour API key is missing." },
        { status: 500 }
      );
    }

    const { id } = await params;

    if (!id) {
      return NextResponse.json(
        { error: "Video project ID is missing." },
        { status: 400 }
      );
    }

    const client = new Client({ token: apiKey });

    const result = await client.v1.videoProjects.get({ id });

    return NextResponse.json({
      success: true,
      status: result.status,
      videoUrl:
        result.downloads?.[0]?.url ||
        result.download?.url ||
        null,
      error: result.error?.message || null
    });

  } catch (error) {
    console.error("VIDEO STATUS ERROR:", error);

    return NextResponse.json(
      { error: error.message || "Unable to check video status." },
      { status: 500 }
    );
  }
}


"use client";

import { useState } from "react";

type Lesson = {
  title: string;
  subject: string;
  scenes: {
    title: string;
    description: string;
    accent: string;
  }[];
};

export default function VisualLearning() {
  const [topic, setTopic] = useState("");
  const [subject, setSubject] = useState("Science");
  const [language, setLanguage] = useState("English");
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [error, setError] = useState("");

  async function readResponse(response: Response) {
    const text = await response.text();

    try {
      return JSON.parse(text);
    } catch {
      throw new Error(
        text || `Invalid server response (${response.status}).`
      );
    }
  }

  async function generateVideo() {
    if (!topic.trim()) {
      setError("Please enter a topic first.");
      return;
    }

    setLoading(true);
    setError("");
    setVideoUrl("");
    setLesson(null);
    setProgress(0);

    try {
      // STEP 1: Generate lesson using Gemini AI
      setStatus("Step 1/2: AI is preparing your lesson...");
      setProgress(10);

      const lessonResponse = await fetch("/api/generate-lesson", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          topic,
          subject,
          language,
        }),
      });

      const lessonData = await readResponse(lessonResponse);

      if (!lessonResponse.ok) {
        throw new Error(
          lessonData.error || "Unable to generate lesson."
        );
      }

      const generatedLesson: Lesson = lessonData.lesson;

      if (
        !generatedLesson ||
        !Array.isArray(generatedLesson.scenes) ||
        generatedLesson.scenes.length !== 5
      ) {
        throw new Error("AI returned an invalid lesson.");
      }

      setLesson(generatedLesson);
      setProgress(40);

      // STEP 2: Render lesson into MP4 using Remotion
      setStatus("Step 2/2: Creating your animated video...");
      
      const renderResponse = await fetch("/api/render-video", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          lesson: generatedLesson,
        }),
      });

      const renderData = await readResponse(renderResponse);

      if (!renderResponse.ok) {
        throw new Error(
          renderData.error || "Unable to render video."
        );
      }

      if (!renderData.videoUrl) {
        throw new Error("The video URL was not returned.");
      }

      setVideoUrl(renderData.videoUrl);
      setProgress(100);
      setStatus("Your educational video is ready!");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
      setStatus("Video generation failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "35px 20px",
        background: "#080d1e",
        color: "white",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div style={{ maxWidth: 950, margin: "0 auto" }}>
        <a
          href="/"
          style={{ color: "#a5b4fc", textDecoration: "none" }}
        >
          ← Back to Learnova
        </a>

        <header style={{ textAlign: "center", margin: "35px 0" }}>
          <h1 style={{ fontSize: 38, color: "#a5f3fc" }}>
            LEARNOVA AI VIDEO STUDIO
          </h1>

          <p style={{ color: "#cbd5e1", fontSize: 18 }}>
            Turn Any Learning Topic into an Animated Video
          </p>
        </header>

        <section style={panelStyle}>
          <h2 style={{ color: "#c4b5fd" }}>
            Create Your Educational Video
          </h2>

          <label>Enter your topic</label>
          <input
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Example: Human Digestive System"
            style={inputStyle}
            disabled={loading}
          />

          <label>Choose subject</label>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            style={inputStyle}
            disabled={loading}
          >
            {[
              "Science",
              "Mathematics",
              "Physics",
              "Chemistry",
              "Biology",
              "History",
              "Geography",
              "Computer Science",
              "General Knowledge",
            ].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>

          <label>Choose language</label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            style={inputStyle}
            disabled={loading}
          >
            {[
              "English",
              "Telugu",
              "Hindi",
              "Tamil",
              "Kannada",
              "Malayalam",
              "French",
              "Spanish",
            ].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>

          <button
            onClick={generateVideo}
            disabled={loading}
            style={{
              ...buttonStyle,
              width: "100%",
              background: loading ? "#64748b" : "#7c3aed",
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading ? "Generating Video..." : "Generate Animated Video"}
          </button>

          {status && (
            <div style={{ marginTop: 22 }}>
              <p style={{ color: "#a5f3fc" }}>{status}</p>

              <div
                style={{
                  height: 10,
                  background: "#334155",
                  borderRadius: 20,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${progress}%`,
                    background: "#22c55e",
                    transition: "width 0.4s",
                  }}
                />
              </div>

              <p style={{ color: "#cbd5e1", textAlign: "right" }}>
                {progress}%
              </p>
            </div>
          )}

          {error && (
            <p style={{ color: "#fca5a5", marginTop: 18 }}>
              {error}
            </p>
          )}
        </section>

        {lesson && (
          <section style={{ ...panelStyle, marginTop: 28 }}>
            <h2 style={{ color: "#a5f3fc" }}>
              {lesson.title}
            </h2>

            <p style={{ color: "#cbd5e1" }}>
              Subject: {lesson.subject}
            </p>

            <h3 style={{ color: "#c4b5fd" }}>
              Lesson scenes
            </h3>

            {lesson.scenes.map((scene, index) => (
              <div
                key={index}
                style={{
                  padding: 15,
                  marginTop: 12,
                  borderRadius: 10,
                  background: "#0f172a",
                  borderLeft: `4px solid ${scene.accent}`,
                }}
              >
                <strong>
                  {index + 1}. {scene.title}
                </strong>

                <p style={{ color: "#cbd5e1", lineHeight: 1.6 }}>
                  {scene.description}
                </p>
              </div>
            ))}
          </section>
        )}

        {videoUrl && (
          <section style={{ ...panelStyle, marginTop: 28 }}>
            <h2 style={{ color: "#86efac" }}>
              Your Video Is Ready!
            </h2>

            <video
              controls
              playsInline
              src={videoUrl}
              style={{
                width: "100%",
                borderRadius: 12,
                background: "#000",
                marginTop: 15,
              }}
            />

            <a
              href={videoUrl}
              download
              style={{
                ...buttonStyle,
                display: "block",
                textAlign: "center",
                textDecoration: "none",
                background: "#059669",
                marginTop: 18,
              }}
            >
              Download Educational Video
            </a>
          </section>
        )}
      </div>
    </main>
  );
}

const panelStyle = {
  background: "#151d36",
  padding: 25,
  borderRadius: 18,
  marginBottom: 30,
};

const inputStyle = {
  display: "block",
  width: "100%",
  padding: 13,
  marginTop: 9,
  marginBottom: 20,
  borderRadius: 8,
  border: "1px solid #475569",
  background: "#0f172a",
  color: "white",
  fontSize: 16,
  boxSizing: "border-box" as const,
};

const buttonStyle = {
  padding: 15,
  border: "none",
  borderRadius: 9,
  background: "#4f46e5",
  color: "white",
  fontSize: 16,
  fontWeight: "bold" as const,
  cursor: "pointer",
};

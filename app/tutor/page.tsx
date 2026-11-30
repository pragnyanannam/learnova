
"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css";

const languageNames: Record<string, string> = {
  "en-IN": "English",
  "te-IN": "Telugu",
  "hi-IN": "Hindi",
  "ta-IN": "Tamil",
  "kn-IN": "Kannada",
  "ml-IN": "Malayalam",
  "fr-FR": "French",
  "es-ES": "Spanish",
};

export default function Tutor() {
  const [language, setLanguage] = useState("en-IN");
  const [subject, setSubject] = useState("General");
  const [question, setQuestion] = useState("");
  const [listening, setListening] = useState(false);
  const [message, setMessage] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const startListening = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setMessage("Voice input is not supported in this browser. Please type your question.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = language;
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setListening(true);
      setMessage("Listening...");
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setQuestion(transcript);
      setMessage("Your question was captured successfully.");
    };

    recognition.onerror = () => {
      setMessage("Voice input failed. Please try again or type your question.");
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognition.start();
  };

  const speakAnswer = () => {
    if (!answer) return;

    if (!("speechSynthesis" in window)) {
      setMessage("Speech output is not supported in this browser.");
      return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(answer);
    speech.lang = language;
    speech.rate = 0.9;

    window.speechSynthesis.speak(speech);
  };

  const askTutor = async () => {
    if (!question.trim()) {
      setMessage("Please enter or speak your question.");
      return;
    }

    setLoading(true);
    setMessage("Learnova is preparing your answer...");
    setAnswer("");

    const controller = new AbortController();

    // Allow up to 90 seconds for the AI response.
    const timeout = setTimeout(() => {
      controller.abort();
    }, 90000);

    try {
      const response = await fetch("/api/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: question.trim(),
          subject,
          language: languageNames[language] || "English",
        }),
        signal: controller.signal,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.details || data.error || `Server error: ${response.status}`
        );
      }

      if (!data.answer) {
        throw new Error("Learnova could not generate an answer.");
      }

      setAnswer(data.answer);
      setMessage("Your answer is ready!");
    } catch (error) {
      console.error("Learnova Tutor error:", error);

      if (error instanceof Error && error.name === "AbortError") {
        setMessage(
          "Learnova is taking longer than expected. Please try again."
        );
      } else {
        setMessage(
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again."
        );
      }
    } finally {
      clearTimeout(timeout);
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-100 p-6">
      <div className="mx-auto max-w-4xl">

        <div className="mb-8 flex items-center justify-between">
          <a
            href="/dashboard"
            className="rounded-xl bg-white px-4 py-2 font-medium text-indigo-700 shadow"
          >
            ← Dashboard
          </a>

          <h1 className="text-2xl font-bold text-indigo-700">
            Learnova AI Tutor
          </h1>
        </div>

        <section className="rounded-3xl bg-white p-6 shadow-xl md:p-8">

          <div className="mb-6 text-center">
            <h2 className="text-3xl font-bold text-gray-800">
              Ask Learnova
            </h2>

            <p className="mt-2 text-gray-500">
              Learn anything, in your preferred language.
            </p>
          </div>

          <div className="mb-5 grid gap-4 md:grid-cols-2">

            <div>
              <label className="mb-2 block font-semibold text-gray-700">
                Select Language
              </label>

              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full rounded-xl border p-3 text-gray-800"
              >
                <option value="en-IN">English</option>
                <option value="te-IN">Telugu</option>
                <option value="hi-IN">Hindi</option>
                <option value="ta-IN">Tamil</option>
                <option value="kn-IN">Kannada</option>
                <option value="ml-IN">Malayalam</option>
                <option value="fr-FR">French</option>
                <option value="es-ES">Spanish</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block font-semibold text-gray-700">
                Select Subject
              </label>

              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full rounded-xl border p-3 text-gray-800"
              >
                <option>General</option>
                <option>Mathematics</option>
                <option>Science</option>
                <option>Computer Science</option>
                <option>Physics</option>
                <option>Chemistry</option>
                <option>Biology</option>
                <option>History</option>
                <option>Geography</option>
                <option>English</option>
              </select>
            </div>

          </div>

          <label className="mb-2 block font-semibold text-gray-700">
            Your Question
          </label>

          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Type your question here..."
            rows={5}
            className="w-full rounded-xl border p-4 text-gray-800 outline-none focus:border-indigo-500"
          />

          <div className="mt-4 flex flex-wrap gap-3">

            <button
              onClick={startListening}
              disabled={listening || loading}
              className="rounded-xl bg-purple-600 px-5 py-3 font-semibold text-white hover:bg-purple-700 disabled:opacity-50"
            >
              {listening ? "Listening..." : "🎤 Ask by Voice"}
            </button>

            <button
              onClick={askTutor}
              disabled={loading || listening}
              className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              {loading ? "Thinking..." : "✨ Ask Learnova"}
            </button>

          </div>

          {message && (
            <p className="mt-4 rounded-xl bg-indigo-50 p-3 text-sm text-indigo-700">
              {message}
            </p>
          )}

          {answer && (
            <section className="mt-8 rounded-2xl border border-indigo-100 bg-gray-50 p-6">

              <h3 className="mb-4 text-xl font-bold text-indigo-700">
                Learnova's Answer
              </h3>

              <div className="prose max-w-none text-gray-800">
                <ReactMarkdown
                  remarkPlugins={[remarkMath]}
                  rehypePlugins={[rehypeKatex]}
                >
                  {answer}
                </ReactMarkdown>
              </div>

              <button
                onClick={speakAnswer}
                className="mt-6 rounded-xl bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700"
              >
                🔊 Listen to Answer
              </button>

            </section>
          )}

        </section>

        <p className="mt-6 text-center text-sm text-gray-500">
          Learnova – Learn Without Language Barriers 🌍
        </p>

      </div>
    </main>
  );
}

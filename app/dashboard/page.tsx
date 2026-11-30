
"use client";

import { useState } from "react";

export default function Dashboard() {
  const [active, setActive] = useState("Overview");

  const subjects = [
    ["📐", "Mathematics", "Learn numbers and problem solving"],
    ["🔬", "Science", "Explore the world around you"],
    ["💻", "Computer Science", "Discover technology and coding"],
    ["📖", "English", "Improve your language skills"],
    ["🌏", "History", "Explore history and civilizations"],
    ["🧪", "General Knowledge", "Discover something new every day"],
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <nav className="flex items-center justify-between border-b border-slate-800 px-6 py-5">
        <h1 className="text-2xl font-bold text-cyan-400">
          ✦ Learnova
        </h1>
        <span className="rounded-full bg-slate-800 px-4 py-2 text-sm">
          Student Dashboard
        </span>
      </nav>

      <div className="mx-auto max-w-7xl p-6 md:p-10">
        <h2 className="text-3xl font-bold md:text-4xl">
          Welcome to Learnova! 👋
        </h2>
        <p className="mt-3 text-slate-400">
          What would you like to learn today?
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            ["📚", "My Subjects", "Explore your subjects"],
            ["🎤", "AI Voice Tutor", "Talk and learn with AI"],
            ["🏆", "My Progress", "Track your learning journey"],
          ].map(([icon, title, description]) => (
            <button
              key={title}
              onClick={() => setActive(title)}
              className={`rounded-2xl border p-6 text-left transition hover:border-cyan-400 ${
                active === title
                  ? "border-cyan-400 bg-cyan-950/40"
                  : "border-slate-800 bg-slate-900"
              }`}
            >
              <span className="text-4xl">{icon}</span>
              <h3 className="mt-4 text-xl font-bold">{title}</h3>
              <p className="mt-2 text-sm text-slate-400">
                {description}
              </p>
            </button>
          ))}
        </div>

        <div className="mt-12">
          <h3 className="text-2xl font-bold">Explore Subjects</h3>
          <p className="mt-2 text-slate-400">
            Choose a subject to begin learning.
          </p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map(([icon, title, description]) => (
              <button
                key={title}
                onClick={() => setActive(title)}
                className={`rounded-2xl border p-6 text-left transition hover:-translate-y-1 hover:border-cyan-400 ${
                  active === title
                    ? "border-cyan-400 bg-cyan-950/40"
                    : "border-slate-800 bg-slate-900"
                }`}
              >
                <span className="text-4xl">{icon}</span>
                <h4 className="mt-4 text-lg font-bold">{title}</h4>
                <p className="mt-2 text-sm text-slate-400">
                  {description}
                </p>
                <p className="mt-5 font-semibold text-cyan-400">
                  Explore →
                </p>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 rounded-3xl border border-cyan-900 bg-cyan-950/30 p-8">
          <h3 className="text-2xl font-bold">
            🎤 Meet Your AI Tutor
          </h3>
          <p className="mt-3 text-slate-300">
            Have a question? Speak naturally and let Learnova
            help you understand difficult concepts.
          </p>
          <button
            onClick={() => window.location.href = "/tutor"}
            className="mt-6 rounded-xl bg-cyan-500 px-7 py-3 font-bold text-slate-950 hover:bg-cyan-300"
          >
            Open AI Tutor →
          </button>
        </div>

        <div className="mt-8 text-center text-sm text-slate-500">
          © 2026 Learnova | Your Learning Journey Starts Here
        </div>
      </div>
    </main>
  );
}


"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { registerUser, loginUser, logoutUser } from "../lib/auth";

export default function Home() {
  const router = useRouter();

  const [language, setLanguage] = useState("English");
  const [screen, setScreen] = useState("home");
  const [studentName, setStudentName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleAuth() {
    setMessage("");

    if (!email.trim() || !password) {
      setMessage("Please enter your email and password.");
      return;
    }

    if (screen === "register" && !studentName.trim()) {
      setMessage("Please enter your full name.");
      return;
    }

    if (screen === "register" && password.length < 6) {
      setMessage("Password must contain at least 6 characters.");
      return;
    }

    setLoading(true);

    try {
      if (screen === "register") {
        const user = await registerUser(
          email.trim(),
          password,
          studentName.trim()
        );

        setStudentName(user.displayName || studentName.trim());
      } else {
        const user = await loginUser(email.trim(), password);

        setStudentName(
          user.displayName || user.email || "Student"
        );
      }

      setPassword("");
      setScreen("dashboard");
    } catch (error) {
      const code = (error as { code?: string }).code;

      switch (code) {
        case "auth/email-already-in-use":
          setMessage("This email is already registered. Please sign in.");
          break;

        case "auth/invalid-email":
          setMessage("Please enter a valid email address.");
          break;

        case "auth/weak-password":
          setMessage("Please choose a stronger password.");
          break;

        case "auth/invalid-credential":
        case "auth/wrong-password":
        case "auth/user-not-found":
          setMessage("Incorrect email or password.");
          break;

        case "auth/too-many-requests":
          setMessage("Too many attempts. Please try again later.");
          break;

        default:
          setMessage(
            error instanceof Error
              ? error.message
              : "Something went wrong. Please try again."
          );
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    setLoading(true);
    setMessage("");

    try {
      await logoutUser();

      setStudentName("");
      setEmail("");
      setPassword("");
      setScreen("home");
    } catch {
      setMessage("Unable to sign out. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  // LOGIN AND REGISTRATION SCREEN

  if (screen === "login" || screen === "register") {
    const isLogin = screen === "login";

    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 p-6 text-white">
        <div className="w-full max-w-md rounded-3xl border border-slate-700 bg-slate-900 p-8">
          <h1 className="text-3xl font-bold text-cyan-400">
            ✦ Learnova
          </h1>

          <h2 className="mt-8 text-2xl font-bold">
            {isLogin ? "Welcome Back!" : "Create Your Account"}
          </h2>

          {!isLogin && (
            <input
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="Your full name"
              className="mt-6 w-full rounded-xl bg-slate-800 p-4 outline-none focus:ring-2 focus:ring-cyan-400"
            />
          )}

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            className="mt-4 w-full rounded-xl bg-slate-800 p-4 outline-none focus:ring-2 focus:ring-cyan-400"
          />

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password (minimum 6 characters)"
            className="mt-4 w-full rounded-xl bg-slate-800 p-4 outline-none focus:ring-2 focus:ring-cyan-400"
          />

          {message && (
            <p className="mt-4 rounded-xl bg-red-950 p-3 text-sm text-red-300">
              {message}
            </p>
          )}

          <button
            onClick={handleAuth}
            disabled={loading}
            className="mt-6 w-full rounded-xl bg-cyan-500 p-4 font-bold text-slate-950 hover:bg-cyan-300 disabled:opacity-50"
          >
            {loading
              ? "Please wait..."
              : isLogin
                ? "Sign In"
                : "Create Account"}
          </button>

          <button
            onClick={() => {
              setMessage("");
              setScreen(isLogin ? "register" : "login");
            }}
            className="mt-5 w-full text-cyan-400 hover:text-cyan-300"
          >
            {isLogin
              ? "New student? Create an account"
              : "Already registered? Sign in"}
          </button>

          <button
            onClick={() => {
              setMessage("");
              setScreen("home");
            }}
            className="mt-5 w-full text-slate-400 hover:text-white"
          >
            ← Back to Home
          </button>
        </div>
      </main>
    );
  }

  // STUDENT DASHBOARD

  if (screen === "dashboard") {
    return (
      <main className="min-h-screen bg-slate-950 p-8 text-white">
        <nav className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-3xl font-bold text-cyan-400">
            ✦ Learnova
          </h1>

          <button
            onClick={handleLogout}
            disabled={loading}
            className="rounded-xl border border-red-400 px-5 py-2 text-red-400 hover:bg-red-500 hover:text-white disabled:opacity-50"
          >
            {loading ? "Please wait..." : "Sign Out"}
          </button>
        </nav>

        <section className="mx-auto mt-16 max-w-5xl">
          <h2 className="text-4xl font-bold">
            Welcome, {studentName || "Student"}!
          </h2>

          <p className="mt-3 text-slate-400">
            Your learning journey starts here.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {/* Language Card */}

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">
              <div className="text-5xl">🌍</div>

              <h3 className="mt-5 text-2xl font-bold">
                Your Language
              </h3>

              <p className="mt-3 text-cyan-400">
                {language}
              </p>

              <p className="mt-2 text-sm text-slate-400">
                Your selected learning language.
              </p>
            </div>

            {/* AI Voice Tutor Card */}

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">
              <div className="text-5xl">🎓</div>

              <h3 className="mt-5 text-2xl font-bold">
                AI Voice Tutor
              </h3>

              <p className="mt-3 text-slate-400">
                Ask questions and learn with your personal AI tutor.
              </p>

              <button
                onClick={() => router.push("/tutor")}
                className="mt-6 w-full rounded-xl bg-cyan-500 p-4 font-bold text-slate-950 hover:bg-cyan-300"
              >
                Start Learning →
              </button>
            </div>

            {/* NEW: Visual Learning Studio Card */}

            <div className="rounded-2xl border border-purple-800 bg-slate-900 p-8">
              <div className="text-5xl">🎬</div>

              <h3 className="mt-5 text-2xl font-bold">
                Visual Learning Studio
              </h3>

              <p className="mt-3 text-slate-400">
                Understand difficult topics through animated visual
                lessons, voice narration and interactive quizzes.
              </p>

              <button
                onClick={() => router.push("/visual")}
                className="mt-6 w-full rounded-xl bg-purple-500 p-4 font-bold text-white hover:bg-purple-400"
              >
                Explore Visual Learning →
              </button>
            </div>
          </div>
        </section>
      </main>
    );
  }

  // HOME PAGE

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <nav className="flex items-center justify-between px-8 py-6">
        <h1 className="text-3xl font-bold text-cyan-400">
          ✦ Learnova
        </h1>

        <button
          onClick={() => {
            setMessage("");
            setScreen("login");
          }}
          className="rounded-full border border-cyan-400 px-5 py-2 hover:bg-cyan-400 hover:text-slate-950"
        >
          Sign In
        </button>
      </nav>

      <section className="mx-auto max-w-5xl px-6 py-24 text-center">
        <p className="mb-5 font-semibold tracking-widest text-cyan-400">
          YOUR PERSONAL AI VOICE TUTOR
        </p>

        <h2 className="text-5xl font-extrabold leading-tight md:text-7xl">
          Learn Without
          <span className="block text-cyan-400">
            Language Barriers.
          </span>
        </h2>

        <p className="mx-auto mt-7 max-w-2xl text-lg text-slate-400">
          Ask questions, explore subjects and understand concepts
          in your preferred language with Learnova.
        </p>

        <div className="mx-auto mt-12 max-w-xl rounded-3xl border border-slate-700 bg-slate-900 p-8">
          <div className="text-6xl">🎓</div>

          <h3 className="mt-5 text-2xl font-bold">
            Start Your Learning Journey
          </h3>

          <p className="mt-3 text-slate-400">
            Choose your preferred language
          </p>

          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="mt-5 w-full rounded-xl border border-slate-700 bg-slate-800 p-4"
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
              "German",
              "Arabic",
              "Japanese",
              "Chinese",
              "Portuguese",
            ].map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <button
            onClick={() => {
              setMessage("");
              setScreen("register");
            }}
            className="mt-5 w-full rounded-xl bg-cyan-500 p-4 font-bold text-slate-950 hover:bg-cyan-300"
          >
            Get Started →
          </button>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-6 px-6 pb-20 md:grid-cols-3">
        <Feature
          icon="🎤"
          title="Voice Learning"
          description="Learn through natural conversations."
        />

        <Feature
          icon="🌍"
          title="Global Languages"
          description="Learn in your preferred language."
        />

        <Feature
          icon="🧠"
          title="AI Tutor"
          description="Get personalized learning support."
        />
      </section>

      <footer className="border-t border-slate-800 p-6 text-center text-slate-500">
        © 2026 Learnova. Learn Without Language Barriers.
      </footer>
    </main>
  );
}

function Feature({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-7">
      <div className="text-4xl">{icon}</div>

      <h3 className="mt-4 text-xl font-bold">
        {title}
      </h3>

      <p className="mt-2 text-slate-400">
        {description}
      </p>
    </div>
  );
}

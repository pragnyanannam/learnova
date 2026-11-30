
import React from "react";
import {
  AbsoluteFill,
  Composition,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// ==========================================
// 1. SOLAR SYSTEM VIDEO
// ==========================================

const planets = [
  { name: "Mercury", color: "#aaa9a5", radius: 95, size: 9, speed: 0.055 },
  { name: "Venus", color: "#e6b66d", radius: 145, size: 15, speed: 0.035 },
  { name: "Earth", color: "#38a5ff", radius: 200, size: 17, speed: 0.025 },
  { name: "Mars", color: "#ed704b", radius: 255, size: 13, speed: 0.019 },
  { name: "Jupiter", color: "#d9a477", radius: 325, size: 31, speed: 0.012 },
];

const SolarSystemVideo: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 35], [0, 1], {
    extrapolateRight: "clamp",
  });

  const centerX = 960;
  const centerY = 590;

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse at center, #14234b 0%, #080d20 55%, #02040d 100%)",
        color: "white",
        fontFamily: "Arial, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Background stars */}
      {Array.from({ length: 100 }, (_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${(i * 137.5) % 100}%`,
            top: `${(i * 73.7) % 100}%`,
            width: i % 4 === 0 ? 3 : 2,
            height: i % 4 === 0 ? 3 : 2,
            borderRadius: "50%",
            background: "white",
            opacity: 0.3 + ((i % 5) * 0.12),
          }}
        />
      ))}

      {/* Heading */}
      <div
        style={{
          position: "absolute",
          top: 65,
          width: "100%",
          textAlign: "center",
          opacity: titleOpacity,
        }}
      >
        <div
          style={{
            color: "#42d9ff",
            fontSize: 22,
            letterSpacing: 8,
            fontWeight: 600,
          }}
        >
          LEARNOVA · SCIENCE EXPLORER
        </div>

        <div style={{ fontSize: 62, fontWeight: 800, marginTop: 16 }}>
          Our Solar System
        </div>

        <div
          style={{
            fontSize: 23,
            color: "#a9bddc",
            marginTop: 12,
          }}
        >
          Explore the planets orbiting our Sun
        </div>
      </div>

      {/* Orbit paths */}
      {planets.map((planet) => (
        <div
          key={planet.name}
          style={{
            position: "absolute",
            left: centerX - planet.radius,
            top: centerY - planet.radius,
            width: planet.radius * 2,
            height: planet.radius * 2,
            border: "1px solid rgba(151,190,255,0.25)",
            borderRadius: "50%",
          }}
        />
      ))}

      {/* Sun */}
      <div
        style={{
          position: "absolute",
          left: centerX - 48,
          top: centerY - 48,
          width: 96,
          height: 96,
          borderRadius: "50%",
          background:
            "radial-gradient(circle at 35% 35%, #fff5b0, #ffb52e 55%, #ed5c12)",
          boxShadow:
            "0 0 35px #ffb52e, 0 0 90px rgba(255,130,20,0.55)",
        }}
      />

      {/* Animated planets */}
      {planets.map((planet) => {
        const angle = frame * planet.speed;
        const x = centerX + Math.cos(angle) * planet.radius;
        const y = centerY + Math.sin(angle) * planet.radius;

        return (
          <React.Fragment key={planet.name}>
            <div
              style={{
                position: "absolute",
                left: x - planet.size,
                top: y - planet.size,
                width: planet.size * 2,
                height: planet.size * 2,
                borderRadius: "50%",
                background: `radial-gradient(circle at 30% 30%, white, ${planet.color} 35%, #182039)`,
                boxShadow: `0 0 18px ${planet.color}`,
              }}
            />

            <div
              style={{
                position: "absolute",
                left: x - 50,
                top: y + planet.size + 12,
                width: 100,
                textAlign: "center",
                fontSize: 16,
                color: "#dce9ff",
              }}
            >
              {planet.name}
            </div>
          </React.Fragment>
        );
      })}

      {/* Explanation */}
      <div
        style={{
          position: "absolute",
          bottom: 65,
          width: "100%",
          textAlign: "center",
          fontSize: 25,
          color: "#d5e5ff",
          opacity: interpolate(frame, [45, 75], [0, 1], {
            extrapolateRight: "clamp",
          }),
        }}
      >
        Planets travel around the Sun in paths called orbits.
      </div>
    </AbsoluteFill>
  );
};

// ==========================================
// 2. AUTOMATIC EDUCATIONAL VIDEO
// ==========================================

type LearningScene = {
  title: string;
  description: string;
  accent: string;
};

type LearningVideoProps = {
  title: string;
  subject: string;
  scenes: LearningScene[];
};

const LearningVideo: React.FC<LearningVideoProps> = ({
  title,
  subject,
  scenes,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sceneDuration = 150;
  const sceneIndex = Math.min(
    Math.floor(frame / sceneDuration),
    scenes.length - 1
  );

  const scene = scenes[sceneIndex];
  const localFrame = frame % sceneDuration;

  if (!scene) return null;

  const opacity = interpolate(
    localFrame,
    [0, 20, sceneDuration - 20, sceneDuration],
    [0, 1, 1, 0],
    { extrapolateRight: "clamp" }
  );

  const scale = interpolate(
    localFrame,
    [0, sceneDuration],
    [0.85, 1],
    { extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at center, #202e58, #080d1e 75%)",
        color: "white",
        fontFamily: "Arial, sans-serif",
        justifyContent: "center",
        alignItems: "center",
        padding: 100,
        overflow: "hidden",
      }}
    >
      {/* Background decoration */}
      {Array.from({ length: 35 }, (_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${(i * 157) % 100}%`,
            top: `${(i * 83) % 100}%`,
            width: 3,
            height: 3,
            borderRadius: "50%",
            background: "#94a3b8",
            opacity: 0.25,
          }}
        />
      ))}

      {/* Branding */}
      <div
        style={{
          position: "absolute",
          top: 65,
          textAlign: "center",
          width: "100%",
          color: "#a5f3fc",
          fontSize: 22,
          letterSpacing: 7,
        }}
      >
        LEARNOVA · {subject.toUpperCase()}
      </div>

      {/* Main title */}
      <div
        style={{
          position: "absolute",
          top: 125,
          fontSize: 48,
          fontWeight: 800,
          textAlign: "center",
        }}
      >
        {title}
      </div>

      {/* Scene animation */}
      <div
        style={{
          opacity,
          transform: `scale(${scale})`,
          textAlign: "center",
          maxWidth: 1400,
          zIndex: 2,
        }}
      >
        <div
          style={{
            width: 180,
            height: 180,
            borderRadius: "50%",
            background: scene.accent,
            boxShadow: `0 0 100px ${scene.accent}`,
            margin: "0 auto 55px",
          }}
        />

        <h1
          style={{
            fontSize: 65,
            color: scene.accent,
            marginBottom: 30,
          }}
        >
          {scene.title}
        </h1>

        <p
          style={{
            fontSize: 35,
            lineHeight: 1.5,
            color: "#e2e8f0",
          }}
        >
          {scene.description}
        </p>
      </div>

      {/* Scene progress */}
      <div
        style={{
          position: "absolute",
          bottom: 65,
          width: "80%",
          height: 8,
          background: "#334155",
          borderRadius: 20,
        }}
      >
        <div
          style={{
            width: `${((sceneIndex + 1) / scenes.length) * 100}%`,
            height: "100%",
            background: "#22d3ee",
            borderRadius: 20,
          }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 25,
          color: "#94a3b8",
          fontSize: 18,
        }}
      >
        Scene {sceneIndex + 1} of {scenes.length}
      </div>
    </AbsoluteFill>
  );
};

// ==========================================
// 3. DEFAULT EDUCATIONAL VIDEO CONTENT
// ==========================================

const defaultLearningProps: LearningVideoProps = {
  title: "Human Digestive System",
  subject: "Biology",
  scenes: [
    {
      title: "Introduction",
      description:
        "The digestive system breaks down food into nutrients that the body can use.",
      accent: "#22d3ee",
    },
    {
      title: "Mouth",
      description:
        "Digestion begins when we chew food and mix it with saliva.",
      accent: "#a78bfa",
    },
    {
      title: "Stomach",
      description:
        "The stomach mixes food with digestive juices to break it down.",
      accent: "#fb923c",
    },
    {
      title: "Small Intestine",
      description:
        "Nutrients are absorbed into the bloodstream in the small intestine.",
      accent: "#4ade80",
    },
    {
      title: "Large Intestine",
      description:
        "The large intestine absorbs water and helps form solid waste.",
      accent: "#f472b6",
    },
  ],
};

// ==========================================
// 4. REGISTER ALL REMOTION COMPOSITIONS
// ==========================================

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Existing Solar System video */}
      <Composition
        id="SolarSystem"
        component={SolarSystemVideo}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* New Educational video */}
      <Composition
        id="LearningVideo"
        component={LearningVideo}
        durationInFrames={750}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={defaultLearningProps}
      />
    </>
  );
};

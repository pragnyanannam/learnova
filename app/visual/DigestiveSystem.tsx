
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
} from "remotion";

const stages = [
  {
    title: "1. Mouth",
    description: "Food is chewed and mixed with saliva.",
    emoji: "👄",
    x: 50,
    y: 12,
  },
  {
    title: "2. Esophagus",
    description: "Food travels down the food pipe.",
    emoji: "⬇️",
    x: 50,
    y: 30,
  },
  {
    title: "3. Stomach",
    description: "Acids and enzymes break food down.",
    emoji: "🫃",
    x: 50,
    y: 49,
  },
  {
    title: "4. Small Intestine",
    description: "Nutrients are absorbed into the blood.",
    emoji: "🌀",
    x: 50,
    y: 70,
  },
  {
    title: "5. Large Intestine",
    description: "Water is absorbed and waste is prepared.",
    emoji: "🔄",
    x: 50,
    y: 88,
  },
];

export default function DigestiveSystem() {
  const frame = useCurrentFrame();

  const stageIndex = Math.min(
    Math.floor(frame / 90),
    stages.length - 1
  );

  const stage = stages[stageIndex];

  const foodY = interpolate(
    frame % 450,
    [0, 90, 180, 270, 360, 449],
    [12, 30, 49, 70, 88, 88]
  );

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(145deg, #101b3d, #25104b)",
        color: "white",
        fontFamily: "Arial",
        padding: 35,
      }}
    >
      <div
        style={{
          textAlign: "center",
          fontSize: 38,
          fontWeight: "bold",
          color: "#a5f3fc",
        }}
      >
        HUMAN DIGESTIVE SYSTEM
      </div>

      <div
        style={{
          display: "flex",
          flex: 1,
          alignItems: "center",
          justifyContent: "space-around",
        }}
      >
        <div
          style={{
            width: "55%",
            height: "85%",
            position: "relative",
            borderRadius: 30,
            background: "rgba(255,255,255,0.06)",
            border: "2px solid #64748b",
          }}
        >
          <div style={{ position: "absolute", left: "43%", top: "5%", fontSize: 48 }}>
            👄
          </div>

          <div style={{ position: "absolute", left: "47%", top: "20%", fontSize: 35 }}>
            │
          </div>

          <div style={{ position: "absolute", left: "43%", top: "34%", fontSize: 65 }}>
            🫃
          </div>

          <div style={{ position: "absolute", left: "42%", top: "57%", fontSize: 65 }}>
            🌀
          </div>

          <div style={{ position: "absolute", left: "42%", top: "79%", fontSize: 55 }}>
            🔄
          </div>

          <div
            style={{
              position: "absolute",
              left: "48%",
              top: `${foodY}%`,
              fontSize: 30,
              transform: "translate(-50%, -50%)",
              filter: "drop-shadow(0 0 12px #facc15)",
            }}
          >
            🟡
          </div>
        </div>

        <div
          style={{
            width: "38%",
            padding: 25,
            borderRadius: 25,
            background: "rgba(255,255,255,0.1)",
            border: "2px solid #818cf8",
          }}
        >
          <div style={{ fontSize: 55, textAlign: "center" }}>
            {stage.emoji}
          </div>

          <h2
            style={{
              fontSize: 30,
              color: "#fde68a",
              textAlign: "center",
            }}
          >
            {stage.title}
          </h2>

          <p
            style={{
              fontSize: 21,
              lineHeight: 1.5,
              textAlign: "center",
            }}
          >
            {stage.description}
          </p>

          <p
            style={{
              marginTop: 25,
              textAlign: "center",
              color: "#a5f3fc",
            }}
          >
            Stage {stageIndex + 1} of 5
          </p>
        </div>
      </div>

      <div
        style={{
          textAlign: "center",
          fontSize: 20,
          color: "#c4b5fd",
        }}
      >
        Follow the journey of food through your body!
      </div>
    </AbsoluteFill>
  );
}

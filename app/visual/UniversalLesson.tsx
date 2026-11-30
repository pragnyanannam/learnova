
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";

type VisualObject = {
  label: string;
  icon: string;
};

type LessonScene = {
  title: string;
  description: string;
  visualObjects?: VisualObject[];
};

type Props = {
  topic: string;
  scenes: LessonScene[];
};

export default function UniversalLesson({
  topic,
  scenes,
}: Props) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sceneDuration = fps * 10;
  const sceneIndex = Math.min(
    Math.floor(frame / sceneDuration),
    scenes.length - 1
  );

  const scene = scenes[sceneIndex];

  const localFrame = frame % sceneDuration;

  const fade = interpolate(
    localFrame,
    [0, 15, sceneDuration - 15, sceneDuration],
    [0, 1, 1, 0],
    { extrapolateRight: "clamp" }
  );

  const objects = scene?.visualObjects?.length
    ? scene.visualObjects
    : [
        { label: topic, icon: "🌍" },
        { label: "Explore", icon: "🔍" },
        { label: "Learn", icon: "💡" },
      ];

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at center, #27346b, #090d20)",
        color: "white",
        fontFamily: "Arial",
        padding: 40,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 35,
          fontSize: 38,
          fontWeight: "bold",
          color: "#a5f3fc",
          textAlign: "center",
        }}
      >
        {topic.toUpperCase()}
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 25,
          flexWrap: "wrap",
          width: "100%",
          opacity: fade,
        }}
      >
        {objects.slice(0, 6).map((object, index) => {
          const delay = index * 8;
          const movement = Math.sin(
            (frame - delay) / 12
          ) * 18;

          return (
            <div
              key={`${object.label}-${index}`}
              style={{
                width: 210,
                height: 190,
                borderRadius: 25,
                background:
                  "linear-gradient(145deg, #4338ca, #7c3aed)",
                border: "2px solid #a5b4fc",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                transform: `translateY(${movement}px) scale(${interpolate(
                  localFrame - delay,
                  [0, 20],
                  [0.7, 1],
                  { extrapolateRight: "clamp" }
                )})`,
                boxShadow: "0 15px 35px #0006",
              }}
            >
              <div style={{ fontSize: 65 }}>
                {object.icon}
              </div>

              <div
                style={{
                  marginTop: 12,
                  fontSize: 21,
                  fontWeight: "bold",
                  textAlign: "center",
                  padding: 8,
                }}
              >
                {object.label}
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 35,
          left: 45,
          right: 45,
          textAlign: "center",
          opacity: fade,
        }}
      >
        <h2 style={{ fontSize: 29, color: "#fde68a" }}>
          {scene?.title}
        </h2>

        <p style={{ fontSize: 19, lineHeight: 1.5 }}>
          {scene?.description}
        </p>

        <p style={{ fontSize: 15, color: "#c4b5fd" }}>
          Scene {sceneIndex + 1} of {scenes.length}
        </p>
      </div>
    </AbsoluteFill>
  );
}

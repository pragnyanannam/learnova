
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";

const planets = [
  { name: "Mercury", radius: 65, size: 8, speed: 1.6, color: "#aaa" },
  { name: "Venus", radius: 100, size: 13, speed: 1.2, color: "#e8bd76" },
  { name: "Earth", radius: 140, size: 15, speed: 1, color: "#38bdf8" },
  { name: "Mars", radius: 180, size: 12, speed: 0.8, color: "#f97316" },
  { name: "Jupiter", radius: 230, size: 28, speed: 0.55, color: "#d6a77a" },
  { name: "Saturn", radius: 285, size: 24, speed: 0.4, color: "#e8d29b" },
  { name: "Uranus", radius: 335, size: 18, speed: 0.3, color: "#7dd3fc" },
  { name: "Neptune", radius: 380, size: 18, speed: 0.23, color: "#4169e1" },
];

export default function SolarSystem() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const angle = (frame / (fps * 12)) * Math.PI * 2;

  const fadeIn = interpolate(frame, [0, fps * 2], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at center, #172554, #020617 75%)",
        color: "white",
        fontFamily: "Arial",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 28,
          fontSize: 42,
          fontWeight: "bold",
          letterSpacing: 3,
          opacity: fadeIn,
        }}
      >
        OUR SOLAR SYSTEM
      </div>

      <div
        style={{
          position: "relative",
          width: 850,
          height: 850,
          transform: "scale(0.78)",
        }}
      >
        {planets.map((planet) => {
          const x = 425 + Math.cos(angle * planet.speed) * planet.radius;
          const y = 425 + Math.sin(angle * planet.speed) * planet.radius;

          return (
            <div key={planet.name}>
              <div
                style={{
                  position: "absolute",
                  left: 425 - planet.radius,
                  top: 425 - planet.radius,
                  width: planet.radius * 2,
                  height: planet.radius * 2,
                  border: "1px solid #64748b",
                  borderRadius: "50%",
                  opacity: 0.4,
                }}
              />
              {planet.name === "Saturn" && (
                <div
                  style={{
                    position: "absolute",
                    left: x - 20,
                    top: y - 5,
                    width: 40,
                    height: 10,
                    border: "3px solid #f5deb3",
                    borderRadius: "50%",
                    transform: `rotate(-20deg)`,
                  }}
                />
              )}
              <div
                style={{
                  position: "absolute",
                  left: x - planet.size / 2,
                  top: y - planet.size / 2,
                  width: planet.size,
                  height: planet.size,
                  borderRadius: "50%",
                  background: planet.color,
                  boxShadow: `0 0 18px ${planet.color}`,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: x + 14,
                  top: y + 10,
                  fontSize: 13,
                  color: "#e2e8f0",
                  whiteSpace: "nowrap",
                }}
              >
                {planet.name}
              </div>
            </div>
          );
        })}

        <div
          style={{
            position: "absolute",
            left: 395,
            top: 395,
            width: 60,
            height: 60,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, #fff7ae, #facc15, #f97316)",
            boxShadow: "0 0 65px #facc15",
          }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 35,
          fontSize: 22,
          opacity: fadeIn,
        }}
      >
        Explore the eight planets orbiting our Sun!
      </div>
    </AbsoluteFill>
  );
}

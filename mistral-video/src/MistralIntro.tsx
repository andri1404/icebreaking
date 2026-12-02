import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  random,
} from "remotion";

const MISTRAL_ORANGE = "#FF7000";
const MISTRAL_YELLOW = "#FFD800";
const MISTRAL_RED = "#FA520F";
const INK = "#0B0A08";

export const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const { height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: INK }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(1200px 800px at 20% 10%, ${MISTRAL_RED}33, transparent 60%),
             radial-gradient(1000px 700px at 85% 90%, ${MISTRAL_ORANGE}2e, transparent 60%),
             radial-gradient(900px 600px at 70% 20%, ${MISTRAL_YELLOW}1a, transparent 55%)`,
          transform: `scale(${1 + Math.sin(frame / 90) * 0.04})`,
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${MISTRAL_ORANGE}14 1px, transparent 1px),
             linear-gradient(90deg, ${MISTRAL_ORANGE}14 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
          maskImage:
            "radial-gradient(1000px 700px at 50% 50%, black 30%, transparent 75%)",
          transform: `translateY(${interpolate(
            frame,
            [0, 600],
            [0, -60],
          )}px)`,
        }}
      />
      {new Array(70).fill(0).map((_, i) => {
        const x = random(`x-${i}`) * 100;
        const speed = 0.4 + random(`s-${i}`) * 1.2;
        const y =
          (height + (random(`y-${i}`) * height - (frame * speed) % (height * 1.4)));
        const top = y % (height * 1.4);
        const size = 2 + random(`z-${i}`) * 4;
        const opacity = 0.15 + random(`o-${i}`) * 0.5;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${x}%`,
              top: top - height * 0.2,
              width: size,
              height: size,
              borderRadius: "50%",
              backgroundColor:
                random(`c-${i}`) > 0.5 ? MISTRAL_ORANGE : MISTRAL_YELLOW,
              opacity,
            }}
          />
        );
      })}
      <AbsoluteFill
        style={{
          boxShadow: `inset 0 0 220px 80px ${INK}`,
        }}
      />
    </AbsoluteFill>
  );
};

export const Logo: React.FC<{ scale?: number }> = ({ scale = 1 }) => {
  const frame = useCurrentFrame();
  const bars = [0, 1, 2, 3, 4, 5, 6];

  return (
    <div
      style={{
        display: "flex",
        gap: 10 * scale,
        transform: `scale(${scale})`,
      }}
    >
      {bars.map((i) => {
        const h = [60, 100, 140, 180, 140, 100, 60][i] * scale;
        const wobble = Math.sin(frame / 12 + i * 0.8) * 6;
        return (
          <div
            key={i}
            style={{
              width: 26 * scale,
              height: h + wobble,
              borderRadius: 8 * scale,
              background: `linear-gradient(180deg, ${MISTRAL_YELLOW}, ${MISTRAL_ORANGE} 60%, ${MISTRAL_RED})`,
              boxShadow: `0 0 ${24 * scale}px ${MISTRAL_ORANGE}66`,
            }}
          />
        );
      })}
    </div>
  );
};

const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scale = spring({ frame, fps, config: { damping: 12 } });
  const wordIn = spring({ frame: frame - 20, fps, config: { damping: 100 } });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        gap: 50,
      }}
    >
      <div
        style={{
          transform: `scale(${scale})`,
          opacity: interpolate(scale, [0, 1], [0, 1]),
        }}
      >
        <Logo scale={1.2} />
      </div>
      <div
        style={{
          fontFamily: "Helvetica, Arial, sans-serif",
          fontSize: 150,
          fontWeight: 800,
          letterSpacing: -4,
          color: "white",
          transform: `translateY(${interpolate(wordIn, [0, 1], [60, 0])}px)`,
          opacity: wordIn,
        }}
      >
        Mistral AI
      </div>
    </AbsoluteFill>
  );
};

const TypingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const line1 = "Frontier AI in your hands.";
  const chars1 = Math.min(line1.length, Math.floor(frame / 3));
  const line2 = "Fast, efficient, open.";
  const chars2 = Math.max(
    0,
    Math.min(line2.length, Math.floor((frame - line1.length * 3 - 15) / 3)),
  );
  const cursorOn = Math.floor(frame / 8) % 2 === 0;
  const fadeOut = interpolate(frame, [75, 90], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "flex-start",
        padding: 260,
        opacity: fadeOut,
      }}
    >
      <div
        style={{
          fontFamily: "Menlo, Consolas, monospace",
          fontSize: 84,
          fontWeight: 600,
          color: "white",
          lineHeight: 1.4,
        }}
      >
        <div>
          {line1.slice(0, chars1)}
          {chars2 === 0 && (
            <span style={{ color: MISTRAL_ORANGE, opacity: cursorOn ? 1 : 0 }}>
              ▌
            </span>
          )}
        </div>
        <div style={{ color: MISTRAL_YELLOW, minHeight: 120 }}>
          {line2.slice(0, chars2)}
          {chars2 > 0 && (
            <span style={{ color: MISTRAL_ORANGE, opacity: cursorOn ? 1 : 0 }}>
              ▌
            </span>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const FEATURES = [
  {
    title: "Mistral Large",
    body: "Model flagship untuk reasoning tingkat frontier.",
    icon: "◆",
  },
  {
    title: "Codestral",
    body: "Model generatif kode tercepat di kelasnya.",
    icon: "⌘",
  },
  {
    title: "Ministral",
    body: "Model ringan untuk edge device & on-device.",
    icon: "◈",
  },
  {
    title: "Le Chat",
    body: "Asisten AI super cepat, semua orang bisa pakai.",
    icon: "⚡",
  },
];

const FeatureScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ padding: 140, justifyContent: "center" }}>
      <div
        style={{
          fontFamily: "Helvetica, Arial, sans-serif",
          fontSize: 72,
          fontWeight: 800,
          color: "white",
          marginBottom: 70,
          opacity: spring({ frame, fps, config: { damping: 100 } }),
          transform: `translateX(${interpolate(
            spring({ frame, fps, config: { damping: 100 } }),
            [0, 1],
            [-80, 0],
          )}px)`,
        }}
      >
        Keluarga model untuk <span style={{ color: MISTRAL_ORANGE }}>semua</span>
      </div>
      <div
        style={{
          display: "flex",
          gap: 40,
        }}
      >
        {FEATURES.map((f, i) => {
          const s = spring({
            frame: frame - 15 - i * 8,
            fps,
            config: { damping: 12 },
          });
          return (
            <div
              key={f.title}
              style={{
                flex: 1,
                padding: 44,
                borderRadius: 28,
                background: "rgba(255,255,255,0.05)",
                border: `1px solid ${MISTRAL_ORANGE}55`,
                backdropFilter: "blur(6px)",
                opacity: s,
                transform: `translateY(${interpolate(s, [0, 1], [80, 0])}px) rotate(${interpolate(
                  s,
                  [0, 1],
                  [i % 2 === 0 ? -4 : 4, 0],
                )}deg)`,
              }}
            >
              <div style={{ fontSize: 64, color: MISTRAL_YELLOW, marginBottom: 24 }}>
                {f.icon}
              </div>
              <div
                style={{
                  fontSize: 44,
                  fontWeight: 700,
                  color: "white",
                  marginBottom: 16,
                  fontFamily: "Helvetica, Arial, sans-serif",
                }}
              >
                {f.title}
              </div>
              <div
                style={{
                  fontSize: 28,
                  lineHeight: 1.45,
                  color: "rgba(255,255,255,0.75)",
                  fontFamily: "Helvetica, Arial, sans-serif",
                }}
              >
                {f.body}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const VALUES = ["Open weights.", "Open source.", "Open future."];

const ValuesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        gap: 40,
      }}
    >
      {VALUES.map((v, i) => {
        const s = spring({ frame: frame - i * 12, fps, config: { damping: 14 } });
        return (
          <div
            key={v}
            style={{
              fontFamily: "Helvetica, Arial, sans-serif",
              fontSize: 120,
              fontWeight: 800,
              color: i === 1 ? MISTRAL_ORANGE : "white",
              opacity: s,
              transform: `scale(${interpolate(s, [0, 1], [0.7, 1])})`,
              textShadow: i === 1 ? `0 0 60px ${MISTRAL_ORANGE}88` : undefined,
            }}
          >
            {v}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 12 } });
  const pulse = 1 + Math.sin(frame / 10) * 0.02;

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        gap: 60,
      }}
    >
      <div style={{ transform: `scale(${s * pulse})`, opacity: s }}>
        <Logo scale={1} />
      </div>
      <div
        style={{
          fontFamily: "Helvetica, Arial, sans-serif",
          fontSize: 96,
          fontWeight: 800,
          color: "white",
          opacity: spring({ frame: frame - 20, fps, config: { damping: 100 } }),
        }}
      >
        Build with us
      </div>
      <div
        style={{
          fontFamily: "Helvetica, Arial, sans-serif",
          fontSize: 48,
          color: MISTRAL_YELLOW,
          padding: "22px 60px",
          borderRadius: 999,
          border: `2px solid ${MISTRAL_ORANGE}`,
          boxShadow: `0 0 50px ${MISTRAL_ORANGE}55`,
          opacity: spring({ frame: frame - 35, fps, config: { damping: 100 } }),
          transform: `translateY(${interpolate(
            spring({ frame: frame - 35, fps, config: { damping: 100 } }),
            [0, 1],
            [40, 0],
          )}px)`,
        }}
      >
        mistral.ai
      </div>
    </AbsoluteFill>
  );
};

const SCENES: Array<{ start: number; duration: number; el: React.ReactNode }> = [
  { start: 0, duration: 120, el: <IntroScene /> },
  { start: 120, duration: 120, el: <TypingScene /> },
  { start: 240, duration: 180, el: <FeatureScene /> },
  { start: 420, duration: 105, el: <ValuesScene /> },
  { start: 525, duration: 75, el: <OutroScene /> },
];

export const MistralIntro: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <Backdrop />
      {SCENES.map((scene, i) => {
        if (frame < scene.start || frame >= scene.start + scene.duration) {
          return null;
        }
        return (
          <AbsoluteFill key={i}>{scene.el}</AbsoluteFill>
        );
      })}
      {SCENES.map((scene, i) => {
        if (frame < scene.start || frame >= scene.start + scene.duration) {
          return null;
        }
        const localFrame = frame - scene.start;
        const progress = interpolate(
          localFrame,
          [scene.duration - 10, scene.duration],
          [0, 1],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        );
        const progressIn = interpolate(localFrame, [0, 8], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <AbsoluteFill
            key={`fade-${i}`}
            style={{
              backgroundColor: INK,
              opacity: Math.max(progress, progressIn),
              pointerEvents: "none",
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

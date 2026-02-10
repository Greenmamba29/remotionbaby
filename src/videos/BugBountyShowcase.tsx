import "../style.css";
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Sequence,
} from "remotion";
import { GlassPanel } from "../components/GlassPanel";
import { AnimatedText } from "../components/AnimatedText";
import { Logo } from "../components/Logo";
import { Background } from "../components/Background";
import { TransitionFlash } from "../components/TransitionFlash";

/* ------------------------------------------------------------------ */
/*  Color constants                                                    */
/* ------------------------------------------------------------------ */
const RED = "#ef4444";
const GREEN = "#22c55e";
const DARK_BG = "#000814";

/* ------------------------------------------------------------------ */
/*  Scene 1 — Intro (frames 0-90)                                     */
/*  Bug icon with jitter, warning caution symbols, BUG BOUNTY slam    */
/* ------------------------------------------------------------------ */
const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  /* Bug icon flicker / jitter — rapid translateX oscillation +/-3px */
  const jitterX = Math.sin(frame * 2.7) * 3;
  const jitterY = Math.cos(frame * 3.1) * 1.5;
  const bugFlicker = frame % 4 < 1 ? 0.7 : 1;

  /* Caution symbols blink — red blinking at different rates */
  const cautionOpacity1 = Math.sin(frame * 0.25) > 0 ? 0.9 : 0.2;
  const cautionOpacity2 = Math.cos(frame * 0.3) > 0 ? 0.9 : 0.15;
  const cautionOpacity3 = Math.sin(frame * 0.35 + 1) > 0 ? 0.85 : 0.2;
  const cautionOpacity4 = Math.cos(frame * 0.2 + 2) > 0 ? 0.9 : 0.15;

  /* Bug scale-in */
  const bugScale = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 120 },
  });

  /* "BUG BOUNTY" slam down at frame 60 with spring overshoot */
  const textSlam = spring({
    frame: frame - 60,
    fps,
    config: { damping: 8, stiffness: 150, overshootClamping: false },
  });
  const textY = interpolate(textSlam, [0, 1], [-120, 0]);
  const textScale = interpolate(textSlam, [0, 1], [1.4, 1]);

  /* Glitch RGB split — active for 5 frames starting at frame 62 */
  const glitchActive = frame >= 62 && frame < 67;
  const glitchOpacity = glitchActive ? 0.6 : 0;

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: DARK_BG,
      }}
    >
      {/* Caution symbols around the bug */}
      {frame > 5 && (
        <>
          <span
            style={{
              position: "absolute",
              fontSize: 48,
              top: "28%",
              left: "30%",
              opacity: cautionOpacity1,
              filter: "drop-shadow(0 0 8px rgba(239, 68, 68, 0.6))",
            }}
          >
            {"⚠️"}
          </span>
          <span
            style={{
              position: "absolute",
              fontSize: 40,
              top: "25%",
              right: "28%",
              opacity: cautionOpacity2,
              filter: "drop-shadow(0 0 8px rgba(239, 68, 68, 0.6))",
            }}
          >
            {"⚠️"}
          </span>
          <span
            style={{
              position: "absolute",
              fontSize: 36,
              bottom: "32%",
              left: "25%",
              opacity: cautionOpacity3,
              filter: "drop-shadow(0 0 8px rgba(239, 68, 68, 0.6))",
            }}
          >
            {"⚠️"}
          </span>
          <span
            style={{
              position: "absolute",
              fontSize: 44,
              bottom: "28%",
              right: "25%",
              opacity: cautionOpacity4,
              filter: "drop-shadow(0 0 8px rgba(239, 68, 68, 0.6))",
            }}
          >
            {"⚠️"}
          </span>
        </>
      )}

      {/* Bug icon in center with jitter */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
        }}
      >
        <div
          style={{
            fontSize: 120,
            transform: `translate(${jitterX}px, ${jitterY}px) scale(${interpolate(bugScale, [0, 1], [0, 1])})`,
            opacity: bugFlicker,
            filter: `drop-shadow(0 0 20px ${RED}) drop-shadow(0 0 40px rgba(239, 68, 68, 0.4))`,
            lineHeight: 1,
          }}
        >
          {"🐛"}
        </div>

        {/* "BUG BOUNTY" text — slams down at frame 60 */}
        {frame >= 60 && (
          <div
            style={{
              position: "relative",
              transform: `translateY(${textY}px) scale(${textScale})`,
              opacity: textSlam,
            }}
          >
            {/* Glitch RGB split layers */}
            {glitchActive && (
              <>
                <span
                  style={{
                    position: "absolute",
                    top: 0,
                    left: -2,
                    fontSize: 72,
                    fontWeight: 900,
                    fontFamily: "monospace",
                    color: RED,
                    opacity: glitchOpacity,
                    letterSpacing: "0.08em",
                  }}
                >
                  BUG BOUNTY
                </span>
                <span
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 2,
                    fontSize: 72,
                    fontWeight: 900,
                    fontFamily: "monospace",
                    color: "#22ff22",
                    opacity: glitchOpacity * 0.7,
                    letterSpacing: "0.08em",
                  }}
                >
                  BUG BOUNTY
                </span>
                <span
                  style={{
                    position: "absolute",
                    top: -2,
                    left: 0,
                    fontSize: 72,
                    fontWeight: 900,
                    fontFamily: "monospace",
                    color: "#4488ff",
                    opacity: glitchOpacity * 0.5,
                    letterSpacing: "0.08em",
                  }}
                >
                  BUG BOUNTY
                </span>
              </>
            )}
            {/* Main text */}
            <span
              style={{
                position: "relative",
                fontSize: 72,
                fontWeight: 900,
                fontFamily: "monospace",
                color: "#ffffff",
                letterSpacing: "0.08em",
                textShadow: `0 0 30px ${RED}, 0 0 60px rgba(239, 68, 68, 0.3)`,
              }}
            >
              BUG BOUNTY
            </span>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  Scene 2 — Problem Statement (frames 90-180)                       */
/*  Typewriter text, bug scurries off screen                          */
/* ------------------------------------------------------------------ */
const ProblemScene: React.FC = () => {
  const frame = useCurrentFrame();

  const sceneOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  /* Bug scurries off to the right */
  const bugExitX = interpolate(frame, [0, 40], [0, 1200], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bugExitY = Math.sin(frame * 0.8) * 8;
  const bugExitOpacity = interpolate(frame, [25, 40], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  /* Typewriter line 1: starts at frame 10 */
  const line1 = "Bugs slow you down...";
  const line1Chars = Math.floor(
    interpolate(frame - 10, [0, line1.length * 2], [0, line1.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  /* Typewriter line 2: starts at frame 50 */
  const line2 = "Security issues lurking?";
  const line2Chars = Math.floor(
    interpolate(frame - 50, [0, line2.length * 2], [0, line2.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: sceneOpacity,
      }}
    >
      {/* Bug scurrying off */}
      <div
        style={{
          position: "absolute",
          top: "35%",
          left: "45%",
          fontSize: 60,
          transform: `translateX(${bugExitX}px) translateY(${bugExitY}px) scaleX(-1)`,
          opacity: bugExitOpacity,
        }}
      >
        {"🐛"}
      </div>

      {/* Typewriter text */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 32,
        }}
      >
        <div
          style={{
            fontFamily: "monospace",
            fontSize: 48,
            fontWeight: 700,
            color: "#ffffff",
            minHeight: 60,
          }}
        >
          {frame >= 10 && (
            <span>
              {line1.substring(0, line1Chars)}
              {line1Chars < line1.length && (
                <span style={{ opacity: frame % 10 < 5 ? 1 : 0 }}>|</span>
              )}
            </span>
          )}
        </div>

        <div
          style={{
            fontFamily: "monospace",
            fontSize: 48,
            fontWeight: 700,
            color: RED,
            minHeight: 60,
            textShadow: `0 0 20px rgba(239, 68, 68, 0.4)`,
          }}
        >
          {frame >= 50 && (
            <span>
              {line2.substring(0, line2Chars)}
              {line2Chars < line2.length && (
                <span style={{ opacity: frame % 10 < 5 ? 1 : 0, color: "#ffffff" }}>|</span>
              )}
            </span>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  Scene 3 — Solution Introduction (frames 180-300)                   */
/*  Glitch transition, color shift red -> green, shield + checkmark   */
/* ------------------------------------------------------------------ */
const SolutionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  /* Glitch static bars for first 5 frames */
  const showGlitch = frame < 5;

  /* Color shift from red to green */
  const colorShiftProgress = interpolate(frame, [5, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const accentR = interpolate(colorShiftProgress, [0, 1], [239, 34]);
  const accentG = interpolate(colorShiftProgress, [0, 1], [68, 197]);
  const accentB = interpolate(colorShiftProgress, [0, 1], [68, 94]);
  const accentColor = `rgb(${Math.round(accentR)}, ${Math.round(accentG)}, ${Math.round(accentB)})`;

  /* Shield entrance */
  const shieldSpring = spring({
    frame: frame - 15,
    fps,
    config: { damping: 10, stiffness: 100 },
  });
  const shieldScale = interpolate(shieldSpring, [0, 1], [0, 1]);

  /* Shield glow pulse */
  const shieldGlow = interpolate(
    Math.sin((frame - 15) * 0.08),
    [-1, 1],
    [0.4, 1]
  );

  /* Title text */
  const titleOpacity = interpolate(frame, [30, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  /* Subtitle */
  const subOpacity = interpolate(frame, [55, 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const subY = interpolate(frame, [55, 75], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Glitch static bars */}
      {showGlitch && (
        <AbsoluteFill style={{ zIndex: 10 }}>
          {Array.from({ length: 20 }).map((_, i) => {
            const hue = (i * 47 + frame * 123) % 360;
            const yPos = ((i * 54 + frame * 37) % 1080);
            const height = 10 + (i * 7) % 40;
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  top: yPos,
                  left: 0,
                  width: "100%",
                  height,
                  background: `hsla(${hue}, 80%, 50%, 0.15)`,
                }}
              />
            );
          })}
        </AbsoluteFill>
      )}

      {/* Main content */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
        }}
      >
        {/* Shield icon */}
        <div
          style={{
            fontSize: 110,
            transform: `scale(${shieldScale})`,
            filter: `drop-shadow(0 0 ${30 * shieldGlow}px ${GREEN}) drop-shadow(0 0 60px rgba(34, 197, 94, 0.3))`,
            lineHeight: 1,
          }}
        >
          {"🛡️"}
        </div>

        {/* Title */}
        <div
          style={{
            fontFamily: "monospace",
            fontSize: 54,
            fontWeight: 800,
            color: accentColor,
            opacity: titleOpacity,
            textShadow: `0 0 30px ${GREEN}, 0 0 60px rgba(34, 197, 94, 0.2)`,
            letterSpacing: "0.04em",
          }}
        >
          DiscoverMake Bug Bounty
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontFamily: "monospace",
            fontSize: 28,
            color: "rgba(255, 255, 255, 0.7)",
            opacity: subOpacity,
            transform: `translateY(${subY}px)`,
          }}
        >
          Community-powered security
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  Scene 4 — How It Works (frames 300-600)                            */
/*  Three steps: Report, Review & Fix, Reward                         */
/* ------------------------------------------------------------------ */

/* Step 1: Report (local frames 0-100) */
const StepReport: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 80 },
  });
  const slideX = interpolate(enterSpring, [0, 1], [-200, 0]);

  /* Badge bounce */
  const badgeSpring = spring({
    frame: frame - 5,
    fps,
    config: { damping: 8, stiffness: 150 },
  });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 60,
        flexDirection: "row",
        padding: "0 120px",
      }}
    >
      {/* Left side: Badge + Icon + Label */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
          transform: `translateX(${slideX}px)`,
          opacity: enterSpring,
        }}
      >
        {/* Number badge */}
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: "50%",
            background: GREEN,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 28,
            fontWeight: 900,
            color: "#000814",
            fontFamily: "monospace",
            transform: `scale(${interpolate(badgeSpring, [0, 1], [0, 1])})`,
            boxShadow: `0 0 20px rgba(34, 197, 94, 0.5)`,
          }}
        >
          1
        </div>

        {/* Flag icon */}
        <div style={{ fontSize: 80, lineHeight: 1 }}>{"🚩"}</div>

        <div
          style={{
            fontFamily: "monospace",
            fontSize: 36,
            fontWeight: 700,
            color: "#ffffff",
          }}
        >
          Report a Bug
        </div>
      </div>

      {/* Right side: glassmorphic form panel */}
      <GlassPanel
        enterFrom="right"
        delay={15}
        blur={14}
        opacity={0.1}
        style={{
          padding: "32px 40px",
          width: 480,
          boxShadow: "0 20px 60px rgba(0, 0, 0, 0.4), 0 0 40px rgba(34, 197, 94, 0.08)",
        }}
      >
        {/* Fake form fields */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              fontFamily: "monospace",
              fontSize: 14,
              color: GREEN,
              marginBottom: 4,
            }}
          >
            {">"} new_report.submit()
          </div>
          {[
            { label: "Bug Title", width: "85%" },
            { label: "Severity", width: "45%" },
            { label: "Description", width: "100%" },
          ].map((field, i) => (
            <div key={i} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <span
                style={{
                  fontFamily: "monospace",
                  fontSize: 13,
                  color: "rgba(255,255,255,0.5)",
                }}
              >
                {field.label}
              </span>
              <div
                style={{
                  height: field.label === "Description" ? 48 : 32,
                  borderRadius: 6,
                  background: "rgba(255, 255, 255, 0.08)",
                  border: "1px solid rgba(255, 255, 255, 0.15)",
                  width: field.width,
                }}
              />
            </div>
          ))}
          {/* Submit button */}
          <div
            style={{
              height: 36,
              borderRadius: 8,
              background: `linear-gradient(135deg, ${GREEN}, #16a34a)`,
              width: 140,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "monospace",
              fontSize: 14,
              fontWeight: 700,
              color: "#000",
              marginTop: 4,
              boxShadow: `0 4px 16px rgba(34, 197, 94, 0.3)`,
            }}
          >
            Submit
          </div>
        </div>
      </GlassPanel>
    </AbsoluteFill>
  );
};

/* Step 2: Review & Fix (local frames 0-100) */
const StepReview: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 80 },
  });
  const slideX = interpolate(enterSpring, [0, 1], [200, 0]);

  /* Badge bounce */
  const badgeSpring = spring({
    frame: frame - 5,
    fps,
    config: { damping: 8, stiffness: 150 },
  });

  /* Animated code line color shifting */
  const codeLines = [
    { text: "function validateInput(data) {", indent: 0 },
    { text: "  if (!data.sanitized) {", indent: 1 },
    { text: '    throw new Error("XSS risk");', indent: 2 },
    { text: "  }", indent: 1 },
    { text: "  return data.clean();", indent: 1 },
    { text: "}", indent: 0 },
  ];

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 60,
        flexDirection: "row",
        padding: "0 120px",
      }}
    >
      {/* Left: animated code panel */}
      <GlassPanel
        enterFrom="left"
        delay={10}
        blur={14}
        opacity={0.1}
        style={{
          padding: "28px 32px",
          width: 520,
          boxShadow: "0 20px 60px rgba(0, 0, 0, 0.4)",
        }}
      >
        {/* Title bar dots */}
        <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: RED }} />
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#f59e0b" }} />
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: GREEN }} />
        </div>
        {codeLines.map((line, i) => {
          /* Lines change from red to green as frame progresses */
          const lineThreshold = 20 + i * 12;
          const lineFixed = frame > lineThreshold;
          const lineColor = lineFixed ? GREEN : RED;
          const lineOpacity = interpolate(
            frame,
            [5 + i * 6, 10 + i * 6],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );

          return (
            <div
              key={i}
              style={{
                fontFamily: "monospace",
                fontSize: 16,
                color: lineColor,
                opacity: lineOpacity,
                paddingLeft: line.indent * 20,
                marginBottom: 6,
                textShadow: lineFixed
                  ? `0 0 8px rgba(34, 197, 94, 0.3)`
                  : `0 0 8px rgba(239, 68, 68, 0.3)`,
              }}
            >
              {line.text}
            </div>
          );
        })}
      </GlassPanel>

      {/* Right side: Badge + Icon + Label */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
          transform: `translateX(${slideX}px)`,
          opacity: enterSpring,
        }}
      >
        {/* Number badge */}
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: "50%",
            background: GREEN,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 28,
            fontWeight: 900,
            color: "#000814",
            fontFamily: "monospace",
            transform: `scale(${interpolate(badgeSpring, [0, 1], [0, 1])})`,
            boxShadow: `0 0 20px rgba(34, 197, 94, 0.5)`,
          }}
        >
          2
        </div>

        <div style={{ fontSize: 80, lineHeight: 1 }}>{"🔧"}</div>

        <div
          style={{
            fontFamily: "monospace",
            fontSize: 36,
            fontWeight: 700,
            color: "#ffffff",
          }}
        >
          Expert Fixes It
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* Step 3: Reward (local frames 0-100) */
const StepReward: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 80 },
  });

  /* Badge bounce */
  const badgeSpring = spring({
    frame: frame - 5,
    fps,
    config: { damping: 8, stiffness: 150 },
  });

  /* Coin spinning effect — scaleX oscillation to simulate 3D spin */
  const coinSpin = Math.cos(frame * 0.15);
  const coinScaleX = interpolate(coinSpin, [-1, 1], [0.15, 1]);

  /* Coin drop into position */
  const coinDropY = interpolate(frame, [10, 40], [-80, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const coinDropOpacity = interpolate(frame, [10, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  /* Hand gesture appearing below coin */
  const handOpacity = interpolate(frame, [35, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const handY = interpolate(frame, [35, 50], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  /* Reward amount counter */
  const rewardAmount = Math.floor(
    interpolate(frame, [45, 80], [0, 5000], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 40,
        flexDirection: "column",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 80,
          opacity: enterSpring,
        }}
      >
        {/* Left: coin + hand */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 0,
          }}
        >
          {/* Spinning coin */}
          <div
            style={{
              fontSize: 100,
              lineHeight: 1,
              transform: `scaleX(${coinScaleX}) translateY(${coinDropY}px)`,
              opacity: coinDropOpacity,
              filter: `drop-shadow(0 0 20px rgba(234, 179, 8, 0.5))`,
            }}
          >
            {"🪙"}
          </div>
          {/* Hand gesture below coin */}
          <div
            style={{
              fontSize: 70,
              lineHeight: 1,
              opacity: handOpacity,
              transform: `translateY(${handY}px)`,
              marginTop: -10,
            }}
          >
            {"🤲"}
          </div>
        </div>

        {/* Right: badge + label */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
          }}
        >
          {/* Number badge */}
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: "50%",
              background: GREEN,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 900,
              color: "#000814",
              fontFamily: "monospace",
              transform: `scale(${interpolate(badgeSpring, [0, 1], [0, 1])})`,
              boxShadow: `0 0 20px rgba(34, 197, 94, 0.5)`,
            }}
          >
            3
          </div>

          <div
            style={{
              fontFamily: "monospace",
              fontSize: 36,
              fontWeight: 700,
              color: "#ffffff",
            }}
          >
            Earn Rewards
          </div>

          {/* Reward counter */}
          {frame >= 45 && (
            <div
              style={{
                fontFamily: "monospace",
                fontSize: 48,
                fontWeight: 900,
                color: GREEN,
                textShadow: `0 0 20px rgba(34, 197, 94, 0.5)`,
              }}
            >
              ${rewardAmount.toLocaleString()}
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  Scene 5 — Benefits (frames 600-780)                                */
/*  Text fading in from below, world map dot grid background          */
/* ------------------------------------------------------------------ */

/* Simple world map dots — a rough grid suggesting continents */
const WorldMapDots: React.FC = () => {
  const frame = useCurrentFrame();

  /* Rough continent shapes as arrays of [col, row] on a 40x20 grid */
  const continentDots: [number, number][] = [
    /* North America */
    [8,3],[9,3],[10,3],[11,3],[7,4],[8,4],[9,4],[10,4],[11,4],[12,4],
    [7,5],[8,5],[9,5],[10,5],[11,5],[8,6],[9,6],[10,6],[9,7],[10,7],
    /* South America */
    [11,9],[12,9],[11,10],[12,10],[13,10],[11,11],[12,11],[13,11],
    [12,12],[13,12],[12,13],[13,13],[12,14],
    /* Europe */
    [18,3],[19,3],[20,3],[21,3],[18,4],[19,4],[20,4],[21,4],[22,4],
    [19,5],[20,5],[21,5],
    /* Africa */
    [19,7],[20,7],[21,7],[19,8],[20,8],[21,8],[22,8],
    [20,9],[21,9],[22,9],[20,10],[21,10],[22,10],
    [21,11],[22,11],[21,12],
    /* Asia */
    [23,3],[24,3],[25,3],[26,3],[27,3],[28,3],[29,3],
    [23,4],[24,4],[25,4],[26,4],[27,4],[28,4],[29,4],[30,4],
    [24,5],[25,5],[26,5],[27,5],[28,5],[29,5],[30,5],[31,5],
    [25,6],[26,6],[27,6],[28,6],[29,6],[30,6],
    [27,7],[28,7],[29,7],[30,7],
    /* Australia */
    [30,10],[31,10],[32,10],[30,11],[31,11],[32,11],[33,11],
    [31,12],[32,12],
  ];

  return (
    <AbsoluteFill style={{ opacity: 0.08 }}>
      {continentDots.map(([col, row], i) => {
        /* Pulsate each dot with slight phase offset */
        const pulse = interpolate(
          Math.sin((frame * 0.06) + i * 0.3),
          [-1, 1],
          [0.3, 1]
        );
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: col * 48,
              top: row * 54,
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: GREEN,
              opacity: pulse,
              boxShadow: `0 0 ${4 * pulse}px ${GREEN}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

const BenefitsScene: React.FC = () => {
  const frame = useCurrentFrame();

  /* Line 1: "Improve security continuously" */
  const line1Opacity = interpolate(frame, [15, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const line1Y = interpolate(frame, [15, 40], [40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  /* Line 2: "Build trust with users" */
  const line2Opacity = interpolate(frame, [60, 85], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const line2Y = interpolate(frame, [60, 85], [40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  /* Pulsating shield */
  const shieldPulse = interpolate(
    Math.sin(frame * 0.08),
    [-1, 1],
    [0.95, 1.05]
  );

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* World map dots */}
      <WorldMapDots />

      {/* Benefits text */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 40,
          zIndex: 1,
        }}
      >
        {/* Shield */}
        <div
          style={{
            fontSize: 72,
            lineHeight: 1,
            transform: `scale(${shieldPulse})`,
            filter: `drop-shadow(0 0 30px rgba(34, 197, 94, 0.5))`,
          }}
        >
          {"🛡️"}
        </div>

        <div
          style={{
            fontFamily: "monospace",
            fontSize: 46,
            fontWeight: 700,
            color: "#ffffff",
            opacity: line1Opacity,
            transform: `translateY(${line1Y}px)`,
            textShadow: `0 0 30px rgba(34, 197, 94, 0.2)`,
          }}
        >
          Improve security continuously
        </div>

        <div
          style={{
            fontFamily: "monospace",
            fontSize: 46,
            fontWeight: 700,
            color: GREEN,
            opacity: line2Opacity,
            transform: `translateY(${line2Y}px)`,
            textShadow: `0 0 30px rgba(34, 197, 94, 0.3)`,
          }}
        >
          Build trust with users
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  Scene 6 — Closing (frames 780-900)                                 */
/*  Join text, logo with shield, bug with checkmark, fade to black    */
/* ------------------------------------------------------------------ */
const ClosingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  /* Scene fade in */
  const fadeIn = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  /* Fade to black at end (last 30 frames of scene = local frames 90-120) */
  const fadeOut = interpolate(frame, [90, 120], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  /* Join text spring */
  const joinSpring = spring({
    frame: frame - 5,
    fps,
    config: { damping: 12, stiffness: 80 },
  });

  /* Bug reappears in corner with victory checkmark */
  const bugEnter = interpolate(frame, [30, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bugX = interpolate(frame, [30, 50], [200, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  /* Shield pulse next to logo */
  const shieldGlow = interpolate(
    Math.sin(frame * 0.1),
    [-1, 1],
    [0.8, 1.1]
  );

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: Math.min(fadeIn, fadeOut),
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 36,
        }}
      >
        {/* Join text */}
        <div
          style={{
            fontFamily: "monospace",
            fontSize: 52,
            fontWeight: 800,
            color: "#ffffff",
            opacity: joinSpring,
            transform: `scale(${interpolate(joinSpring, [0, 1], [0.9, 1])})`,
            textShadow: `0 0 30px rgba(34, 197, 94, 0.3)`,
            letterSpacing: "0.02em",
            textAlign: "center",
          }}
        >
          Join the Bug Bounty Program
        </div>

        {/* Logo + Shield row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
          }}
        >
          <Logo size={80} delay={10} withGlow />
          <span
            style={{
              fontSize: 64,
              transform: `scale(${shieldGlow})`,
              filter: `drop-shadow(0 0 20px rgba(34, 197, 94, 0.5))`,
              lineHeight: 1,
            }}
          >
            {"🛡️"}
          </span>
        </div>

        {/* Subtitle */}
        <AnimatedText
          text="Secure the future together"
          type="fade"
          delay={25}
          style={{
            fontFamily: "monospace",
            fontSize: 28,
            color: "rgba(255, 255, 255, 0.6)",
          }}
        />
      </div>

      {/* Bug reappears in bottom-right corner with green checkmark */}
      {frame >= 30 && (
        <div
          style={{
            position: "absolute",
            bottom: 80,
            right: 100,
            opacity: bugEnter,
            transform: `translateX(${bugX}px)`,
            display: "flex",
            alignItems: "flex-start",
          }}
        >
          <span style={{ fontSize: 64, lineHeight: 1 }}>{"🐛"}</span>
          <span
            style={{
              fontSize: 40,
              lineHeight: 1,
              marginLeft: -12,
              marginTop: -8,
              filter: `drop-shadow(0 0 8px ${GREEN})`,
            }}
          >
            {"✅"}
          </span>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ================================================================== */
/*  Main Composition — BugBountyShowcase                               */
/*  30 seconds, 900 frames @ 30fps, 1920x1080                         */
/* ================================================================== */
export const BugBountyShowcase: React.FC = () => {
  const frame = useCurrentFrame();

  /* ---- Cross-fade helpers ---- */
  const CROSS = 12;

  const sceneFade = (sceneStart: number, sceneDuration: number) => {
    const fadeInEnd = sceneStart + CROSS;
    const fadeOutStart = sceneStart + sceneDuration - CROSS;
    const sceneEnd = sceneStart + sceneDuration;

    const fadeInOpacity = interpolate(
      frame,
      [sceneStart, fadeInEnd],
      [0, 1],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
    const fadeOutOpacity = interpolate(
      frame,
      [fadeOutStart, sceneEnd],
      [1, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );

    return Math.min(fadeInOpacity, fadeOutOpacity);
  };

  /* Scene definitions */
  const scenes = {
    intro: { start: 0, duration: 90 },
    problem: { start: 90, duration: 90 },
    solution: { start: 180, duration: 120 },
    stepReport: { start: 300, duration: 100 },
    stepReview: { start: 400, duration: 100 },
    stepReward: { start: 500, duration: 100 },
    benefits: { start: 600, duration: 180 },
    closing: { start: 780, duration: 120 },
  };

  return (
    <AbsoluteFill style={{ backgroundColor: DARK_BG }}>
      {/* Base background */}
      <Background variant="cyber" animated />

      {/* Scanline overlay for cybersecurity feel */}
      <AbsoluteFill
        style={{
          background:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 255, 100, 0.015) 2px, rgba(0, 255, 100, 0.015) 4px)",
          pointerEvents: "none",
          zIndex: 100,
        }}
      />

      {/* ---- Scene 1: Intro ---- */}
      <Sequence from={scenes.intro.start} durationInFrames={scenes.intro.duration}>
        <AbsoluteFill style={{ opacity: sceneFade(scenes.intro.start, scenes.intro.duration) }}>
          <IntroScene />
        </AbsoluteFill>
      </Sequence>

      {/* ---- Scene 2: Problem Statement ---- */}
      <Sequence from={scenes.problem.start} durationInFrames={scenes.problem.duration}>
        <AbsoluteFill style={{ opacity: sceneFade(scenes.problem.start, scenes.problem.duration) }}>
          <ProblemScene />
        </AbsoluteFill>
      </Sequence>

      {/* ---- Scene 3: Solution Introduction ---- */}
      <Sequence from={scenes.solution.start} durationInFrames={scenes.solution.duration}>
        <AbsoluteFill style={{ opacity: sceneFade(scenes.solution.start, scenes.solution.duration) }}>
          <SolutionScene />
        </AbsoluteFill>
      </Sequence>

      {/* ---- Scene 4a: Step 1 - Report ---- */}
      <Sequence from={scenes.stepReport.start} durationInFrames={scenes.stepReport.duration}>
        <AbsoluteFill style={{ opacity: sceneFade(scenes.stepReport.start, scenes.stepReport.duration) }}>
          <StepReport />
        </AbsoluteFill>
      </Sequence>

      {/* ---- Scene 4b: Step 2 - Review & Fix ---- */}
      <Sequence from={scenes.stepReview.start} durationInFrames={scenes.stepReview.duration}>
        <AbsoluteFill style={{ opacity: sceneFade(scenes.stepReview.start, scenes.stepReview.duration) }}>
          <StepReview />
        </AbsoluteFill>
      </Sequence>

      {/* ---- Scene 4c: Step 3 - Reward ---- */}
      <Sequence from={scenes.stepReward.start} durationInFrames={scenes.stepReward.duration}>
        <AbsoluteFill style={{ opacity: sceneFade(scenes.stepReward.start, scenes.stepReward.duration) }}>
          <StepReward />
        </AbsoluteFill>
      </Sequence>

      {/* ---- Scene 5: Benefits ---- */}
      <Sequence from={scenes.benefits.start} durationInFrames={scenes.benefits.duration}>
        <AbsoluteFill style={{ opacity: sceneFade(scenes.benefits.start, scenes.benefits.duration) }}>
          <BenefitsScene />
        </AbsoluteFill>
      </Sequence>

      {/* ---- Scene 6: Closing ---- */}
      <Sequence from={scenes.closing.start} durationInFrames={scenes.closing.duration}>
        <AbsoluteFill style={{ opacity: sceneFade(scenes.closing.start, scenes.closing.duration) }}>
          <ClosingScene />
        </AbsoluteFill>
      </Sequence>

      {/* ---- Transition flashes between scenes ---- */}
      <TransitionFlash startFrame={scenes.problem.start} duration={10} color={`rgba(239, 68, 68, 0.25)`} />
      <TransitionFlash startFrame={scenes.solution.start} duration={8} color={`rgba(34, 197, 94, 0.3)`} />
      <TransitionFlash startFrame={scenes.stepReport.start} duration={8} color={`rgba(34, 197, 94, 0.2)`} />
      <TransitionFlash startFrame={scenes.stepReview.start} duration={8} color={`rgba(34, 197, 94, 0.2)`} />
      <TransitionFlash startFrame={scenes.stepReward.start} duration={8} color={`rgba(234, 179, 8, 0.25)`} />
      <TransitionFlash startFrame={scenes.benefits.start} duration={10} color={`rgba(34, 197, 94, 0.2)`} />
      <TransitionFlash startFrame={scenes.closing.start} duration={12} color={`rgba(255, 255, 255, 0.15)`} />
    </AbsoluteFill>
  );
};

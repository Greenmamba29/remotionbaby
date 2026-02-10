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
/*  Language data                                                       */
/* ------------------------------------------------------------------ */
interface LangData {
  code: string;
  flag: string;
  header: string;
  items: string[];
  rtl: boolean;
  fontScale: number;
}

const LANGUAGES: Record<string, LangData> = {
  EN: {
    code: "EN",
    flag: "\u{1F1FA}\u{1F1F8}",
    header: "DiscoverMake Marketplace",
    items: ["Templates", "Experts", "Bug Bounty"],
    rtl: false,
    fontScale: 1,
  },
  ES: {
    code: "ES",
    flag: "\u{1F1EA}\u{1F1F8}",
    header: "DiscoverMake Mercado",
    items: ["Plantillas", "Expertos", "Recompensas"],
    rtl: false,
    fontScale: 1,
  },
  AR: {
    code: "AR",
    flag: "\u{1F1F8}\u{1F1E6}",
    header: "DiscoverMake \u0633\u0648\u0642",
    items: ["\u0642\u0648\u0627\u0644\u0628", "\u062E\u0628\u0631\u0627\u0621", "\u0645\u0643\u0627\u0641\u0622\u062A"],
    rtl: true,
    fontScale: 1,
  },
  ZH: {
    code: "ZH",
    flag: "\u{1F1E8}\u{1F1F3}",
    header: "DiscoverMake \u5E02\u573A",
    items: ["\u6A21\u677F", "\u4E13\u5BB6", "\u8D4F\u91D1"],
    rtl: false,
    fontScale: 1.15,
  },
};

/* ------------------------------------------------------------------ */
/*  World map dot grid (faint background)                               */
/* ------------------------------------------------------------------ */
const WorldDotGrid: React.FC<{ opacity?: number }> = ({ opacity = 0.06 }) => {
  const dots: { x: number; y: number }[] = [];
  for (let row = 0; row < 18; row++) {
    for (let col = 0; col < 32; col++) {
      // Approximate "world map" shape using sine/cosine modulation
      const nx = col / 32;
      const ny = row / 18;
      const inContinent =
        // North America
        (nx > 0.08 && nx < 0.32 && ny > 0.15 && ny < 0.55) ||
        // South America
        (nx > 0.18 && nx < 0.32 && ny > 0.55 && ny < 0.85) ||
        // Europe
        (nx > 0.4 && nx < 0.58 && ny > 0.12 && ny < 0.42) ||
        // Africa
        (nx > 0.42 && nx < 0.58 && ny > 0.35 && ny < 0.82) ||
        // Asia
        (nx > 0.55 && nx < 0.85 && ny > 0.1 && ny < 0.55) ||
        // Australia
        (nx > 0.75 && nx < 0.9 && ny > 0.6 && ny < 0.8);

      if (inContinent) {
        dots.push({ x: (col / 32) * 1920, y: (row / 18) * 1080 });
      }
    }
  }

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      {dots.map((d, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: d.x,
            top: d.y,
            width: 4,
            height: 4,
            borderRadius: "50%",
            background: "#8b5cf6",
          }}
        />
      ))}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  Globe language indicator                                            */
/* ------------------------------------------------------------------ */
const GlobeIndicator: React.FC<{
  fromCode: string;
  toCode: string;
  flag: string;
  progress: number;
}> = ({ fromCode, toCode, flag, progress }) => {
  const fromOpacity = interpolate(progress, [0, 0.4], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const toOpacity = interpolate(progress, [0.4, 0.8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flagScale = interpolate(progress, [0.3, 0.7], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 40,
        right: 60,
        display: "flex",
        alignItems: "center",
        gap: 14,
        zIndex: 20,
      }}
    >
      {/* Globe icon (circle with meridians) */}
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: "50%",
          border: "2px solid #8b5cf6",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
          background: "rgba(139, 92, 246, 0.1)",
        }}
      >
        {/* Vertical meridian */}
        <div
          style={{
            position: "absolute",
            width: 24,
            height: 44,
            borderRadius: "50%",
            border: "1.5px solid rgba(139, 92, 246, 0.5)",
          }}
        />
        {/* Horizontal line */}
        <div
          style={{
            position: "absolute",
            width: 44,
            height: 0,
            borderTop: "1.5px solid rgba(139, 92, 246, 0.5)",
          }}
        />
        {/* Second meridian */}
        <div
          style={{
            position: "absolute",
            width: 38,
            height: 44,
            borderRadius: "50%",
            border: "1.5px solid rgba(139, 92, 246, 0.3)",
          }}
        />
      </div>

      {/* Language codes */}
      <div style={{ position: "relative", width: 40, height: 28 }}>
        <span
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#8b5cf6",
            fontFamily: "Inter, sans-serif",
            fontWeight: 700,
            fontSize: 18,
            opacity: fromOpacity,
          }}
        >
          {fromCode}
        </span>
        <span
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#8b5cf6",
            fontFamily: "Inter, sans-serif",
            fontWeight: 700,
            fontSize: 18,
            opacity: toOpacity,
          }}
        >
          {toCode}
        </span>
      </div>

      {/* Flag emoji */}
      <span
        style={{
          fontSize: 32,
          transform: `scale(${flagScale})`,
          opacity: flagScale,
        }}
      >
        {flag}
      </span>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  Nav bar UI card (the mockup interface)                              */
/* ------------------------------------------------------------------ */
const NavBarCard: React.FC<{
  lang: LangData;
  opacity?: number;
  flipRotateY?: number;
  clipPath?: string;
  style?: React.CSSProperties;
}> = ({ lang, opacity = 1, flipRotateY = 0, clipPath, style = {} }) => {
  return (
    <div
      style={{
        width: 900,
        perspective: 1200,
        opacity,
        ...style,
      }}
    >
      <div
        style={{
          background: "rgba(255, 255, 255, 0.12)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          borderRadius: 20,
          border: "1px solid rgba(255, 255, 255, 0.2)",
          boxShadow:
            "0 12px 48px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.05)",
          padding: "0",
          transform: `rotateY(${flipRotateY}deg)`,
          backfaceVisibility: "hidden",
          clipPath: clipPath || "none",
          direction: lang.rtl ? "rtl" : "ltr",
          overflow: "hidden",
        }}
      >
        {/* Browser-style top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "14px 20px",
            borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
            background: "rgba(255, 255, 255, 0.04)",
            direction: "ltr",
          }}
        >
          <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#ef4444" }} />
          <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#f59e0b" }} />
          <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#22c55e" }} />
          <div
            style={{
              marginLeft: 16,
              flex: 1,
              height: 26,
              borderRadius: 6,
              background: "rgba(255, 255, 255, 0.06)",
              display: "flex",
              alignItems: "center",
              paddingLeft: 12,
              paddingRight: 12,
            }}
          >
            <span
              style={{
                color: "rgba(100, 100, 130, 0.7)",
                fontSize: 12,
                fontFamily: "Inter, sans-serif",
              }}
            >
              discovermake.com
            </span>
          </div>
        </div>

        {/* Header */}
        <div
          style={{
            padding: "24px 36px 0 36px",
            textAlign: lang.rtl ? "right" : "left",
          }}
        >
          <span
            style={{
              color: "#1e1b4b",
              fontFamily: "Inter, sans-serif",
              fontWeight: 800,
              fontSize: 28 * lang.fontScale,
              letterSpacing: "-0.01em",
            }}
          >
            {lang.header}
          </span>
        </div>

        {/* Nav items */}
        <div
          style={{
            display: "flex",
            gap: 0,
            padding: "20px 36px 24px 36px",
            justifyContent: lang.rtl ? "flex-end" : "flex-start",
            flexDirection: lang.rtl ? "row-reverse" : "row",
          }}
        >
          {lang.items.map((item, i) => (
            <div
              key={i}
              style={{
                padding: "10px 24px",
                borderRadius: 10,
                background:
                  i === 0
                    ? "linear-gradient(135deg, #6366f1, #8b5cf6)"
                    : "rgba(99, 102, 241, 0.08)",
                color: i === 0 ? "#ffffff" : "#4338ca",
                fontFamily: "Inter, sans-serif",
                fontWeight: 600,
                fontSize: 16 * lang.fontScale,
                marginRight: lang.rtl ? 0 : 10,
                marginLeft: lang.rtl ? 10 : 0,
                whiteSpace: "nowrap",
              }}
            >
              {item}
            </div>
          ))}
        </div>

        {/* Fake content area */}
        <div
          style={{
            padding: "0 36px 28px 36px",
            display: "flex",
            flexDirection: "column",
            gap: 10,
            alignItems: lang.rtl ? "flex-end" : "flex-start",
          }}
        >
          <div
            style={{
              height: 10,
              width: "65%",
              borderRadius: 5,
              background: "rgba(99, 102, 241, 0.1)",
            }}
          />
          <div
            style={{
              height: 10,
              width: "45%",
              borderRadius: 5,
              background: "rgba(99, 102, 241, 0.07)",
            }}
          />
          <div
            style={{
              height: 10,
              width: "55%",
              borderRadius: 5,
              background: "rgba(99, 102, 241, 0.05)",
            }}
          />
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  Sliding text element for crossfade transitions                      */
/* ------------------------------------------------------------------ */
const SlidingText: React.FC<{
  fromText: string;
  toText: string;
  progress: number;
  fontSize?: number;
  fontWeight?: number;
  color?: string;
  toFontScale?: number;
}> = ({
  fromText,
  toText,
  progress,
  fontSize = 16,
  fontWeight = 600,
  color = "#4338ca",
  toFontScale = 1,
}) => {
  const fromX = interpolate(progress, [0, 0.5], [0, -60], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fromOpacity = interpolate(progress, [0, 0.4], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const toX = interpolate(progress, [0.4, 0.9], [60, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const toOpacity = interpolate(progress, [0.4, 0.9], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <span
        style={{
          position: "absolute",
          fontFamily: "Inter, sans-serif",
          fontWeight,
          fontSize,
          color,
          transform: `translateX(${fromX}px)`,
          opacity: fromOpacity,
          whiteSpace: "nowrap",
        }}
      >
        {fromText}
      </span>
      <span
        style={{
          fontFamily: "Inter, sans-serif",
          fontWeight,
          fontSize: fontSize * toFontScale,
          color,
          transform: `translateX(${toX}px)`,
          opacity: toOpacity,
          display: "inline-block",
          whiteSpace: "nowrap",
        }}
      >
        {toText}
      </span>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  Scene 1 — English Base (frames 0-60)                                */
/* ------------------------------------------------------------------ */
const EnglishBaseScene: React.FC = () => {
  const frame = useCurrentFrame();

  const fadeIn = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cardY = interpolate(frame, [0, 30], [40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: fadeIn,
      }}
    >
      <div style={{ transform: `translateY(${cardY}px)` }}>
        <NavBarCard lang={LANGUAGES.EN} />
      </div>

      {/* Language indicator */}
      <div
        style={{
          position: "absolute",
          top: 40,
          right: 60,
          display: "flex",
          alignItems: "center",
          gap: 14,
          opacity: fadeIn,
        }}
      >
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: "50%",
            border: "2px solid #8b5cf6",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(139, 92, 246, 0.1)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              width: 24,
              height: 44,
              borderRadius: "50%",
              border: "1.5px solid rgba(139, 92, 246, 0.5)",
            }}
          />
          <div
            style={{
              position: "absolute",
              width: 44,
              height: 0,
              borderTop: "1.5px solid rgba(139, 92, 246, 0.5)",
            }}
          />
        </div>
        <span
          style={{
            color: "#8b5cf6",
            fontFamily: "Inter, sans-serif",
            fontWeight: 700,
            fontSize: 18,
          }}
        >
          EN
        </span>
        <span style={{ fontSize: 32 }}>{LANGUAGES.EN.flag}</span>
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  Scene 2 — Transition to Spanish (frames 60-150)                     */
/* ------------------------------------------------------------------ */
const SpanishTransitionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const totalFrames = 90;

  // Progress of the whole transition 0..1
  const transProgress = interpolate(frame, [0, totalFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Stagger text transitions
  const headerProgress = interpolate(frame, [10, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const item0Progress = interpolate(frame, [18, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const item1Progress = interpolate(frame, [26, 58], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const item2Progress = interpolate(frame, [34, 66], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const globeProgress = interpolate(frame, [0, 40], [0, 1], {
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
      {/* Globe indicator */}
      <GlobeIndicator
        fromCode="EN"
        toCode="ES"
        flag={LANGUAGES.ES.flag}
        progress={globeProgress}
      />

      {/* Animated card with sliding text */}
      <div style={{ width: 900, perspective: 1200 }}>
        <div
          style={{
            background: "rgba(255, 255, 255, 0.12)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            borderRadius: 20,
            border: "1px solid rgba(255, 255, 255, 0.2)",
            boxShadow:
              "0 12px 48px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.05)",
            overflow: "hidden",
          }}
        >
          {/* Browser top bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "14px 20px",
              borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
              background: "rgba(255, 255, 255, 0.04)",
            }}
          >
            <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#ef4444" }} />
            <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#f59e0b" }} />
            <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#22c55e" }} />
            <div
              style={{
                marginLeft: 16,
                flex: 1,
                height: 26,
                borderRadius: 6,
                background: "rgba(255, 255, 255, 0.06)",
                display: "flex",
                alignItems: "center",
                paddingLeft: 12,
              }}
            >
              <span
                style={{
                  color: "rgba(100, 100, 130, 0.7)",
                  fontSize: 12,
                  fontFamily: "Inter, sans-serif",
                }}
              >
                discovermake.com
              </span>
            </div>
          </div>

          {/* Header with sliding text */}
          <div style={{ padding: "24px 36px 0 36px" }}>
            <SlidingText
              fromText={LANGUAGES.EN.header}
              toText={LANGUAGES.ES.header}
              progress={headerProgress}
              fontSize={28}
              fontWeight={800}
              color="#1e1b4b"
            />
          </div>

          {/* Nav items with sliding text */}
          <div
            style={{
              display: "flex",
              gap: 10,
              padding: "20px 36px 24px 36px",
            }}
          >
            {[0, 1, 2].map((i) => {
              const prog = [item0Progress, item1Progress, item2Progress][i];
              return (
                <div
                  key={i}
                  style={{
                    padding: "10px 24px",
                    borderRadius: 10,
                    background:
                      i === 0
                        ? "linear-gradient(135deg, #6366f1, #8b5cf6)"
                        : "rgba(99, 102, 241, 0.08)",
                    overflow: "hidden",
                  }}
                >
                  <SlidingText
                    fromText={LANGUAGES.EN.items[i]}
                    toText={LANGUAGES.ES.items[i]}
                    progress={prog}
                    fontSize={16}
                    fontWeight={600}
                    color={i === 0 ? "#ffffff" : "#4338ca"}
                  />
                </div>
              );
            })}
          </div>

          {/* Fake content lines */}
          <div
            style={{
              padding: "0 36px 28px 36px",
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            <div style={{ height: 10, width: "65%", borderRadius: 5, background: "rgba(99, 102, 241, 0.1)" }} />
            <div style={{ height: 10, width: "45%", borderRadius: 5, background: "rgba(99, 102, 241, 0.07)" }} />
            <div style={{ height: 10, width: "55%", borderRadius: 5, background: "rgba(99, 102, 241, 0.05)" }} />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  Scene 3 — Transition to Arabic (frames 150-240)                     */
/* ------------------------------------------------------------------ */
const ArabicTransitionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const globeProgress = interpolate(frame, [0, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Card flip: Spanish card flips away, Arabic card flips in
  // Flip happens from frame 15 to 35 (~20 frames)
  const flipProgress = interpolate(frame, [15, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const spanishRotateY = interpolate(flipProgress, [0, 0.5], [0, 90], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const arabicRotateY = interpolate(flipProgress, [0.5, 1], [-90, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const showSpanish = flipProgress <= 0.5;
  const showArabic = flipProgress > 0.5;

  // After flip, hold the Arabic card
  const holdOpacity = interpolate(frame, [35, 90], [1, 1], {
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
      {/* Globe indicator */}
      <GlobeIndicator
        fromCode="ES"
        toCode="AR"
        flag={LANGUAGES.AR.flag}
        progress={globeProgress}
      />

      {/* Flipping cards */}
      <div style={{ position: "relative", width: 900 }}>
        {/* Spanish card (flipping out) */}
        {showSpanish && (
          <div style={{ position: "absolute", width: "100%" }}>
            <NavBarCard
              lang={LANGUAGES.ES}
              flipRotateY={spanishRotateY}
            />
          </div>
        )}

        {/* Arabic card (flipping in) */}
        {showArabic && (
          <div style={{ position: "absolute", width: "100%" }}>
            <NavBarCard
              lang={LANGUAGES.AR}
              flipRotateY={arabicRotateY}
            />
          </div>
        )}

        {/* Fallback: if at start show Spanish, at end show Arabic */}
        {frame <= 15 && (
          <NavBarCard lang={LANGUAGES.ES} />
        )}
        {frame > 35 && (
          <NavBarCard lang={LANGUAGES.AR} />
        )}
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  Scene 4 — Transition to Chinese (frames 240-330)                    */
/* ------------------------------------------------------------------ */
const ChineseTransitionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const globeProgress = interpolate(frame, [0, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Iris / circular reveal: circle expands from center
  // The reveal starts at frame 15, circle fully expanded by frame 50
  const revealProgress = interpolate(frame, [15, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Circle radius goes from 0 to ~800px (enough to cover the card)
  const circleRadius = interpolate(revealProgress, [0, 1], [0, 800]);

  const clipPath =
    revealProgress >= 1
      ? "none"
      : `circle(${circleRadius}px at 50% 50%)`;

  // Show Arabic underneath until reveal starts
  const arabicOpacity = interpolate(frame, [15, 25], [1, 0], {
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
      {/* Globe indicator */}
      <GlobeIndicator
        fromCode="AR"
        toCode="ZH"
        flag={LANGUAGES.ZH.flag}
        progress={globeProgress}
      />

      <div style={{ position: "relative", width: 900 }}>
        {/* Arabic card underneath (fading out) */}
        {frame < 50 && (
          <div
            style={{
              position: "absolute",
              width: "100%",
              opacity: arabicOpacity,
            }}
          >
            <NavBarCard lang={LANGUAGES.AR} />
          </div>
        )}

        {/* Chinese card with iris reveal */}
        <NavBarCard
          lang={LANGUAGES.ZH}
          clipPath={revealProgress < 1 ? clipPath : undefined}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  Scene 5 — Back to English + Finale (frames 330-420)                 */
/* ------------------------------------------------------------------ */
const BackToEnglishScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Flying flags
  const flags = [
    { emoji: "\u{1F1FA}\u{1F1F8}", startX: -100, endX: 2020, y: 200, delay: 0, speed: 1.2 },
    { emoji: "\u{1F1EA}\u{1F1F8}", startX: 2020, endX: -100, y: 400, delay: 8, speed: 1.0 },
    { emoji: "\u{1F1F8}\u{1F1E6}", startX: -100, endX: 2020, y: 600, delay: 5, speed: 1.4 },
    { emoji: "\u{1F1E8}\u{1F1F3}", startX: 2020, endX: -100, y: 350, delay: 12, speed: 1.1 },
    { emoji: "\u{1F1FA}\u{1F1F8}", startX: -100, endX: 2020, y: 750, delay: 18, speed: 0.9 },
    { emoji: "\u{1F1EA}\u{1F1F8}", startX: 2020, endX: -100, y: 150, delay: 15, speed: 1.3 },
  ];

  // Card fade transition
  const zhOpacity = interpolate(frame, [20, 40], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const enOpacity = interpolate(frame, [35, 55], [0, 1], {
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
      {/* Flying flags */}
      {flags.map((f, i) => {
        const flagFrame = frame - f.delay;
        const x = interpolate(
          flagFrame * f.speed,
          [0, 60],
          [f.startX, f.endX],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );
        const wobble = Math.sin(flagFrame * 0.15) * 20;

        return (
          <span
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: f.y + wobble,
              fontSize: 56,
              zIndex: 10,
              opacity: interpolate(
                flagFrame,
                [0, 5, 45, 55],
                [0, 1, 1, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              ),
              filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.2))",
            }}
          >
            {f.emoji}
          </span>
        );
      })}

      {/* Cards transitioning */}
      <div style={{ position: "relative", width: 900, zIndex: 5 }}>
        {frame < 50 && (
          <div style={{ position: "absolute", width: "100%", opacity: zhOpacity }}>
            <NavBarCard lang={LANGUAGES.ZH} />
          </div>
        )}
        <div style={{ opacity: enOpacity }}>
          <NavBarCard lang={LANGUAGES.EN} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  Scene 6 — Global Message (frames 420-600)                           */
/* ------------------------------------------------------------------ */
const GlobalMessageScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Sequential appearance of each language text around the logo
  const enProgress = spring({
    frame: frame - 15,
    fps,
    config: { damping: 14, stiffness: 80 },
  });
  const esProgress = spring({
    frame: frame - 35,
    fps,
    config: { damping: 14, stiffness: 80 },
  });
  const arProgress = spring({
    frame: frame - 55,
    fps,
    config: { damping: 14, stiffness: 80 },
  });
  const zhProgress = spring({
    frame: frame - 75,
    fps,
    config: { damping: 14, stiffness: 80 },
  });

  // Tagline
  const taglineProgress = spring({
    frame: frame - 100,
    fps,
    config: { damping: 14, stiffness: 70 },
  });

  // Globe ring rotation
  const globeAngle = frame * 0.3;

  // Diamond positions: top, right, bottom, left
  const diamondItems = [
    {
      text: "DiscoverMake",
      sub: "Marketplace",
      progress: enProgress,
      flag: "\u{1F1FA}\u{1F1F8}",
      x: 0,
      y: -200,
    },
    {
      text: "DiscoverMake",
      sub: "Mercado",
      progress: esProgress,
      flag: "\u{1F1EA}\u{1F1F8}",
      x: 340,
      y: 0,
    },
    {
      text: "DiscoverMake",
      sub: "\u0633\u0648\u0642",
      progress: arProgress,
      flag: "\u{1F1F8}\u{1F1E6}",
      x: 0,
      y: 200,
    },
    {
      text: "DiscoverMake",
      sub: "\u5E02\u573A",
      progress: zhProgress,
      flag: "\u{1F1E8}\u{1F1F3}",
      x: -340,
      y: 0,
    },
  ];

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: fadeIn,
      }}
    >
      {/* Decorative globe rings */}
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          border: "1.5px solid rgba(139, 92, 246, 0.15)",
          transform: `rotate(${globeAngle}deg)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: "50%",
          border: "1px solid rgba(139, 92, 246, 0.1)",
          transform: `rotate(${-globeAngle * 0.7}deg)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 700,
          height: 700,
          borderRadius: "50%",
          border: "1px solid rgba(139, 92, 246, 0.08)",
          transform: `rotate(${globeAngle * 0.5}deg)`,
        }}
      />

      {/* Center logo */}
      <div style={{ position: "absolute", zIndex: 10 }}>
        <Logo size={90} delay={5} withGlow />
      </div>

      {/* Diamond pattern — four languages */}
      {diamondItems.map((item, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            transform: `translate(${item.x}px, ${item.y}px) scale(${interpolate(item.progress, [0, 1], [0.7, 1])})`,
            opacity: item.progress,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 6,
          }}
        >
          <span style={{ fontSize: 36 }}>{item.flag}</span>
          <span
            style={{
              color: "#1e1b4b",
              fontFamily: "Inter, sans-serif",
              fontWeight: 700,
              fontSize: 22,
              textAlign: "center",
            }}
          >
            {item.text}
          </span>
          <span
            style={{
              color: "#6366f1",
              fontFamily: "Inter, sans-serif",
              fontWeight: 800,
              fontSize: 28,
              textAlign: "center",
            }}
          >
            {item.sub}
          </span>
        </div>
      ))}

      {/* Tagline */}
      <div
        style={{
          position: "absolute",
          bottom: 120,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
          opacity: taglineProgress,
          transform: `translateY(${interpolate(taglineProgress, [0, 1], [30, 0])}px)`,
        }}
      >
        <span
          style={{
            color: "#1e1b4b",
            fontFamily: "Inter, sans-serif",
            fontWeight: 600,
            fontSize: 32,
            letterSpacing: "0.02em",
          }}
        >
          One platform, endless languages
        </span>
        {/* Subtle underline accent */}
        <div
          style={{
            width: interpolate(taglineProgress, [0, 1], [0, 280]),
            height: 3,
            borderRadius: 2,
            background: "linear-gradient(90deg, #6366f1, #8b5cf6, #a78bfa)",
          }}
        />
      </div>

      {/* Globe icon near tagline */}
      <div
        style={{
          position: "absolute",
          bottom: 175,
          right: 320,
          opacity: taglineProgress,
          transform: `scale(${interpolate(taglineProgress, [0, 1], [0.5, 1])})`,
        }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            border: "2px solid #8b5cf6",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(139, 92, 246, 0.1)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              width: 18,
              height: 32,
              borderRadius: "50%",
              border: "1px solid rgba(139, 92, 246, 0.5)",
            }}
          />
          <div
            style={{
              position: "absolute",
              width: 32,
              height: 0,
              borderTop: "1px solid rgba(139, 92, 246, 0.5)",
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ================================================================== */
/*  Main Composition — MultilingualSwap                                 */
/* ================================================================== */
export const MultilingualSwap: React.FC = () => {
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

  /* Scene definitions: [start, duration] */
  const scenes = {
    english:   { start: 0,   duration: 60 },
    spanish:   { start: 60,  duration: 90 },
    arabic:    { start: 150, duration: 90 },
    chinese:   { start: 240, duration: 90 },
    backToEn:  { start: 330, duration: 90 },
    global:    { start: 420, duration: 180 },
  };

  return (
    <AbsoluteFill>
      {/* Base background — neutral/light */}
      <Background variant="neutral" animated />

      {/* World map dot grid */}
      <WorldDotGrid opacity={0.045} />

      {/* Subtle purple radial glow */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(139, 92, 246, 0.04) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* ---- Scene 1: English Base ---- */}
      <Sequence from={scenes.english.start} durationInFrames={scenes.english.duration}>
        <AbsoluteFill style={{ opacity: sceneFade(scenes.english.start, scenes.english.duration) }}>
          <EnglishBaseScene />
        </AbsoluteFill>
      </Sequence>

      {/* ---- Scene 2: Spanish Transition ---- */}
      <Sequence from={scenes.spanish.start} durationInFrames={scenes.spanish.duration}>
        <AbsoluteFill style={{ opacity: sceneFade(scenes.spanish.start, scenes.spanish.duration) }}>
          <SpanishTransitionScene />
        </AbsoluteFill>
      </Sequence>

      {/* ---- Scene 3: Arabic Transition ---- */}
      <Sequence from={scenes.arabic.start} durationInFrames={scenes.arabic.duration}>
        <AbsoluteFill style={{ opacity: sceneFade(scenes.arabic.start, scenes.arabic.duration) }}>
          <ArabicTransitionScene />
        </AbsoluteFill>
      </Sequence>

      {/* ---- Scene 4: Chinese Transition ---- */}
      <Sequence from={scenes.chinese.start} durationInFrames={scenes.chinese.duration}>
        <AbsoluteFill style={{ opacity: sceneFade(scenes.chinese.start, scenes.chinese.duration) }}>
          <ChineseTransitionScene />
        </AbsoluteFill>
      </Sequence>

      {/* ---- Scene 5: Back to English + Flags ---- */}
      <Sequence from={scenes.backToEn.start} durationInFrames={scenes.backToEn.duration}>
        <AbsoluteFill style={{ opacity: sceneFade(scenes.backToEn.start, scenes.backToEn.duration) }}>
          <BackToEnglishScene />
        </AbsoluteFill>
      </Sequence>

      {/* ---- Scene 6: Global Message ---- */}
      <Sequence from={scenes.global.start} durationInFrames={scenes.global.duration}>
        <AbsoluteFill style={{ opacity: sceneFade(scenes.global.start, scenes.global.duration) }}>
          <GlobalMessageScene />
        </AbsoluteFill>
      </Sequence>

      {/* ---- Transition flashes between scenes ---- */}
      <TransitionFlash startFrame={scenes.spanish.start} duration={10} color="rgba(139, 92, 246, 0.2)" />
      <TransitionFlash startFrame={scenes.arabic.start} duration={10} color="rgba(139, 92, 246, 0.25)" />
      <TransitionFlash startFrame={scenes.chinese.start} duration={10} color="rgba(139, 92, 246, 0.2)" />
      <TransitionFlash startFrame={scenes.backToEn.start} duration={12} color="rgba(139, 92, 246, 0.3)" />
      <TransitionFlash startFrame={scenes.global.start} duration={14} color="rgba(139, 92, 246, 0.15)" />
    </AbsoluteFill>
  );
};

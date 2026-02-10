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
import "../style.css";

/* ------------------------------------------------------------------ */
/*  Helper: Animated diagonal lines for the opening background        */
/* ------------------------------------------------------------------ */
const DiagonalLines: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = (frame * 0.4) % 120;

  const lines = Array.from({ length: 14 }, (_, i) => {
    const baseOffset = i * 120 - 200;
    return (
      <div
        key={i}
        style={{
          position: "absolute",
          width: 1,
          height: "260%",
          background:
            "linear-gradient(180deg, transparent, rgba(139,92,246,0.08), transparent)",
          top: "-80%",
          left: baseOffset + drift,
          transform: "rotate(-35deg)",
        }}
      />
    );
  });

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      {lines}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  Scene 1 : Opening Hook  (frames 0-90)                            */
/* ------------------------------------------------------------------ */
const OpeningHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Slight zoom 1.0 -> 1.05 over the first 60 frames
  const zoom = interpolate(frame, [0, 60], [1.0, 1.05], {
    extrapolateRight: "clamp",
  });

  // Fade in the text
  const textOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Underline sweep width 0% -> 100% starting at frame 20
  const underlineWidth = interpolate(frame, [20, 60], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fade out toward the transition boundary
  const fadeOut = interpolate(frame, [75, 90], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        opacity: fadeOut,
        transform: `scale(${zoom})`,
      }}
    >
      <DiagonalLines />

      <div style={{ position: "relative", textAlign: "center", opacity: textOpacity }}>
        <span
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 64,
            fontWeight: 800,
            color: "white",
            lineHeight: 1.2,
            display: "inline-block",
          }}
        >
          Enterprise development
          <br />
          too slow?
        </span>

        {/* Animated underline */}
        <div
          style={{
            position: "absolute",
            bottom: -12,
            left: "50%",
            transform: "translateX(-50%)",
            height: 5,
            borderRadius: 3,
            width: `${underlineWidth}%`,
            maxWidth: 480,
            background: "linear-gradient(90deg, #8b5cf6, #a78bfa)",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  Scene 2 : Solution Highlight  (frames 90-240)                    */
/* ------------------------------------------------------------------ */

/** Simple browser-window icon (rectangle + three dots at top) */
const BrowserIcon: React.FC<{ size: number }> = ({ size }) => (
  <div
    style={{
      width: size,
      height: size * 0.75,
      borderRadius: 16,
      border: "3px solid rgba(255,255,255,0.7)",
      position: "relative",
      overflow: "hidden",
    }}
  >
    {/* Title bar */}
    <div
      style={{
        height: size * 0.18,
        borderBottom: "2px solid rgba(255,255,255,0.35)",
        display: "flex",
        alignItems: "center",
        gap: 8,
        paddingLeft: 14,
      }}
    >
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            background:
              i === 0 ? "#f87171" : i === 1 ? "#fbbf24" : "#34d399",
          }}
        />
      ))}
    </div>
    {/* Body lines */}
    <div style={{ padding: "14px 18px", display: "flex", flexDirection: "column", gap: 8 }}>
      {[70, 55, 40].map((w, i) => (
        <div
          key={i}
          style={{
            height: 6,
            width: `${w}%`,
            borderRadius: 3,
            background: "rgba(255,255,255,0.25)",
          }}
        />
      ))}
    </div>
  </div>
);

/** Simple team / person icon (three overlapping circles) */
const TeamIcon: React.FC<{ size: number }> = ({ size }) => {
  const r = size * 0.22;
  return (
    <div
      style={{
        width: size,
        height: size * 0.75,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
      }}
    >
      {/* Center person (larger) */}
      <div
        style={{
          width: r * 2.2,
          height: r * 2.2,
          borderRadius: "50%",
          border: "3px solid rgba(255,255,255,0.7)",
          background: "rgba(139,92,246,0.35)",
          position: "absolute",
        }}
      />
      {/* Left person */}
      <div
        style={{
          width: r * 1.6,
          height: r * 1.6,
          borderRadius: "50%",
          border: "2px solid rgba(255,255,255,0.5)",
          background: "rgba(99,102,241,0.3)",
          position: "absolute",
          left: size * 0.08,
          top: size * 0.12,
        }}
      />
      {/* Right person */}
      <div
        style={{
          width: r * 1.6,
          height: r * 1.6,
          borderRadius: "50%",
          border: "2px solid rgba(255,255,255,0.5)",
          background: "rgba(167,139,250,0.3)",
          position: "absolute",
          right: size * 0.08,
          top: size * 0.12,
        }}
      />
    </div>
  );
};

const SolutionHighlight: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Fade-in envelope
  const fadeIn = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [135, 150], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Spring slides for icons
  const leftSpring = spring({
    frame: frame - 10,
    fps,
    config: { damping: 14, stiffness: 70 },
  });
  const rightSpring = spring({
    frame: frame - 10,
    fps,
    config: { damping: 14, stiffness: 70 },
  });

  const leftX = interpolate(leftSpring, [0, 1], [-200, 0]);
  const rightX = interpolate(rightSpring, [0, 1], [200, 0]);

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        opacity: fadeIn * fadeOut,
      }}
    >
      {/* Headline */}
      <div
        style={{
          textAlign: "center",
          marginBottom: 50,
        }}
      >
        <AnimatedText
          text="DiscoverMake"
          type="fade"
          delay={5}
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 54,
            fontWeight: 800,
            color: "white",
          }}
        />
        <span
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 54,
            fontWeight: 800,
            color: "white",
            opacity: fadeIn,
          }}
        >
          {" = "}
        </span>
        <AnimatedText
          text="Instant"
          type="scaleUp"
          delay={12}
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 54,
            fontWeight: 800,
            color: "#8b5cf6",
          }}
        />
        <AnimatedText
          text=" Solutions"
          type="fade"
          delay={18}
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 54,
            fontWeight: 800,
            color: "white",
          }}
        />
      </div>

      {/* Split icons */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 80,
          marginBottom: 40,
        }}
      >
        <div
          style={{
            transform: `translateX(${leftX}px)`,
            opacity: leftSpring,
          }}
        >
          <GlassPanel enterFrom="none" blur={12} opacity={0.12} style={{ padding: 30 }}>
            <BrowserIcon size={180} />
            <p
              style={{
                color: "rgba(255,255,255,0.8)",
                fontFamily: "Inter, sans-serif",
                fontSize: 16,
                textAlign: "center",
                marginTop: 14,
                fontWeight: 600,
              }}
            >
              App Templates
            </p>
          </GlassPanel>
        </div>

        <div
          style={{
            transform: `translateX(${rightX}px)`,
            opacity: rightSpring,
          }}
        >
          <GlassPanel enterFrom="none" blur={12} opacity={0.12} style={{ padding: 30 }}>
            <TeamIcon size={180} />
            <p
              style={{
                color: "rgba(255,255,255,0.8)",
                fontFamily: "Inter, sans-serif",
                fontSize: 16,
                textAlign: "center",
                marginTop: 14,
                fontWeight: 600,
              }}
            >
              Expert Teams
            </p>
          </GlassPanel>
        </div>
      </div>

      {/* Sub-text */}
      <AnimatedText
        text="On-demand templates & experts"
        type="slideUp"
        delay={30}
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: 28,
          fontWeight: 500,
          color: "rgba(255,255,255,0.7)",
        }}
      />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  Scene 3 : Key Benefit List  (frames 240-480)                     */
/* ------------------------------------------------------------------ */

interface BenefitItemProps {
  text: string;
  index: number;
}

const BenefitItem: React.FC<BenefitItemProps> = ({ text, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Each benefit occupies ~80 frames within this Sequence's local timeline
  const localStart = index * 80;

  // Slide-up entrance
  const enterProgress = spring({
    frame: frame - localStart,
    fps,
    config: { damping: 14, stiffness: 90 },
  });

  // Slide-up exit (starts 60 frames after entrance for the first two items)
  const exitStart = localStart + 60;
  const exitProgress =
    index < 2
      ? interpolate(frame, [exitStart, exitStart + 15], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0; // Last item stays

  const translateY = interpolate(enterProgress, [0, 1], [60, 0]) - exitProgress * 80;
  const opacity = enterProgress * (1 - exitProgress);

  // Checkmark pop
  const checkScale = spring({
    frame: frame - localStart - 5,
    fps,
    config: { damping: 10, stiffness: 120 },
  });

  return (
    <div
      style={{
        position: "absolute",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 18,
        transform: `translateY(${translateY}px)`,
        opacity,
      }}
    >
      {/* Checkmark */}
      <span
        style={{
          fontSize: 44,
          transform: `scale(${checkScale})`,
          display: "inline-block",
          color: "#8b5cf6",
        }}
      >
        &#x2705;
      </span>
      <span
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: 38,
          fontWeight: 700,
          color: "white",
          lineHeight: 1.3,
        }}
      >
        {text}
      </span>
    </div>
  );
};

const BenefitList: React.FC = () => {
  const frame = useCurrentFrame();

  // Overall fade-in / fade-out
  const fadeIn = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [225, 240], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const benefits = [
    "Pre-built app templates save time",
    "Vetted experts on call",
    "Launch projects 2\u00D7 faster",
  ];

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        opacity: fadeIn * fadeOut,
      }}
    >
      <GlassPanel
        enterFrom="bottom"
        delay={0}
        blur={14}
        opacity={0.1}
        style={{
          width: 820,
          height: 200,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          padding: "0 40px",
        }}
      >
        {benefits.map((b, i) => (
          <BenefitItem key={i} text={b} index={i} />
        ))}
      </GlassPanel>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  Scene 4 : Final CTA  (frames 480-900)                            */
/* ------------------------------------------------------------------ */
const FinalCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo fade-in
  const logoProgress = spring({
    frame: frame - 5,
    fps,
    config: { damping: 14, stiffness: 70 },
  });

  // Tagline fade-in
  const taglineProgress = spring({
    frame: frame - 25,
    fps,
    config: { damping: 14, stiffness: 80 },
  });

  // "Learn More" fade-in
  const ctaProgress = spring({
    frame: frame - 45,
    fps,
    config: { damping: 14, stiffness: 80 },
  });

  // Arrow slides right repeatedly (loop every 50 frames)
  const arrowCycle = (frame - 50) % 50;
  const arrowX = interpolate(arrowCycle, [0, 40, 50], [0, 14, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtle pulsing glow on the CTA
  const glowIntensity = interpolate(
    Math.sin(frame * 0.06),
    [-1, 1],
    [0.3, 0.7]
  );

  // Very soft background scale drift to avoid static feel
  const bgScale = interpolate(
    Math.sin(frame * 0.008),
    [-1, 1],
    [1.0, 1.02]
  );

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        transform: `scale(${bgScale})`,
      }}
    >
      {/* Logo */}
      <div
        style={{
          opacity: logoProgress,
          transform: `scale(${interpolate(logoProgress, [0, 1], [0.85, 1])})`,
          marginBottom: 40,
        }}
      >
        <Logo size={100} delay={5} withGlow />
      </div>

      {/* Tagline */}
      <div
        style={{
          opacity: taglineProgress,
          transform: `translateY(${interpolate(taglineProgress, [0, 1], [20, 0])}px)`,
          textAlign: "center",
          marginBottom: 50,
        }}
      >
        <span
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 40,
            fontWeight: 700,
            color: "white",
            lineHeight: 1.3,
          }}
        >
          DiscoverMake &ndash; Accelerate
          <br />
          Your Development
        </span>
      </div>

      {/* CTA Button */}
      <div
        style={{
          opacity: ctaProgress,
          transform: `translateY(${interpolate(ctaProgress, [0, 1], [20, 0])}px)`,
        }}
      >
        <GlassPanel
          enterFrom="none"
          blur={16}
          opacity={0.15}
          style={{
            padding: "22px 56px",
            display: "flex",
            alignItems: "center",
            gap: 12,
            boxShadow: `0 0 ${
              30 + glowIntensity * 30
            }px rgba(139, 92, 246, ${glowIntensity})`,
          }}
        >
          <span
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 34,
              fontWeight: 700,
              color: "white",
            }}
          >
            Learn More
          </span>
          <span
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 34,
              fontWeight: 700,
              color: "#a78bfa",
              display: "inline-block",
              transform: `translateX(${arrowX}px)`,
            }}
          >
            &rarr;
          </span>
        </GlassPanel>
      </div>
    </AbsoluteFill>
  );
};

/* ================================================================== */
/*  Main Composition                                                  */
/* ================================================================== */
export const LinkedInPromo: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0f0a1e",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* Persistent dark gradient background */}
      <Background variant="gradient" animated />

      {/* ---- Scene 1 : Opening Hook (0 - 90) ---- */}
      <Sequence from={0} durationInFrames={90} name="Opening Hook">
        <OpeningHook />
      </Sequence>

      {/* ---- Scene 2 : Solution Highlight (90 - 240) ---- */}
      <Sequence from={90} durationInFrames={150} name="Solution Highlight">
        <SolutionHighlight />
      </Sequence>

      {/* ---- Scene 3 : Key Benefit List (240 - 480) ---- */}
      <Sequence from={240} durationInFrames={240} name="Benefit List">
        <BenefitList />
      </Sequence>

      {/* ---- Scene 4 : Final CTA (480 - 900) ---- */}
      <Sequence from={480} durationInFrames={420} name="Final CTA">
        <FinalCTA />
      </Sequence>
    </AbsoluteFill>
  );
};

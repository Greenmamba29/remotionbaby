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
import { Background } from "../components/Background";

/* ─────────────────────────────────────────────
   Video 4 – Lead Magnet Offer Highlight
   Duration : 450 frames @ 30 fps (15 s)
   Canvas   : 1080 × 1080 (square)
   ──────────────────────────────────────────── */

// ── Section 1 : Problem / Pain Point (frames 0‑150) ──────────────────────────

const ProblemSection: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Shake / glitch — fast decaying sinusoidal jitter on translateX
  const shakeAmount = interpolate(frame, [0, 90, 150], [8, 4, 0], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  const shakeX = Math.sin(frame * 1.8) * shakeAmount;

  // Text colour shift: red → white over the section
  const redToWhite = interpolate(frame, [0, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const textR = Math.round(interpolate(redToWhite, [0, 1], [239, 255]));
  const textG = Math.round(interpolate(redToWhite, [0, 1], [68, 255]));
  const textB = Math.round(interpolate(redToWhite, [0, 1], [68, 255]));
  const textColor = `rgb(${textR},${textG},${textB})`;

  // Warning icon blink then fade
  const blinkOpacity =
    frame < 90 ? (Math.sin(frame * 0.35) > 0 ? 0.9 : 0.3) : 0;
  const iconFade = interpolate(frame, [90, 130], [blinkOpacity, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const finalIconOpacity = frame < 90 ? blinkOpacity : iconFade;

  // Entry spring for headline
  const headlineIn = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 90 },
  });

  // Vibrant abstract blurred blobs behind text
  const blobHue1 = interpolate(frame, [0, 150], [0, 30]);
  const blobHue2 = interpolate(frame, [0, 150], [20, 50]);

  return (
    <AbsoluteFill>
      {/* Warm abstract background blobs */}
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: `hsl(${blobHue1}, 90%, 50%)`,
          filter: "blur(120px)",
          opacity: 0.35,
          top: -100,
          left: -100,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: `hsl(${blobHue2}, 85%, 45%)`,
          filter: "blur(100px)",
          opacity: 0.3,
          bottom: -80,
          right: -80,
        }}
      />

      {/* Centered content */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          transform: `translateX(${shakeX}px)`,
        }}
      >
        {/* Warning icon */}
        <span
          style={{
            fontSize: 100,
            opacity: finalIconOpacity,
            marginBottom: 24,
            filter: "drop-shadow(0 0 20px rgba(239,68,68,0.7))",
          }}
        >
          ❗
        </span>

        {/* Headline */}
        <GlassPanel
          blur={14}
          opacity={0.12}
          style={{
            padding: "36px 52px",
            opacity: headlineIn,
            transform: `scale(${interpolate(headlineIn, [0, 1], [0.85, 1])})`,
          }}
        >
          <AnimatedText
            text="Struggling with slow development?"
            type="scaleUp"
            delay={10}
            style={{
              fontSize: 52,
              fontWeight: 800,
              color: textColor,
              fontFamily: "Inter, sans-serif",
              textAlign: "center",
              lineHeight: 1.25,
              display: "block",
              textShadow: "0 2px 20px rgba(0,0,0,0.5)",
              maxWidth: 750,
            }}
          />
        </GlassPanel>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ── Section 2 : Solution / Offer (frames 150‑300) ────────────────────────────

const SolutionSection: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Flip-card: rotateY goes from 180 → 0 over first ~20 frames
  const flipProgress = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120 },
  });
  const rotateY = interpolate(flipProgress, [0, 1], [180, 0]);
  const cardVisible = rotateY < 90; // only show content once front-facing

  // Gift box icon drops in with bounce
  const giftDrop = spring({
    frame: frame - 15,
    fps,
    config: { damping: 8, stiffness: 140, mass: 0.8 },
  });
  const giftY = interpolate(giftDrop, [0, 1], [-200, 0]);

  // Checklist items stagger every ~15 frames starting at frame 40
  const checklistItems = [
    "✅ 5 Templates",
    "✅ 3 Case Studies",
    "✅ 1 Project Planner",
  ];

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        perspective: 1200,
      }}
    >
      {/* Positive colour blobs */}
      <div
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background:
            "linear-gradient(135deg, rgba(34,197,94,0.4), rgba(59,130,246,0.3))",
          filter: "blur(100px)",
          top: -50,
          right: -50,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background:
            "linear-gradient(225deg, rgba(139,92,246,0.35), rgba(59,130,246,0.25))",
          filter: "blur(90px)",
          bottom: -30,
          left: -30,
        }}
      />

      {/* Flip card wrapper */}
      <div
        style={{
          transform: `rotateY(${rotateY}deg)`,
          transformStyle: "preserve-3d",
          backfaceVisibility: "hidden",
          width: 820,
        }}
      >
        {cardVisible && (
          <GlassPanel
            blur={16}
            opacity={0.14}
            style={{
              padding: "44px 48px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 24,
            }}
          >
            {/* Gift icon */}
            <span
              style={{
                fontSize: 80,
                display: "block",
                transform: `translateY(${giftY}px)`,
                opacity: giftDrop,
                filter: "drop-shadow(0 4px 16px rgba(139,92,246,0.5))",
              }}
            >
              🎁
            </span>

            {/* Headline */}
            <AnimatedText
              text="Get our Free Accelerator Pack!"
              type="slideUp"
              delay={8}
              style={{
                fontSize: 46,
                fontWeight: 800,
                color: "#8b5cf6",
                fontFamily: "Inter, sans-serif",
                textAlign: "center",
                lineHeight: 1.3,
                display: "block",
                textShadow: "0 0 30px rgba(139,92,246,0.3)",
              }}
            />

            {/* Checklist */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 14,
                marginTop: 8,
                width: "100%",
                paddingLeft: 60,
              }}
            >
              {checklistItems.map((item, i) => {
                const itemDelay = 40 + i * 15;
                const itemProgress = spring({
                  frame: frame - itemDelay,
                  fps,
                  config: { damping: 14, stiffness: 100 },
                });
                return (
                  <div
                    key={i}
                    style={{
                      opacity: itemProgress,
                      transform: `translateX(${interpolate(
                        itemProgress,
                        [0, 1],
                        [40, 0]
                      )}px)`,
                      fontSize: 36,
                      fontWeight: 600,
                      color: "white",
                      fontFamily: "Inter, sans-serif",
                    }}
                  >
                    {item}
                  </div>
                );
              })}
            </div>
          </GlassPanel>
        )}
      </div>
    </AbsoluteFill>
  );
};

// ── Section 3 : Call-to-Action (frames 300‑450) ──────────────────────────────

const CTASection: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entry spring for main text
  const ctaIn = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 80 },
  });

  // Arrow sliding right
  const arrowX = interpolate(
    Math.sin(frame * 0.06),
    [-1, 1],
    [0, 18]
  );

  // Spotlight / shine bar sweeping across text
  const shineX = interpolate(frame, [10, 80], [-200, 1100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Pulsing button outline
  const pulseScale = interpolate(
    Math.sin(frame * 0.1),
    [-1, 1],
    [1, 1.06]
  );
  const pulseGlow = interpolate(
    Math.sin(frame * 0.1),
    [-1, 1],
    [0.5, 1]
  );

  // Logo entry
  const logoIn = spring({
    frame: frame - 5,
    fps,
    config: { damping: 15, stiffness: 90 },
  });

  return (
    <AbsoluteFill>
      {/* Brand purple blob */}
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background:
            "linear-gradient(135deg, rgba(139,92,246,0.45), rgba(99,102,241,0.3))",
          filter: "blur(110px)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
        }}
      />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          gap: 36,
          flexDirection: "column",
        }}
      >
        {/* Main CTA text with shine overlay */}
        <div
          style={{
            position: "relative",
            opacity: ctaIn,
            transform: `scale(${interpolate(ctaIn, [0, 1], [0.9, 1])})`,
          }}
        >
          <span
            style={{
              fontSize: 48,
              fontWeight: 800,
              color: "white",
              fontFamily: "Inter, sans-serif",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              textShadow: "0 2px 20px rgba(139,92,246,0.4)",
            }}
          >
            Unlock it on DiscoverMake{" "}
            <span
              style={{
                display: "inline-block",
                transform: `translateX(${arrowX}px)`,
                fontSize: 50,
              }}
            >
              &rarr;
            </span>
          </span>

          {/* Shine bar */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: shineX,
              width: 80,
              height: "100%",
              background:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)",
              transform: "skewX(-15deg)",
              pointerEvents: "none",
            }}
          />
        </div>

        {/* Pulsing "Get it Now" button */}
        <div
          style={{
            opacity: spring({
              frame: frame - 20,
              fps,
              config: { damping: 14, stiffness: 80 },
            }),
          }}
        >
          <GlassPanel
            blur={12}
            opacity={0.1}
            style={{
              padding: "20px 56px",
              borderRadius: 60,
              border: `2px solid rgba(139,92,246,${pulseGlow})`,
              transform: `scale(${pulseScale})`,
              boxShadow: `0 0 ${24 * pulseGlow}px rgba(139,92,246,${
                pulseGlow * 0.5
              }), inset 0 0 ${12 * pulseGlow}px rgba(139,92,246,${
                pulseGlow * 0.15
              })`,
            }}
          >
            <span
              style={{
                fontSize: 38,
                fontWeight: 700,
                color: "#a78bfa",
                fontFamily: "Inter, sans-serif",
                letterSpacing: "0.02em",
              }}
            >
              Get it Now
            </span>
          </GlassPanel>
        </div>
      </AbsoluteFill>

      {/* DiscoverMake logo — bottom-right corner */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          right: 40,
          opacity: logoIn,
          transform: `scale(${interpolate(logoIn, [0, 1], [0.7, 1])})`,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 10,
            background: "linear-gradient(135deg, #6366f1, #8b5cf6, #a78bfa)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 4px 16px rgba(139,92,246,0.5)",
          }}
        >
          <span
            style={{
              color: "white",
              fontSize: 20,
              fontWeight: 800,
              fontFamily: "Inter, sans-serif",
            }}
          >
            DM
          </span>
        </div>
        <span
          style={{
            color: "white",
            fontSize: 22,
            fontWeight: 700,
            fontFamily: "Inter, sans-serif",
            letterSpacing: "-0.02em",
            opacity: 0.9,
          }}
        >
          DiscoverMake
        </span>
      </div>
    </AbsoluteFill>
  );
};

// ── Main Composition ─────────────────────────────────────────────────────────

export const LeadMagnetOffer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ── Transition 1 : fast flip / flash between Problem → Solution (around f140‑160)
  const flipTransitionOpacity = interpolate(
    frame,
    [140, 148, 152, 160],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // ── Transition 2 : white flash before CTA (around f290‑310)
  const ctaFlashOpacity = interpolate(
    frame,
    [290, 298, 302, 310],
    [0, 0.9, 0.9, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Background variant shifts across sections
  const bgVariant: "dark" | "gradient" | "cyber" =
    frame < 150 ? "dark" : frame < 300 ? "gradient" : "cyber";

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0f0a1e",
        overflow: "hidden",
      }}
    >
      {/* Dynamic background */}
      <Background variant={bgVariant} animated />

      {/* ── Section 1 : Problem / Pain Point ─────────────── */}
      <Sequence from={0} durationInFrames={160}>
        <ProblemSection />
      </Sequence>

      {/* ── Section 2 : Solution / Offer ─────────────────── */}
      <Sequence from={150} durationInFrames={160}>
        <SolutionSection />
      </Sequence>

      {/* ── Section 3 : Call-to-Action ───────────────────── */}
      <Sequence from={300} durationInFrames={150}>
        <CTASection />
      </Sequence>

      {/* ── Transition overlays ──────────────────────────── */}

      {/* Flip-flash between Problem → Solution */}
      <AbsoluteFill
        style={{
          backgroundColor: "white",
          opacity: flipTransitionOpacity,
          pointerEvents: "none",
        }}
      />

      {/* White flash before CTA */}
      <AbsoluteFill
        style={{
          backgroundColor: "white",
          opacity: ctaFlashOpacity,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

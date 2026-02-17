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
/*  Scene 1 — Intro (frames 0-90)                                     */
/* ------------------------------------------------------------------ */
const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  /* Logo + tagline both fade in over first ~2 seconds (60 frames) */
  const fadeIn = interpolate(frame, [0, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  /* Subtle swirling tech circles behind everything */
  const swirlAngle = frame * 0.6;

  return (
    <AbsoluteFill className="flex items-center justify-center">
      {/* Swirling tech pattern */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          opacity: fadeIn * 0.12,
        }}
      >
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: 500 + i * 120,
              height: 500 + i * 120,
              borderRadius: "50%",
              border: "1px solid rgba(139, 92, 246, 0.4)",
              top: "50%",
              left: "50%",
              transform: `translate(-50%, -50%) rotate(${swirlAngle + i * 45}deg)`,
            }}
          />
        ))}
        {[0, 1, 2].map((i) => (
          <div
            key={`dot-${i}`}
            style={{
              position: "absolute",
              width: 4,
              height: 4,
              borderRadius: "50%",
              background: "#8b5cf6",
              top: `${40 + i * 10}%`,
              left: `${30 + i * 15}%`,
              transform: `translate(${Math.cos((frame * 0.03) + i) * 40}px, ${Math.sin((frame * 0.03) + i) * 40}px)`,
              opacity: 0.6,
            }}
          />
        ))}
      </div>

      {/* Logo + Tagline */}
      <div
        className="flex flex-col items-center gap-8"
        style={{ opacity: fadeIn }}
      >
        <Logo size={100} delay={0} withGlow />
        <AnimatedText
          text="On-Demand Software Marketplace"
          type="fade"
          delay={15}
          className="text-3xl font-medium tracking-wide"
          style={{
            color: "rgba(255,255,255,0.85)",
            fontFamily: "Inter, sans-serif",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  Scene 2 — Problem Statement (frames 90-210)                       */
/* ------------------------------------------------------------------ */
const ProblemScene: React.FC = () => {
  const frame = useCurrentFrame();

  /* Fade-in for the whole scene */
  const sceneOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      className="flex items-center justify-center"
      style={{ opacity: sceneOpacity }}
    >
      <GlassPanel
        enterFrom="bottom"
        delay={5}
        blur={14}
        opacity={0.12}
        className="px-20 py-16 max-w-[1100px]"
        style={{
          boxShadow:
            "0 20px 60px rgba(0, 0, 0, 0.5), 0 0 40px rgba(139, 92, 246, 0.1)",
        }}
      >
        <AnimatedText
          text="Building software from scratch is slow and costly..."
          type="slideUp"
          delay={10}
          className="text-5xl font-bold leading-tight text-center"
          style={{
            color: "#ffffff",
            fontFamily: "Inter, sans-serif",
            lineHeight: 1.3,
          }}
        />
      </GlassPanel>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  Scene 3 — Solution Intro (frames 210-330)                         */
/* ------------------------------------------------------------------ */
const SolutionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  /* Cross-fade in */
  const fadeIn = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  /* Scale-up spring for "Instant Solutions" */
  const scaleSpring = spring({
    frame: frame - 10,
    fps,
    config: { damping: 12, stiffness: 90 },
  });
  const instantScale = interpolate(scaleSpring, [0, 1], [0.8, 1]);

  /* Background brightness shift */
  const bgBrightness = interpolate(frame, [0, 40], [1, 1.3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ opacity: fadeIn }}>
      {/* Brighter overlay */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(139,92,246,0.15) 0%, transparent 70%)",
          opacity: interpolate(bgBrightness, [1, 1.3], [0, 1]),
        }}
      />

      <div className="flex flex-col items-center justify-center h-full gap-6">
        {/* Main headline */}
        <div className="flex items-center gap-5">
          <AnimatedText
            text="DiscoverMake"
            type="fade"
            delay={5}
            className="text-6xl font-extrabold"
            style={{
              color: "#ffffff",
              fontFamily: "Inter, sans-serif",
            }}
          />
          <span
            className="text-6xl font-extrabold"
            style={{
              color: "#8b5cf6",
              fontFamily: "Inter, sans-serif",
              opacity: fadeIn,
            }}
          >
            =
          </span>
          <span
            className="text-6xl font-extrabold"
            style={{
              color: "#8b5cf6",
              fontFamily: "Inter, sans-serif",
              transform: `scale(${instantScale})`,
              display: "inline-block",
              opacity: scaleSpring,
            }}
          >
            Instant Solutions
          </span>
        </div>

        {/* Subtitle */}
        <AnimatedText
          text="Templates & Experts on-demand"
          type="slideUp"
          delay={25}
          className="text-3xl font-medium"
          style={{
            color: "rgba(255,255,255,0.75)",
            fontFamily: "Inter, sans-serif",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  Scene 4 — Feature: Templates (frames 330-570)                     */
/* ------------------------------------------------------------------ */
const TemplatesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  /* Fade the whole scene in */
  const fadeIn = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  /* Which thumbnail to enlarge (cycle through) */
  const enlargeIdx = Math.floor(frame / 40) % 6;

  const thumbnailColors = [
    "linear-gradient(135deg, #6366f1, #8b5cf6)",
    "linear-gradient(135deg, #7c3aed, #a78bfa)",
    "linear-gradient(135deg, #4f46e5, #818cf8)",
    "linear-gradient(135deg, #8b5cf6, #c4b5fd)",
    "linear-gradient(135deg, #6d28d9, #7c3aed)",
    "linear-gradient(135deg, #5b21b6, #a78bfa)",
  ];

  return (
    <AbsoluteFill style={{ opacity: fadeIn }}>
      <div className="flex items-center justify-center h-full gap-16 px-24">
        {/* Left: template grid, slides in from left */}
        <GlassPanel
          enterFrom="left"
          delay={5}
          blur={16}
          opacity={0.1}
          className="p-10 flex-shrink-0"
          style={{
            boxShadow:
              "0 20px 60px rgba(0, 0, 0, 0.4), 0 0 60px rgba(139, 92, 246, 0.08)",
          }}
        >
          {/* Title bar inside panel */}
          <div className="flex items-center gap-3 mb-6">
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: "#ef4444",
              }}
            />
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: "#f59e0b",
              }}
            />
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: "#22c55e",
              }}
            />
            <span
              className="ml-4 text-sm font-medium"
              style={{ color: "rgba(255,255,255,0.5)" }}
            >
              Template Marketplace
            </span>
          </div>

          {/* 2x3 grid of thumbnail rectangles */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 14,
            }}
          >
            {thumbnailColors.map((bg, i) => {
              const isEnlarged = i === enlargeIdx;
              const enlargeSpring = spring({
                frame: isEnlarged ? frame % 40 : 40,
                fps,
                config: { damping: 14, stiffness: 120 },
              });
              const tScale = isEnlarged
                ? interpolate(enlargeSpring, [0, 1], [1, 1.12])
                : 1;

              return (
                <div
                  key={i}
                  style={{
                    width: 160,
                    height: 110,
                    borderRadius: 14,
                    background: bg,
                    transform: `scale(${tScale})`,
                    transition: "transform 0.15s ease",
                    boxShadow: isEnlarged
                      ? "0 0 20px rgba(139, 92, 246, 0.5)"
                      : "0 4px 12px rgba(0,0,0,0.3)",
                    display: "flex",
                    alignItems: "flex-end",
                    padding: 10,
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  {/* Fake content lines */}
                  <div className="flex flex-col gap-1 w-full">
                    <div
                      style={{
                        height: 6,
                        width: "70%",
                        background: "rgba(255,255,255,0.4)",
                        borderRadius: 3,
                      }}
                    />
                    <div
                      style={{
                        height: 6,
                        width: "45%",
                        background: "rgba(255,255,255,0.25)",
                        borderRadius: 3,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </GlassPanel>

        {/* Right: caption */}
        <div className="flex flex-col gap-4">
          <AnimatedText
            text="100+ Instant Templates"
            type="slideUp"
            delay={30}
            className="text-5xl font-bold"
            style={{
              color: "#ffffff",
              fontFamily: "Inter, sans-serif",
            }}
          />
          <AnimatedText
            text="Launch-ready solutions for any project"
            type="fade"
            delay={50}
            className="text-2xl font-normal"
            style={{
              color: "rgba(255,255,255,0.65)",
              fontFamily: "Inter, sans-serif",
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  Scene 5 — Feature: Expert Network (frames 570-810)                */
/* ------------------------------------------------------------------ */
const ExpertCard: React.FC<{
  name: string;
  specialty: string;
  delay: number;
  x: number;
  y: number;
}> = ({ name, specialty, delay, x, y }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entryProgress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, stiffness: 70 },
  });

  /* Gentle floating drift */
  const drift = Math.sin((frame - delay) * 0.04) * 4;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        opacity: entryProgress,
        transform: `translateY(${interpolate(entryProgress, [0, 1], [60, 0]) + drift}px) scale(${interpolate(entryProgress, [0, 1], [0.85, 1])})`,
      }}
    >
      <div
        className="rounded-2xl border border-white/20 flex flex-col items-center gap-4 px-8 py-7"
        style={{
          background: "rgba(255, 255, 255, 0.08)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          boxShadow: "0 12px 40px rgba(0, 0, 0, 0.3)",
          width: 220,
        }}
      >
        {/* Avatar circle */}
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #6366f1, #a78bfa)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 4px 16px rgba(139, 92, 246, 0.3)",
          }}
        >
          {/* Simple user icon using shapes */}
          <div
            style={{
              width: 22,
              height: 22,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.85)",
              position: "relative",
              top: -2,
            }}
          />
        </div>
        {/* Body shape for user icon */}
        <div
          style={{
            width: 36,
            height: 18,
            borderTopLeftRadius: 18,
            borderTopRightRadius: 18,
            background: "rgba(255,255,255,0.85)",
            marginTop: -22,
          }}
        />

        <span
          className="text-base font-semibold text-center"
          style={{ color: "#ffffff", fontFamily: "Inter, sans-serif" }}
        >
          {name}
        </span>
        <span
          className="text-xs font-medium px-3 py-1 rounded-full"
          style={{
            background: "rgba(139, 92, 246, 0.3)",
            color: "#c4b5fd",
            fontFamily: "Inter, sans-serif",
          }}
        >
          Certified Expert
        </span>
        <span
          className="text-xs"
          style={{
            color: "rgba(255,255,255,0.5)",
            fontFamily: "Inter, sans-serif",
          }}
        >
          {specialty}
        </span>
      </div>
    </div>
  );
};

const ExpertScene: React.FC = () => {
  const frame = useCurrentFrame();

  const fadeIn = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const experts = [
    { name: "Alex Chen", specialty: "Full-Stack Dev", x: 180, y: 200, delay: 5 },
    { name: "Sarah Kim", specialty: "UI/UX Design", x: 460, y: 320, delay: 18 },
    { name: "Dev Patel", specialty: "Cloud & DevOps", x: 740, y: 180, delay: 30 },
    { name: "Maria Lopez", specialty: "Mobile Apps", x: 1020, y: 300, delay: 42 },
    { name: "James Wright", specialty: "Data Science", x: 1300, y: 220, delay: 55 },
  ];

  return (
    <AbsoluteFill style={{ opacity: fadeIn }}>
      {/* Cards */}
      {experts.map((e) => (
        <ExpertCard
          key={e.name}
          name={e.name}
          specialty={e.specialty}
          delay={e.delay}
          x={e.x}
          y={e.y}
        />
      ))}

      {/* Text at bottom center */}
      <div
        className="absolute bottom-28 left-0 right-0 flex justify-center"
      >
        <AnimatedText
          text="Hire Freelance Experts"
          type="slideUp"
          delay={25}
          className="text-5xl font-bold"
          style={{
            color: "#ffffff",
            fontFamily: "Inter, sans-serif",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  Scene 6 — Call to Action (frames 810-1050)                        */
/* ------------------------------------------------------------------ */
const CTAScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  /* Glowing ring that expands and dissipates */
  const ringProgress = spring({
    frame: frame - 15,
    fps,
    config: { damping: 20, stiffness: 40 },
  });
  const ringScale = interpolate(ringProgress, [0, 1], [0.6, 2.5]);
  const ringOpacity = interpolate(ringProgress, [0, 0.3, 1], [0, 0.9, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  /* Second ring, delayed */
  const ring2Progress = spring({
    frame: frame - 50,
    fps,
    config: { damping: 20, stiffness: 40 },
  });
  const ring2Scale = interpolate(ring2Progress, [0, 1], [0.6, 2.8]);
  const ring2Opacity = interpolate(ring2Progress, [0, 0.3, 1], [0, 0.7, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      className="flex items-center justify-center"
      style={{ opacity: fadeIn }}
    >
      {/* Glowing rings */}
      <div
        style={{
          position: "absolute",
          width: 200,
          height: 200,
          borderRadius: "50%",
          border: "3px solid #8b5cf6",
          transform: `scale(${ringScale})`,
          opacity: ringOpacity,
          boxShadow: "0 0 40px rgba(139, 92, 246, 0.6), inset 0 0 40px rgba(139, 92, 246, 0.2)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 200,
          height: 200,
          borderRadius: "50%",
          border: "2px solid #a78bfa",
          transform: `scale(${ring2Scale})`,
          opacity: ring2Opacity,
          boxShadow: "0 0 30px rgba(167, 139, 250, 0.4)",
        }}
      />

      {/* Radial glow behind logo */}
      <div
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(139,92,246,0.2) 0%, transparent 70%)",
          opacity: fadeIn,
        }}
      />

      <div className="flex flex-col items-center gap-10 relative z-10">
        <Logo size={110} delay={0} withGlow />
        <AnimatedText
          text="Launch your project faster with ready-made software."
          type="fade"
          delay={20}
          className="text-4xl font-semibold text-center max-w-[900px] leading-relaxed"
          style={{
            color: "#ffffff",
            fontFamily: "Inter, sans-serif",
          }}
        />
        {/* Subtle CTA button shape */}
        <div
          style={{
            opacity: interpolate(frame, [50, 80], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            transform: `translateY(${interpolate(frame, [50, 80], [20, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
          }}
        >
          <div
            className="rounded-full px-12 py-5 text-xl font-bold"
            style={{
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              color: "#ffffff",
              fontFamily: "Inter, sans-serif",
              boxShadow:
                "0 8px 30px rgba(139, 92, 246, 0.5), 0 0 60px rgba(139, 92, 246, 0.2)",
              letterSpacing: "0.02em",
            }}
          >
            Get Started Today
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ================================================================== */
/*  Main Composition — ProductDemo                                     */
/* ================================================================== */
export const ProductDemo: React.FC = () => {
  const frame = useCurrentFrame();

  /* ---- Cross-fade helpers ---- */
  const CROSS = 15; // 15-frame cross-fade overlap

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
    intro: { start: 0, duration: 90 },
    problem: { start: 90, duration: 120 },
    solution: { start: 210, duration: 120 },
    templates: { start: 330, duration: 240 },
    experts: { start: 570, duration: 240 },
    cta: { start: 810, duration: 240 },
  };

  return (
    <AbsoluteFill>
      {/* Base background — always rendered */}
      <Background variant="dark" animated />

      {/* Gradient overlay that shifts through scenes */}
      <AbsoluteFill
        style={{
          background: interpolate(
            frame,
            [0, 210, 330, 570, 810],
            [0, 0, 1, 0, 0]
          )
            ? `radial-gradient(ellipse at center, rgba(139,92,246,${interpolate(
                frame,
                [210, 280, 330],
                [0, 0.08, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              )}) 0%, transparent 70%)`
            : "transparent",
          pointerEvents: "none",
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

      {/* ---- Scene 3: Solution Intro ---- */}
      <Sequence from={scenes.solution.start} durationInFrames={scenes.solution.duration}>
        <AbsoluteFill style={{ opacity: sceneFade(scenes.solution.start, scenes.solution.duration) }}>
          <SolutionScene />
        </AbsoluteFill>
      </Sequence>

      {/* ---- Scene 4: Templates Feature ---- */}
      <Sequence from={scenes.templates.start} durationInFrames={scenes.templates.duration}>
        <AbsoluteFill style={{ opacity: sceneFade(scenes.templates.start, scenes.templates.duration) }}>
          <TemplatesScene />
        </AbsoluteFill>
      </Sequence>

      {/* ---- Scene 5: Expert Network ---- */}
      <Sequence from={scenes.experts.start} durationInFrames={scenes.experts.duration}>
        <AbsoluteFill style={{ opacity: sceneFade(scenes.experts.start, scenes.experts.duration) }}>
          <ExpertScene />
        </AbsoluteFill>
      </Sequence>

      {/* ---- Scene 6: Call to Action ---- */}
      <Sequence from={scenes.cta.start} durationInFrames={scenes.cta.duration}>
        <AbsoluteFill style={{ opacity: sceneFade(scenes.cta.start, scenes.cta.duration) }}>
          <CTAScene />
        </AbsoluteFill>
      </Sequence>

      {/* ---- Transition flashes between scenes ---- */}
      <TransitionFlash startFrame={scenes.problem.start} duration={12} color="rgba(139,92,246,0.3)" />
      <TransitionFlash startFrame={scenes.solution.start} duration={12} color="rgba(139,92,246,0.25)" />
      <TransitionFlash startFrame={scenes.templates.start} duration={10} color="rgba(139,92,246,0.2)" />
      <TransitionFlash startFrame={scenes.experts.start} duration={10} color="rgba(139,92,246,0.2)" />
      <TransitionFlash startFrame={scenes.cta.start} duration={14} color="rgba(139,92,246,0.35)" />
    </AbsoluteFill>
  );
};

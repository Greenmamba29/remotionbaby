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
import { IconElement } from "../components/IconElement";
import { TransitionFlash } from "../components/TransitionFlash";

/* ------------------------------------------------------------------ */
/*  Scene 1 — Welcome & Sign-Up  (frames 0-150)                      */
/* ------------------------------------------------------------------ */
const WelcomeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  /* Form card drops from above with spring bounce */
  const cardDrop = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 70 },
  });
  const cardY = interpolate(cardDrop, [0, 1], [-420, 0]);
  const cardOpacity = interpolate(cardDrop, [0, 1], [0, 1]);

  /* Button glow pulse */
  const pulse = Math.sin(frame * 0.08) * 0.15 + 0.85;

  return (
    <AbsoluteFill className="flex flex-col items-center justify-center">
      {/* Title with typewriter effect */}
      <div className="mb-12">
        <AnimatedText
          text="Welcome to DiscoverMake!"
          type="typewriter"
          delay={10}
          className="text-6xl font-extrabold tracking-tight"
          style={{ color: "#1e1b4b" }}
        />
      </div>

      {/* Glassmorphic sign-up card */}
      <div
        style={{
          transform: `translateY(${cardY}px)`,
          opacity: cardOpacity,
        }}
      >
        <GlassPanel
          className="px-16 py-12 w-[520px] flex flex-col items-center gap-6"
          enterFrom="none"
          blur={14}
          opacity={0.2}
        >
          {/* Email input placeholder */}
          <div
            className="w-full h-14 rounded-xl border border-gray-300"
            style={{ background: "rgba(255,255,255,0.7)" }}
          >
            <div className="flex items-center h-full px-4">
              <span className="text-gray-400 text-lg">Email address</span>
            </div>
          </div>

          {/* Password input placeholder */}
          <div
            className="w-full h-14 rounded-xl border border-gray-300"
            style={{ background: "rgba(255,255,255,0.7)" }}
          >
            <div className="flex items-center h-full px-4">
              <span className="text-gray-400 text-lg">Password</span>
            </div>
          </div>

          {/* Sign-Up button */}
          <div
            className="w-full h-14 rounded-xl flex items-center justify-center mt-2 cursor-pointer"
            style={{
              background: "#8b5cf6",
              boxShadow: `0 0 ${20 * pulse}px rgba(139,92,246,${0.5 * pulse})`,
              transform: `scale(${0.98 + 0.02 * pulse})`,
            }}
          >
            <span className="text-white text-xl font-bold tracking-wide">
              Sign Up
            </span>
          </div>
        </GlassPanel>
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  Scene 2 — Customization Step  (frames 150-300)                    */
/* ------------------------------------------------------------------ */
const CustomizationScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  /* Slide entire scene in from the right (carousel feel) */
  const slideIn = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 60 },
  });
  const translateX = interpolate(slideIn, [0, 1], [1920, 0]);

  /* Icon sequential pop delays */
  const iconData = [
    { emoji: "\u2699\uFE0F", delay: 15 },
    { emoji: "\uD83D\uDCC4", delay: 30 },
    { emoji: "\uD83D\uDD27", delay: 45 },
  ];

  /* Lines fade in sequentially */
  const lines = [
    "Choose a template",
    "Invite your team",
    "Set your goals",
  ];

  return (
    <AbsoluteFill style={{ transform: `translateX(${translateX}px)` }}>
      <AbsoluteFill className="flex flex-col items-center justify-center">
        {/* Frosted panel with wipe-from-left feel */}
        <GlassPanel
          className="px-20 py-14 w-[680px] flex flex-col items-center gap-8"
          enterFrom="left"
          delay={5}
          blur={16}
          opacity={0.18}
        >
          {/* Title */}
          <AnimatedText
            text="Setup Your Project"
            type="scaleUp"
            delay={8}
            className="text-5xl font-extrabold"
            style={{ color: "#1e1b4b" }}
          />

          {/* Icons row */}
          <div className="flex gap-10 mt-4">
            {iconData.map((icon, i) => (
              <IconElement
                key={i}
                emoji={icon.emoji}
                size={72}
                delay={icon.delay}
                withBounce
              />
            ))}
          </div>

          {/* Lines appearing one by one */}
          <div className="flex flex-col items-center gap-3 mt-4">
            {lines.map((line, i) => {
              const lineOpacity = interpolate(
                frame,
                [30 + i * 20, 45 + i * 20],
                [0, 1],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              );
              const lineY = interpolate(
                frame,
                [30 + i * 20, 45 + i * 20],
                [16, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              );
              return (
                <span
                  key={i}
                  className="text-2xl font-medium"
                  style={{
                    color: "#4c1d95",
                    opacity: lineOpacity,
                    transform: `translateY(${lineY}px)`,
                    display: "block",
                  }}
                >
                  {line}
                </span>
              );
            })}
          </div>
        </GlassPanel>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  Scene 3 — Marketplace Tour  (frames 300-540)                      */
/* ------------------------------------------------------------------ */
const MarketplaceScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  /* Cross-fade entrance */
  const fadeIn = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  /* Scrolling thumbnail strip — moves right to left */
  const scrollX = interpolate(frame, [0, 240], [300, -600], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  /* Thumbnail colors */
  const thumbnails = [
    "#8b5cf6",
    "#6366f1",
    "#ec4899",
    "#f59e0b",
    "#10b981",
    "#3b82f6",
    "#ef4444",
    "#14b8a6",
  ];

  /* Enlarge the 3rd item */
  const enlargeIndex = 2;
  const enlargeProgress = spring({
    frame: frame - 60,
    fps,
    config: { damping: 12, stiffness: 80 },
  });
  const enlargeScale = interpolate(enlargeProgress, [0, 1], [1, 1.35]);
  const glowIntensity = interpolate(enlargeProgress, [0, 1], [0, 1]);

  /* "Click to Preview" label */
  const labelOpacity = interpolate(frame, [80, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill className="flex flex-col items-center justify-center" style={{ opacity: fadeIn }}>
      {/* Title */}
      <AnimatedText
        text="Explore Marketplace"
        type="slideUp"
        delay={5}
        className="text-5xl font-extrabold mb-16"
        style={{ color: "#1e1b4b" }}
      />

      {/* Scrolling thumbnail strip */}
      <div
        className="flex gap-6 items-center"
        style={{
          transform: `translateX(${scrollX}px)`,
        }}
      >
        {thumbnails.map((color, i) => {
          const isEnlarged = i === enlargeIndex;
          const scale = isEnlarged ? enlargeScale : 1;
          return (
            <div key={i} className="relative flex-shrink-0">
              <div
                className="rounded-2xl"
                style={{
                  width: 200,
                  height: 140,
                  background: color,
                  transform: `scale(${scale})`,
                  boxShadow: isEnlarged
                    ? `0 0 ${30 * glowIntensity}px ${color}80, 0 8px 24px rgba(0,0,0,0.15)`
                    : "0 4px 12px rgba(0,0,0,0.1)",
                  transition: "box-shadow 0.1s",
                }}
              />
              {/* "Click to Preview" label */}
              {isEnlarged && (
                <div
                  className="absolute -bottom-10 left-1/2 whitespace-nowrap rounded-lg px-4 py-1"
                  style={{
                    transform: "translateX(-50%)",
                    opacity: labelOpacity,
                    background: "rgba(139,92,246,0.9)",
                    color: "#fff",
                    fontSize: 16,
                    fontWeight: 600,
                  }}
                >
                  Click to Preview
                </div>
              )}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  Scene 4 — Success & Dashboard  (frames 540-750)                   */
/* ------------------------------------------------------------------ */

/* Small confetti particle */
const ConfettiParticle: React.FC<{
  color: string;
  startX: number;
  speed: number;
  size: number;
  delay: number;
  rotation: number;
}> = ({ color, startX, speed, size, delay, rotation }) => {
  const frame = useCurrentFrame();
  const t = Math.max(frame - delay, 0);

  const y = t * speed;
  const x = startX + Math.sin(t * 0.05 + startX) * 40;
  const rot = t * rotation;
  const opacity = interpolate(t, [0, 10, 160, 200], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: -20,
        left: x,
        width: size,
        height: size * 0.6,
        borderRadius: size > 8 ? 2 : "50%",
        background: color,
        transform: `translateY(${y}px) rotate(${rot}deg)`,
        opacity,
      }}
    />
  );
};

const SuccessScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  /* Swipe-up entrance */
  const swipeUp = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 60 },
  });
  const sceneY = interpolate(swipeUp, [0, 1], [1080, 0]);

  /* Checkmark spring pop */
  const checkScale = spring({
    frame: frame - 15,
    fps,
    config: { damping: 8, stiffness: 120 },
  });

  /* Confetti particles */
  const confettiColors = [
    "#8b5cf6",
    "#ec4899",
    "#f59e0b",
    "#10b981",
    "#6366f1",
    "#ef4444",
    "#3b82f6",
    "#14b8a6",
  ];
  const confettiParticles = Array.from({ length: 40 }, (_, i) => ({
    color: confettiColors[i % confettiColors.length],
    startX: (i / 40) * 1920,
    speed: 2.5 + (i % 5) * 0.6,
    size: 6 + (i % 4) * 3,
    delay: (i % 8) * 3,
    rotation: (i % 2 === 0 ? 1 : -1) * (2 + (i % 3)),
  }));

  return (
    <AbsoluteFill style={{ transform: `translateY(${sceneY}px)` }}>
      {/* Blurred dashboard background */}
      <AbsoluteFill>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, #f0f4ff 0%, #e8eeff 40%, #f5f3ff 100%)",
          }}
        />
        {/* Faux dashboard rectangles */}
        <div className="absolute inset-0 flex items-center justify-center" style={{ filter: "blur(6px)", opacity: 0.35 }}>
          <div className="flex gap-6">
            {[260, 320, 260].map((w, i) => (
              <div
                key={i}
                className="rounded-xl"
                style={{
                  width: w,
                  height: 180,
                  background: i === 1 ? "#8b5cf6" : "#c4b5fd",
                }}
              />
            ))}
          </div>
        </div>
      </AbsoluteFill>

      {/* Confetti layer */}
      <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none" }}>
        {confettiParticles.map((p, i) => (
          <ConfettiParticle key={i} {...p} />
        ))}
      </AbsoluteFill>

      {/* Centered success content */}
      <AbsoluteFill className="flex flex-col items-center justify-center">
        {/* Checkmark icon */}
        <div
          style={{
            transform: `scale(${interpolate(checkScale, [0, 1], [0, 1])})`,
            opacity: checkScale,
          }}
          className="mb-8"
        >
          <div
            className="flex items-center justify-center rounded-full"
            style={{
              width: 130,
              height: 130,
              background: "linear-gradient(135deg, #8b5cf6, #6d28d9)",
              boxShadow: "0 0 40px rgba(139,92,246,0.4)",
            }}
          >
            <span className="text-white text-7xl leading-none">&#10003;</span>
          </div>
        </div>

        {/* Bold completion text */}
        <AnimatedText
          text="Onboarded and ready to build!"
          type="bounce"
          delay={35}
          className="text-5xl font-extrabold"
          style={{ color: "#1e1b4b" }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  Carousel transition helpers                                       */
/* ------------------------------------------------------------------ */

/**
 * Wraps a scene so it slides out to the left when the next scene begins.
 */
const CarouselSlideOut: React.FC<{
  children: React.ReactNode;
  exitStart: number;
  exitDuration?: number;
}> = ({ children, exitStart, exitDuration = 20 }) => {
  const frame = useCurrentFrame();

  const exitProgress = interpolate(
    frame,
    [exitStart, exitStart + exitDuration],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const x = interpolate(exitProgress, [0, 1], [0, -1920]);
  const opacity = interpolate(exitProgress, [0, 0.8, 1], [1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ transform: `translateX(${x}px)`, opacity }}>
      {children}
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  Main composition                                                  */
/* ------------------------------------------------------------------ */
export const OnboardingFlow: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* Light / neutral background for entire video */}
      <Background variant="neutral" animated />

      {/* ---- Scene 1: Welcome & Sign-Up (0-150) ---- */}
      <Sequence from={0} durationInFrames={170}>
        <CarouselSlideOut exitStart={140}>
          <WelcomeScene />
        </CarouselSlideOut>
      </Sequence>

      {/* ---- Scene 2: Customization Step (150-300) ---- */}
      <Sequence from={150} durationInFrames={170}>
        <CarouselSlideOut exitStart={140}>
          <CustomizationScene />
        </CarouselSlideOut>
      </Sequence>

      {/* ---- Scene 3: Marketplace Tour (300-540) ---- */}
      <Sequence from={295} durationInFrames={250}>
        <MarketplaceScene />
      </Sequence>

      {/* ---- Scene 4: Success & Dashboard (540-750) ---- */}
      <Sequence from={540} durationInFrames={360}>
        <SuccessScene />
      </Sequence>

      {/* Transition flashes at scene boundaries */}
      <TransitionFlash startFrame={145} duration={12} color="white" />
      <TransitionFlash startFrame={293} duration={14} color="white" />
      <TransitionFlash startFrame={536} duration={12} color="white" />
    </AbsoluteFill>
  );
};

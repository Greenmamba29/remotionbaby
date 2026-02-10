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
import { IconElement } from "../components/IconElement";
import { TransitionFlash } from "../components/TransitionFlash";

/* ================================================================== */
/*  Color Constants                                                    */
/* ================================================================== */
const BLUE = "#3b82f6";
const GREEN = "#22c55e";
const PURPLE = "#8b5cf6";

/* ================================================================== */
/*  Scene 1 — Intro (frames 0-120)                                    */
/* ================================================================== */
const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  /* Zoom + fade for main title */
  const titleSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 80 },
  });
  const titleScale = interpolate(titleSpring, [0, 1], [0.5, 1]);
  const titleOpacity = titleSpring;

  /* Subtitle fade */
  const subtitleOpacity = interpolate(frame, [30, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  /* Left icon (template) pop in */
  const leftIconSpring = spring({
    frame: frame - 35,
    fps,
    config: { damping: 10, stiffness: 120 },
  });

  /* Right icon (expert) pop in */
  const rightIconSpring = spring({
    frame: frame - 45,
    fps,
    config: { damping: 10, stiffness: 120 },
  });

  /* Connecting underline draws between the two icons */
  const lineProgress = interpolate(frame, [55, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill className="flex items-center justify-center">
      {/* Decorative radial glow */}
      <div
        style={{
          position: "absolute",
          width: 700,
          height: 700,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />

      <div className="flex flex-col items-center gap-6 relative z-10">
        {/* Main title */}
        <span
          style={{
            fontSize: 72,
            fontWeight: 800,
            fontFamily: "Inter, sans-serif",
            color: "#ffffff",
            opacity: titleOpacity,
            transform: `scale(${titleScale})`,
            display: "inline-block",
            textAlign: "center",
          }}
        >
          DiscoverMake{" "}
          <span style={{ color: PURPLE }}>Marketplace</span>
        </span>

        {/* Subtitle */}
        <span
          style={{
            fontSize: 32,
            fontWeight: 500,
            fontFamily: "Inter, sans-serif",
            color: "rgba(255,255,255,0.7)",
            opacity: subtitleOpacity,
            letterSpacing: "0.04em",
          }}
        >
          Templates & Experts
        </span>

        {/* Icons row with connecting line */}
        <div
          className="flex items-center justify-center"
          style={{ marginTop: 30, gap: 100, position: "relative" }}
        >
          {/* Template icon (rectangle with lines) */}
          <div
            style={{
              opacity: leftIconSpring,
              transform: `scale(${interpolate(leftIconSpring, [0, 1], [0.3, 1])})`,
            }}
          >
            <div
              style={{
                width: 80,
                height: 100,
                borderRadius: 12,
                border: `3px solid ${BLUE}`,
                background: "rgba(59, 130, 246, 0.1)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                padding: 12,
                boxShadow: `0 0 20px rgba(59, 130, 246, 0.3)`,
              }}
            >
              {[0.7, 0.5, 0.6].map((w, i) => (
                <div
                  key={i}
                  style={{
                    height: 5,
                    width: `${w * 100}%`,
                    background: BLUE,
                    borderRadius: 3,
                    opacity: 0.8,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Connecting underline */}
          <div
            style={{
              position: "absolute",
              bottom: -20,
              left: "50%",
              width: 260,
              height: 3,
              background: `linear-gradient(90deg, ${BLUE}, ${GREEN})`,
              borderRadius: 2,
              transformOrigin: "left center",
              transform: `translateX(-50%) scaleX(${lineProgress})`,
              opacity: lineProgress,
            }}
          />

          {/* Expert icon (circle with person silhouette) */}
          <div
            style={{
              opacity: rightIconSpring,
              transform: `scale(${interpolate(rightIconSpring, [0, 1], [0.3, 1])})`,
            }}
          >
            <div
              style={{
                width: 90,
                height: 90,
                borderRadius: "50%",
                border: `3px solid ${GREEN}`,
                background: "rgba(34, 197, 94, 0.1)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
                boxShadow: `0 0 20px rgba(34, 197, 94, 0.3)`,
              }}
            >
              {/* Head */}
              <div
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: "50%",
                  background: GREEN,
                  opacity: 0.8,
                }}
              />
              {/* Body */}
              <div
                style={{
                  width: 38,
                  height: 22,
                  borderTopLeftRadius: 19,
                  borderTopRightRadius: 19,
                  background: GREEN,
                  opacity: 0.8,
                  marginTop: 4,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ================================================================== */
/*  Scene 2 — Template Marketplace (frames 120-540)                    */
/* ================================================================== */
const TEMPLATE_COLORS = [
  { bg: "linear-gradient(135deg, #3b82f6, #60a5fa)", label: "Blue" },
  { bg: "linear-gradient(135deg, #22c55e, #4ade80)", label: "Green" },
  { bg: "linear-gradient(135deg, #f97316, #fb923c)", label: "Orange" },
  { bg: "linear-gradient(135deg, #ec4899, #f472b6)", label: "Pink" },
  { bg: "linear-gradient(135deg, #14b8a6, #2dd4bf)", label: "Teal" },
  { bg: "linear-gradient(135deg, #8b5cf6, #a78bfa)", label: "Purple" },
];

const TemplateMarketplaceScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  /* Phase timing (relative to scene start at 0) */
  const GRID_IN = 0;
  const ZOOM_CARD_1 = 90;
  const ZOOM_CARD_2 = 180;
  const CURSOR_CLICK = 270;
  const SUMMARY = 380;

  /* Browser window slides in from left */
  const browserSlide = spring({
    frame: frame - GRID_IN,
    fps,
    config: { damping: 16, stiffness: 60 },
  });
  const browserX = interpolate(browserSlide, [0, 1], [-900, 0]);

  /* Zoom into first card */
  const zoom1Spring = spring({
    frame: frame - ZOOM_CARD_1,
    fps,
    config: { damping: 14, stiffness: 70 },
  });
  const zoom1Active = frame >= ZOOM_CARD_1 && frame < ZOOM_CARD_2;

  /* Zoom into second card */
  const zoom2Spring = spring({
    frame: frame - ZOOM_CARD_2,
    fps,
    config: { damping: 14, stiffness: 70 },
  });
  const zoom2Active = frame >= ZOOM_CARD_2 && frame < CURSOR_CLICK;

  /* Which zoom phase are we in? Controls browser panel offset */
  const browserPhaseOffset =
    frame >= ZOOM_CARD_2
      ? interpolate(zoom2Spring, [0, 1], [0, -180])
      : frame >= ZOOM_CARD_1
        ? interpolate(zoom1Spring, [0, 1], [0, -120])
        : 0;

  /* Cursor animation */
  const cursorSpring = spring({
    frame: frame - CURSOR_CLICK,
    fps,
    config: { damping: 14, stiffness: 80 },
  });
  const cursorActive = frame >= CURSOR_CLICK && frame < SUMMARY;
  const cursorX = interpolate(cursorSpring, [0, 1], [1400, 920]);
  const cursorY = interpolate(cursorSpring, [0, 1], [700, 540]);

  /* Click flash on button */
  const clickFrame = CURSOR_CLICK + 25;
  const clickGlow = interpolate(
    frame,
    [clickFrame, clickFrame + 6, clickFrame + 18],
    [0, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  /* Summary text */
  const summaryOpacity = interpolate(frame, [SUMMARY, SUMMARY + 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  /* Card detail labels */
  const card1LabelOpacity = interpolate(
    frame,
    [ZOOM_CARD_1 + 20, ZOOM_CARD_1 + 45],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const card1BulletOpacity = interpolate(
    frame,
    [ZOOM_CARD_1 + 40, ZOOM_CARD_1 + 65],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const card2LabelOpacity = interpolate(
    frame,
    [ZOOM_CARD_2 + 20, ZOOM_CARD_2 + 45],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const card2BulletOpacity = interpolate(
    frame,
    [ZOOM_CARD_2 + 40, ZOOM_CARD_2 + 65],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  /* Scene-level blue accent overlay */
  const blueGlow = interpolate(frame, [0, 40], [0, 0.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      {/* Blue accent radial overlay */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 30% 50%, rgba(59,130,246,${blueGlow}) 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      <div
        className="flex items-center h-full"
        style={{ paddingLeft: 60, paddingRight: 60, gap: 50 }}
      >
        {/* Browser window with template grid */}
        <div
          style={{
            transform: `translateX(${browserX + browserPhaseOffset}px)`,
            flexShrink: 0,
          }}
        >
          <GlassPanel
            enterFrom="none"
            delay={0}
            blur={16}
            opacity={0.1}
            className="p-0"
            style={{
              width: 620,
              overflow: "hidden",
              boxShadow: `0 20px 60px rgba(0,0,0,0.4), 0 0 60px rgba(59,130,246,0.1)`,
            }}
          >
            {/* Title bar */}
            <div
              className="flex items-center gap-3 px-5 py-3"
              style={{
                borderBottom: "1px solid rgba(255,255,255,0.08)",
                background: "rgba(0,0,0,0.2)",
              }}
            >
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ef4444" }} />
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#f59e0b" }} />
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#22c55e" }} />
              <span
                className="ml-4 text-sm font-medium"
                style={{ color: "rgba(255,255,255,0.5)", fontFamily: "Inter, sans-serif" }}
              >
                marketplace.discovermake.com/templates
              </span>
            </div>

            {/* 2x3 grid of template thumbnails */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 14,
                padding: 20,
              }}
            >
              {TEMPLATE_COLORS.map((t, i) => {
                const isZoomed1 = zoom1Active && i === 0;
                const isZoomed2 = zoom2Active && i === 3;
                const cardScale = isZoomed1
                  ? interpolate(zoom1Spring, [0, 1], [1, 1.15])
                  : isZoomed2
                    ? interpolate(zoom2Spring, [0, 1], [1, 1.15])
                    : 1;
                const cardGlow =
                  isZoomed1 || isZoomed2
                    ? `0 0 30px rgba(59, 130, 246, 0.5), 0 0 60px rgba(59, 130, 246, 0.2)`
                    : "0 4px 12px rgba(0,0,0,0.3)";

                /* Stagger entry */
                const entrySpring = spring({
                  frame: frame - (5 + i * 6),
                  fps,
                  config: { damping: 12, stiffness: 100 },
                });

                return (
                  <div
                    key={i}
                    style={{
                      width: "100%",
                      aspectRatio: "16/11",
                      borderRadius: 14,
                      background: t.bg,
                      transform: `scale(${cardScale * interpolate(entrySpring, [0, 1], [0.7, 1])})`,
                      boxShadow: cardGlow,
                      border:
                        isZoomed1 || isZoomed2
                          ? `2px solid rgba(59, 130, 246, 0.6)`
                          : "1px solid rgba(255,255,255,0.1)",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                      justifyContent: "flex-end",
                      padding: 12,
                      opacity: entrySpring,
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    {/* Fake content lines inside thumbnail */}
                    <div style={{ display: "flex", flexDirection: "column", gap: 4, width: "100%" }}>
                      <div
                        style={{
                          height: 5,
                          width: "65%",
                          background: "rgba(255,255,255,0.45)",
                          borderRadius: 3,
                        }}
                      />
                      <div
                        style={{
                          height: 5,
                          width: "40%",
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
        </div>

        {/* Right side: zoomed card detail / summary */}
        <div className="flex flex-col gap-6" style={{ flex: 1, minWidth: 0 }}>
          {/* Card 1 detail */}
          {frame >= ZOOM_CARD_1 && frame < ZOOM_CARD_2 && (
            <div style={{ opacity: card1LabelOpacity }}>
              <GlassPanel
                enterFrom="right"
                delay={ZOOM_CARD_1 + 10}
                blur={12}
                opacity={0.12}
                className="px-10 py-8"
                style={{
                  boxShadow: `0 0 40px rgba(59,130,246,0.15)`,
                  border: `1px solid rgba(59,130,246,0.3)`,
                }}
              >
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: BLUE,
                    fontFamily: "Inter, sans-serif",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    marginBottom: 8,
                  }}
                >
                  Website Template
                </div>
                <div
                  style={{
                    fontSize: 34,
                    fontWeight: 700,
                    color: "#ffffff",
                    fontFamily: "Inter, sans-serif",
                    lineHeight: 1.2,
                  }}
                >
                  Startup Landing Page
                </div>
                <div
                  style={{
                    fontSize: 20,
                    color: "rgba(255,255,255,0.6)",
                    fontFamily: "Inter, sans-serif",
                    marginTop: 14,
                    opacity: card1BulletOpacity,
                  }}
                >
                  Ready-to-use, fully editable
                </div>
              </GlassPanel>
            </div>
          )}

          {/* Card 2 detail */}
          {frame >= ZOOM_CARD_2 && frame < CURSOR_CLICK && (
            <div style={{ opacity: card2LabelOpacity }}>
              <GlassPanel
                enterFrom="right"
                delay={ZOOM_CARD_2 + 10}
                blur={12}
                opacity={0.12}
                className="px-10 py-8"
                style={{
                  boxShadow: `0 0 40px rgba(59,130,246,0.15)`,
                  border: `1px solid rgba(59,130,246,0.3)`,
                }}
              >
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: BLUE,
                    fontFamily: "Inter, sans-serif",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    marginBottom: 8,
                  }}
                >
                  Mobile App Template
                </div>
                <div
                  style={{
                    fontSize: 34,
                    fontWeight: 700,
                    color: "#ffffff",
                    fontFamily: "Inter, sans-serif",
                    lineHeight: 1.2,
                  }}
                >
                  Task Manager
                </div>
                <div
                  style={{
                    fontSize: 20,
                    color: "rgba(255,255,255,0.6)",
                    fontFamily: "Inter, sans-serif",
                    marginTop: 14,
                    opacity: card2BulletOpacity,
                  }}
                >
                  Cross-platform design
                </div>
              </GlassPanel>
            </div>
          )}

          {/* Preview button + cursor interaction zone */}
          {frame >= CURSOR_CLICK && frame < SUMMARY && (
            <div className="flex flex-col items-start gap-5">
              <GlassPanel
                enterFrom="right"
                delay={CURSOR_CLICK + 5}
                blur={12}
                opacity={0.12}
                className="px-10 py-8"
                style={{
                  boxShadow: `0 0 40px rgba(59,130,246,0.15)`,
                  border: `1px solid rgba(59,130,246,0.3)`,
                }}
              >
                <div
                  style={{
                    fontSize: 28,
                    fontWeight: 700,
                    color: "#ffffff",
                    fontFamily: "Inter, sans-serif",
                    marginBottom: 16,
                  }}
                >
                  Preview Template
                </div>
                {/* Preview button */}
                <div
                  style={{
                    display: "inline-block",
                    padding: "12px 36px",
                    borderRadius: 10,
                    background: `linear-gradient(135deg, ${BLUE}, #60a5fa)`,
                    color: "#ffffff",
                    fontSize: 18,
                    fontWeight: 700,
                    fontFamily: "Inter, sans-serif",
                    boxShadow:
                      clickGlow > 0
                        ? `0 0 ${40 * clickGlow}px rgba(59,130,246,0.8), 0 0 ${80 * clickGlow}px rgba(59,130,246,0.4)`
                        : "0 4px 16px rgba(59,130,246,0.4)",
                    transform: `scale(${1 + clickGlow * 0.08})`,
                  }}
                >
                  Preview
                </div>
              </GlassPanel>
            </div>
          )}

          {/* Summary text */}
          {frame >= SUMMARY && (
            <div style={{ opacity: summaryOpacity }}>
              <AnimatedText
                text="100+ templates: websites, apps, and more"
                type="slideUp"
                delay={SUMMARY + 5}
                className="text-4xl font-bold"
                style={{
                  color: "#ffffff",
                  fontFamily: "Inter, sans-serif",
                  lineHeight: 1.3,
                }}
              />
              <AnimatedText
                text="Jumpstart your project"
                type="fade"
                delay={SUMMARY + 25}
                className="text-2xl font-normal"
                style={{
                  color: "rgba(255,255,255,0.6)",
                  fontFamily: "Inter, sans-serif",
                  marginTop: 12,
                  display: "block",
                }}
              />
            </div>
          )}
        </div>
      </div>

      {/* Cursor icon (small arrow div) */}
      {cursorActive && (
        <div
          style={{
            position: "absolute",
            left: cursorX,
            top: cursorY,
            width: 0,
            height: 0,
            borderLeft: "12px solid white",
            borderTop: "8px solid transparent",
            borderBottom: "8px solid transparent",
            filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.5))",
            transform: "rotate(-30deg)",
            opacity: cursorSpring,
            zIndex: 100,
          }}
        />
      )}
    </AbsoluteFill>
  );
};

/* ================================================================== */
/*  Scene 3 — Expert Marketplace (frames 540-960)                      */
/* ================================================================== */
interface ExpertProfileData {
  name: string;
  role: string;
  rating: number;
  tagline: string;
  avatarGradient: string;
}

const EXPERTS: ExpertProfileData[] = [
  { name: "Jane D.", role: "UX Designer", rating: 5, tagline: "Available now", avatarGradient: "linear-gradient(135deg, #22c55e, #4ade80)" },
  { name: "Michael T.", role: "Full-stack Developer", rating: 5, tagline: "Expert in React & Node", avatarGradient: "linear-gradient(135deg, #14b8a6, #2dd4bf)" },
  { name: "Sara K.", role: "Mobile Engineer", rating: 4, tagline: "iOS & Android specialist", avatarGradient: "linear-gradient(135deg, #10b981, #34d399)" },
  { name: "David R.", role: "DevOps Engineer", rating: 5, tagline: "Cloud infrastructure pro", avatarGradient: "linear-gradient(135deg, #059669, #6ee7b7)" },
  { name: "Lisa M.", role: "Product Designer", rating: 5, tagline: "Design systems expert", avatarGradient: "linear-gradient(135deg, #16a34a, #86efac)" },
  { name: "Alex P.", role: "Data Scientist", rating: 4, tagline: "ML & analytics", avatarGradient: "linear-gradient(135deg, #15803d, #4ade80)" },
];

const ExpertProfileCard: React.FC<{
  expert: ExpertProfileData;
  index: number;
  offsetX: number;
}> = ({ expert, index, offsetX }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrySpring = spring({
    frame: frame - (5 + index * 10),
    fps,
    config: { damping: 14, stiffness: 80 },
  });

  return (
    <div
      style={{
        flexShrink: 0,
        width: 240,
        opacity: entrySpring,
        transform: `translateX(${offsetX}px) scale(${interpolate(entrySpring, [0, 1], [0.85, 1])})`,
      }}
    >
      <div
        style={{
          borderRadius: 20,
          border: "1px solid rgba(255,255,255,0.15)",
          background: "rgba(255,255,255,0.08)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          boxShadow: "0 12px 40px rgba(0,0,0,0.3)",
          padding: "28px 20px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
        }}
      >
        {/* Avatar circle */}
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: "50%",
            background: expert.avatarGradient,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            boxShadow: `0 4px 16px rgba(34, 197, 94, 0.3)`,
          }}
        >
          {/* Head */}
          <div
            style={{
              width: 20,
              height: 20,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.85)",
            }}
          />
          {/* Body */}
          <div
            style={{
              width: 32,
              height: 16,
              borderTopLeftRadius: 16,
              borderTopRightRadius: 16,
              background: "rgba(255,255,255,0.85)",
              marginTop: 4,
            }}
          />
        </div>

        {/* Name */}
        <span
          style={{
            fontSize: 18,
            fontWeight: 700,
            color: "#ffffff",
            fontFamily: "Inter, sans-serif",
            textAlign: "center",
          }}
        >
          {expert.name}
        </span>

        {/* Role */}
        <span
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: GREEN,
            fontFamily: "Inter, sans-serif",
          }}
        >
          {expert.role}
        </span>

        {/* Star rating */}
        <div style={{ display: "flex", gap: 3 }}>
          {Array.from({ length: 5 }).map((_, si) => (
            <span
              key={si}
              style={{
                fontSize: 14,
                color: si < expert.rating ? "#fbbf24" : "rgba(255,255,255,0.2)",
              }}
            >
              {si < expert.rating ? "\u2605" : "\u2606"}
            </span>
          ))}
        </div>

        {/* Tagline */}
        <span
          style={{
            fontSize: 12,
            color: "rgba(255,255,255,0.5)",
            fontFamily: "Inter, sans-serif",
            textAlign: "center",
          }}
        >
          {expert.tagline}
        </span>
      </div>
    </div>
  );
};

const ExpertMarketplaceScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  /* Phase timing (relative to scene start at 0) */
  const CAROUSEL_START = 0;
  const ZOOM_EXPERT_1 = 80;
  const ZOOM_EXPERT_2 = 160;
  const COLLAB_ANIM = 240;
  const EXPERT_SUMMARY = 330;

  /* Carousel slides right to left */
  const carouselOffset = interpolate(frame, [CAROUSEL_START, CAROUSEL_START + 350], [100, -400], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  /* Green accent glow */
  const greenGlow = interpolate(frame, [0, 40], [0, 0.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  /* Zoom expert 1 - overlay */
  const zoomE1Spring = spring({
    frame: frame - ZOOM_EXPERT_1,
    fps,
    config: { damping: 14, stiffness: 80 },
  });
  const zoomE1Active = frame >= ZOOM_EXPERT_1 && frame < ZOOM_EXPERT_2;

  /* Zoom expert 2 - overlay */
  const zoomE2Spring = spring({
    frame: frame - ZOOM_EXPERT_2,
    fps,
    config: { damping: 14, stiffness: 80 },
  });
  const zoomE2Active = frame >= ZOOM_EXPERT_2 && frame < COLLAB_ANIM;

  /* Collaboration animation: two cards come together */
  const collabActive = frame >= COLLAB_ANIM && frame < EXPERT_SUMMARY;
  const collabSpring = spring({
    frame: frame - COLLAB_ANIM,
    fps,
    config: { damping: 12, stiffness: 70 },
  });
  const card1X = interpolate(collabSpring, [0, 1], [-300, -140]);
  const card2X = interpolate(collabSpring, [0, 1], [300, 140]);

  /* Chat bubble between collab cards */
  const chatBubbleSpring = spring({
    frame: frame - (COLLAB_ANIM + 20),
    fps,
    config: { damping: 10, stiffness: 100 },
  });

  /* Summary text */
  const summaryOpacity = interpolate(frame, [EXPERT_SUMMARY, EXPERT_SUMMARY + 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      {/* Green accent radial overlay */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 60% 40%, rgba(34,197,94,${greenGlow}) 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      {/* Carousel layer */}
      {frame < COLLAB_ANIM && (
        <div
          className="flex items-center h-full"
          style={{ paddingTop: 40 }}
        >
          <div
            style={{
              display: "flex",
              gap: 24,
              transform: `translateX(${carouselOffset}px)`,
              paddingLeft: 60,
            }}
          >
            {EXPERTS.map((expert, i) => (
              <ExpertProfileCard
                key={expert.name}
                expert={expert}
                index={i}
                offsetX={0}
              />
            ))}
          </div>
        </div>
      )}

      {/* Zoomed expert 1 tooltip overlay */}
      {zoomE1Active && (
        <AbsoluteFill className="flex items-center justify-center">
          <div
            style={{
              opacity: zoomE1Spring,
              transform: `scale(${interpolate(zoomE1Spring, [0, 1], [0.8, 1])}) translateY(${interpolate(zoomE1Spring, [0, 1], [30, 0])}px)`,
            }}
          >
            <GlassPanel
              enterFrom="none"
              delay={0}
              blur={16}
              opacity={0.12}
              className="px-12 py-10"
              style={{
                boxShadow: `0 20px 60px rgba(0,0,0,0.4), 0 0 50px rgba(34,197,94,0.15)`,
                border: `1px solid rgba(34,197,94,0.3)`,
                maxWidth: 600,
              }}
            >
              <div className="flex items-center gap-6">
                {/* Avatar */}
                <div
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: "50%",
                    background: EXPERTS[0].avatarGradient,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                    flexShrink: 0,
                    boxShadow: `0 0 24px rgba(34,197,94,0.4)`,
                  }}
                >
                  <div style={{ width: 24, height: 24, borderRadius: "50%", background: "rgba(255,255,255,0.85)" }} />
                  <div style={{ width: 38, height: 18, borderTopLeftRadius: 19, borderTopRightRadius: 19, background: "rgba(255,255,255,0.85)", marginTop: 4 }} />
                </div>
                <div>
                  <div style={{ fontSize: 30, fontWeight: 700, color: "#fff", fontFamily: "Inter, sans-serif" }}>
                    Jane D. <span style={{ color: GREEN }}>&ndash; UX Designer</span>
                  </div>
                  <div style={{ fontSize: 20, color: "#fbbf24", marginTop: 6, fontFamily: "Inter, sans-serif" }}>
                    5{"\u2605"} rating &ndash; available now
                  </div>
                </div>
              </div>
            </GlassPanel>
          </div>
        </AbsoluteFill>
      )}

      {/* Zoomed expert 2 tooltip overlay */}
      {zoomE2Active && (
        <AbsoluteFill className="flex items-center justify-center">
          <div
            style={{
              opacity: zoomE2Spring,
              transform: `scale(${interpolate(zoomE2Spring, [0, 1], [0.8, 1])}) translateY(${interpolate(zoomE2Spring, [0, 1], [30, 0])}px)`,
            }}
          >
            <GlassPanel
              enterFrom="none"
              delay={0}
              blur={16}
              opacity={0.12}
              className="px-12 py-10"
              style={{
                boxShadow: `0 20px 60px rgba(0,0,0,0.4), 0 0 50px rgba(34,197,94,0.15)`,
                border: `1px solid rgba(34,197,94,0.3)`,
                maxWidth: 600,
              }}
            >
              <div className="flex items-center gap-6">
                <div
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: "50%",
                    background: EXPERTS[1].avatarGradient,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                    flexShrink: 0,
                    boxShadow: `0 0 24px rgba(34,197,94,0.4)`,
                  }}
                >
                  <div style={{ width: 24, height: 24, borderRadius: "50%", background: "rgba(255,255,255,0.85)" }} />
                  <div style={{ width: 38, height: 18, borderTopLeftRadius: 19, borderTopRightRadius: 19, background: "rgba(255,255,255,0.85)", marginTop: 4 }} />
                </div>
                <div>
                  <div style={{ fontSize: 30, fontWeight: 700, color: "#fff", fontFamily: "Inter, sans-serif" }}>
                    Michael T. <span style={{ color: GREEN }}>&ndash; Full-stack Developer</span>
                  </div>
                  <div style={{ fontSize: 20, color: "rgba(255,255,255,0.65)", marginTop: 6, fontFamily: "Inter, sans-serif" }}>
                    Expert in React & Node
                  </div>
                </div>
              </div>
            </GlassPanel>
          </div>
        </AbsoluteFill>
      )}

      {/* Collaboration animation: two cards + chat bubble */}
      {collabActive && (
        <AbsoluteFill className="flex items-center justify-center">
          {/* Card 1 */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: `translate(calc(-50% + ${card1X}px), -50%)`,
              opacity: collabSpring,
            }}
          >
            <div
              style={{
                width: 200,
                borderRadius: 20,
                border: "1px solid rgba(255,255,255,0.15)",
                background: "rgba(255,255,255,0.08)",
                backdropFilter: "blur(14px)",
                padding: "20px 16px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 8,
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: "50%",
                  background: EXPERTS[0].avatarGradient,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                }}
              >
                <div style={{ width: 18, height: 18, borderRadius: "50%", background: "rgba(255,255,255,0.85)" }} />
                <div style={{ width: 28, height: 14, borderTopLeftRadius: 14, borderTopRightRadius: 14, background: "rgba(255,255,255,0.85)", marginTop: 3 }} />
              </div>
              <span style={{ fontSize: 16, fontWeight: 700, color: "#fff", fontFamily: "Inter, sans-serif" }}>Jane D.</span>
              <span style={{ fontSize: 12, color: GREEN, fontFamily: "Inter, sans-serif" }}>UX Designer</span>
            </div>
          </div>

          {/* Chat bubble icon */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: `translate(-50%, -50%) scale(${interpolate(chatBubbleSpring, [0, 1], [0, 1])})`,
              opacity: chatBubbleSpring,
              zIndex: 10,
            }}
          >
            <div
              style={{
                width: 60,
                height: 50,
                borderRadius: "20px 20px 20px 6px",
                background: `linear-gradient(135deg, ${GREEN}, #4ade80)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: `0 0 24px rgba(34,197,94,0.5)`,
              }}
            >
              {/* Three dots */}
              <div style={{ display: "flex", gap: 5 }}>
                {[0, 1, 2].map((di) => (
                  <div
                    key={di}
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: "rgba(255,255,255,0.9)",
                      opacity: interpolate(
                        Math.sin((frame - COLLAB_ANIM - 20) * 0.15 + di * 1.2),
                        [-1, 1],
                        [0.4, 1]
                      ),
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: `translate(calc(-50% + ${card2X}px), -50%)`,
              opacity: collabSpring,
            }}
          >
            <div
              style={{
                width: 200,
                borderRadius: 20,
                border: "1px solid rgba(255,255,255,0.15)",
                background: "rgba(255,255,255,0.08)",
                backdropFilter: "blur(14px)",
                padding: "20px 16px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 8,
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: "50%",
                  background: EXPERTS[1].avatarGradient,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                }}
              >
                <div style={{ width: 18, height: 18, borderRadius: "50%", background: "rgba(255,255,255,0.85)" }} />
                <div style={{ width: 28, height: 14, borderTopLeftRadius: 14, borderTopRightRadius: 14, background: "rgba(255,255,255,0.85)", marginTop: 3 }} />
              </div>
              <span style={{ fontSize: 16, fontWeight: 700, color: "#fff", fontFamily: "Inter, sans-serif" }}>Michael T.</span>
              <span style={{ fontSize: 12, color: GREEN, fontFamily: "Inter, sans-serif" }}>Full-stack Dev</span>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* Summary text with shield/checkmark */}
      {frame >= EXPERT_SUMMARY && (
        <AbsoluteFill className="flex items-center justify-center">
          <div
            className="flex flex-col items-center gap-6"
            style={{ opacity: summaryOpacity }}
          >
            {/* Shield with checkmark */}
            <div
              style={{
                width: 70,
                height: 80,
                background: `linear-gradient(180deg, ${GREEN}, #16a34a)`,
                borderRadius: "50% 50% 50% 50% / 40% 40% 60% 60%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: `0 0 30px rgba(34,197,94,0.4)`,
                opacity: summaryOpacity,
              }}
            >
              {/* Checkmark */}
              <div
                style={{
                  width: 28,
                  height: 16,
                  borderLeft: "4px solid white",
                  borderBottom: "4px solid white",
                  transform: "rotate(-45deg) translateY(-3px)",
                }}
              />
            </div>

            <AnimatedText
              text="Vetted experts ready to help"
              type="slideUp"
              delay={EXPERT_SUMMARY + 5}
              className="text-4xl font-bold text-center"
              style={{
                color: "#ffffff",
                fontFamily: "Inter, sans-serif",
              }}
            />
            <AnimatedText
              text="On your terms"
              type="fade"
              delay={EXPERT_SUMMARY + 25}
              className="text-2xl font-normal"
              style={{
                color: "rgba(255,255,255,0.6)",
                fontFamily: "Inter, sans-serif",
              }}
            />
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/* ================================================================== */
/*  Scene 4 — Unified Message (frames 960-1350)                        */
/* ================================================================== */
const UnifiedMessageScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  /* Phase timing (relative to scene start at 0) */
  const PUZZLE_MERGE = 0;
  const TEXT_REVEAL = 80;
  const LOGO_REVEAL = 180;

  /* Puzzle merge: two halves slide together */
  const mergeSpring = spring({
    frame: frame - PUZZLE_MERGE,
    fps,
    config: { damping: 14, stiffness: 60 },
  });
  const leftHalfX = interpolate(mergeSpring, [0, 1], [-200, -2]);
  const rightHalfX = interpolate(mergeSpring, [0, 1], [200, 2]);

  /* "+" sign that merges them */
  const plusOpacity = interpolate(frame, [20, 35, 55, 70], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const plusScale = interpolate(frame, [20, 35], [0.5, 1.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  /* Combined glow when merged */
  const mergedGlow = interpolate(frame, [60, 80], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  /* Text reveal */
  const textSpring = spring({
    frame: frame - TEXT_REVEAL,
    fps,
    config: { damping: 14, stiffness: 80 },
  });

  /* Logo reveal */
  const logoFade = interpolate(frame, [LOGO_REVEAL, LOGO_REVEAL + 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  /* Tagline */
  const taglineFade = interpolate(frame, [LOGO_REVEAL + 30, LOGO_REVEAL + 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  /* Purple accent overlay */
  const purpleGlow = interpolate(frame, [0, 60], [0, 0.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      {/* Purple accent radial overlay */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 50%, rgba(139,92,246,${purpleGlow}) 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      <div className="flex flex-col items-center justify-center h-full gap-10">
        {/* Puzzle merge area */}
        <div style={{ position: "relative", width: 360, height: 140, marginBottom: 10 }}>
          {/* Left half: template icon */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: `translate(calc(-50% + ${leftHalfX}px), -50%)`,
            }}
          >
            <div
              style={{
                width: 120,
                height: 120,
                borderRadius: "20px 6px 6px 20px",
                background: `linear-gradient(135deg, ${BLUE}, #60a5fa)`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                padding: 16,
                boxShadow:
                  mergedGlow > 0.5
                    ? `0 0 ${40 * mergedGlow}px rgba(139,92,246,0.5)`
                    : `0 8px 24px rgba(59,130,246,0.4)`,
              }}
            >
              {/* Template lines */}
              {[0.6, 0.45, 0.55].map((w, i) => (
                <div
                  key={i}
                  style={{
                    height: 5,
                    width: `${w * 100}%`,
                    background: "rgba(255,255,255,0.7)",
                    borderRadius: 3,
                  }}
                />
              ))}
            </div>
          </div>

          {/* "+" sign */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: `translate(-50%, -50%) scale(${plusScale})`,
              opacity: plusOpacity,
              zIndex: 10,
              fontSize: 48,
              fontWeight: 800,
              color: PURPLE,
              fontFamily: "Inter, sans-serif",
              textShadow: `0 0 20px rgba(139,92,246,0.6)`,
            }}
          >
            +
          </div>

          {/* Right half: person icon */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: `translate(calc(-50% + ${rightHalfX}px), -50%)`,
            }}
          >
            <div
              style={{
                width: 120,
                height: 120,
                borderRadius: "6px 20px 20px 6px",
                background: `linear-gradient(135deg, ${GREEN}, #4ade80)`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
                boxShadow:
                  mergedGlow > 0.5
                    ? `0 0 ${40 * mergedGlow}px rgba(139,92,246,0.5)`
                    : `0 8px 24px rgba(34,197,94,0.4)`,
              }}
            >
              {/* Head */}
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.8)",
                }}
              />
              {/* Body */}
              <div
                style={{
                  width: 44,
                  height: 24,
                  borderTopLeftRadius: 22,
                  borderTopRightRadius: 22,
                  background: "rgba(255,255,255,0.8)",
                  marginTop: 6,
                }}
              />
            </div>
          </div>

          {/* Merged glow ring */}
          {mergedGlow > 0 && (
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                width: 280,
                height: 160,
                borderRadius: 30,
                border: `2px solid rgba(139,92,246,${mergedGlow * 0.5})`,
                transform: `translate(-50%, -50%) scale(${interpolate(mergedGlow, [0, 1], [0.9, 1])})`,
                boxShadow: `0 0 ${30 * mergedGlow}px rgba(139,92,246,0.3), inset 0 0 ${20 * mergedGlow}px rgba(139,92,246,0.1)`,
                pointerEvents: "none",
              }}
            />
          )}
        </div>

        {/* Main text */}
        <div
          style={{
            opacity: textSpring,
            transform: `translateY(${interpolate(textSpring, [0, 1], [30, 0])}px)`,
          }}
        >
          <div
            style={{
              fontSize: 48,
              fontWeight: 800,
              color: "#ffffff",
              fontFamily: "Inter, sans-serif",
              textAlign: "center",
              lineHeight: 1.3,
              maxWidth: 900,
            }}
          >
            Templates + Experts ={" "}
            <span style={{ color: PURPLE }}>
              Your project, accelerated
            </span>
          </div>
        </div>

        {/* Logo */}
        <div style={{ opacity: logoFade }}>
          <Logo size={90} delay={LOGO_REVEAL} withGlow />
        </div>

        {/* Tagline */}
        <div
          style={{
            opacity: taglineFade,
            transform: `translateY(${interpolate(taglineFade, [0, 1], [15, 0])}px)`,
          }}
        >
          <span
            style={{
              fontSize: 26,
              fontWeight: 500,
              color: "rgba(255,255,255,0.7)",
              fontFamily: "Inter, sans-serif",
              letterSpacing: "0.02em",
            }}
          >
            Find everything you need to build faster
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ================================================================== */
/*  Main Composition — MarketplaceDemo                                 */
/*  Video 9: 45 seconds, 1350 frames @ 30fps, 1920x1080               */
/* ================================================================== */
export const MarketplaceDemo: React.FC = () => {
  const frame = useCurrentFrame();

  /* ---- Cross-fade helpers ---- */
  const CROSS = 15;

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
    intro: { start: 0, duration: 120 },
    templates: { start: 120, duration: 420 },
    experts: { start: 540, duration: 420 },
    unified: { start: 960, duration: 390 },
  };

  /* Ambient color shift for the background overlay based on active section */
  const bgAccentColor = interpolate(
    frame,
    [0, 120, 540, 960, 1350],
    [0, 1, 2, 3, 3]
  );

  return (
    <AbsoluteFill>
      {/* Base background */}
      <Background variant="dark" animated />

      {/* Color-shifting radial overlay that matches current section */}
      <AbsoluteFill
        style={{
          background:
            bgAccentColor < 1.5
              ? `radial-gradient(ellipse at center, rgba(59,130,246,${interpolate(
                  frame,
                  [120, 200, 500, 540],
                  [0, 0.04, 0.04, 0],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                )}) 0%, transparent 70%)`
              : bgAccentColor < 2.5
                ? `radial-gradient(ellipse at center, rgba(34,197,94,${interpolate(
                    frame,
                    [540, 620, 920, 960],
                    [0, 0.04, 0.04, 0],
                    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                  )}) 0%, transparent 70%)`
                : `radial-gradient(ellipse at center, rgba(139,92,246,${interpolate(
                    frame,
                    [960, 1040, 1300, 1350],
                    [0, 0.06, 0.06, 0.03],
                    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                  )}) 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      {/* ---- Scene 1: Intro (0-120) ---- */}
      <Sequence from={scenes.intro.start} durationInFrames={scenes.intro.duration}>
        <AbsoluteFill style={{ opacity: sceneFade(scenes.intro.start, scenes.intro.duration) }}>
          <IntroScene />
        </AbsoluteFill>
      </Sequence>

      {/* ---- Scene 2: Template Marketplace (120-540) ---- */}
      <Sequence from={scenes.templates.start} durationInFrames={scenes.templates.duration}>
        <AbsoluteFill style={{ opacity: sceneFade(scenes.templates.start, scenes.templates.duration) }}>
          <TemplateMarketplaceScene />
        </AbsoluteFill>
      </Sequence>

      {/* ---- Scene 3: Expert Marketplace (540-960) ---- */}
      <Sequence from={scenes.experts.start} durationInFrames={scenes.experts.duration}>
        <AbsoluteFill style={{ opacity: sceneFade(scenes.experts.start, scenes.experts.duration) }}>
          <ExpertMarketplaceScene />
        </AbsoluteFill>
      </Sequence>

      {/* ---- Scene 4: Unified Message (960-1350) ---- */}
      <Sequence from={scenes.unified.start} durationInFrames={scenes.unified.duration}>
        <AbsoluteFill style={{ opacity: sceneFade(scenes.unified.start, scenes.unified.duration) }}>
          <UnifiedMessageScene />
        </AbsoluteFill>
      </Sequence>

      {/* ---- Transition flashes ---- */}
      <TransitionFlash startFrame={scenes.templates.start} duration={12} color="rgba(59,130,246,0.3)" />
      <TransitionFlash startFrame={scenes.experts.start} duration={12} color="rgba(34,197,94,0.3)" />
      <TransitionFlash startFrame={scenes.unified.start} duration={14} color="rgba(139,92,246,0.35)" />
    </AbsoluteFill>
  );
};

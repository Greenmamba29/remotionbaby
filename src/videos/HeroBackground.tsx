import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";
import "../style.css";

const TOTAL_FRAMES = 450;
const TWO_PI = 2 * Math.PI;

// ---------------------------------------------------------------------------
// Helper: periodic value that loops perfectly over TOTAL_FRAMES
// ---------------------------------------------------------------------------
const loop = (frame: number, phase = 0): number =>
  Math.sin((frame / TOTAL_FRAMES) * TWO_PI + phase);

const loopCos = (frame: number, phase = 0): number =>
  Math.cos((frame / TOTAL_FRAMES) * TWO_PI + phase);

// ---------------------------------------------------------------------------
// 1. Floating Glass Panels
// ---------------------------------------------------------------------------
interface GlassPanelData {
  width: number;
  height: number;
  baseX: number;
  baseY: number;
  ampX: number;
  ampY: number;
  phase: number;
  rotate: number;
  innerLines: number;
}

const GLASS_PANELS: GlassPanelData[] = [
  {
    width: 260,
    height: 180,
    baseX: 200,
    baseY: 250,
    ampX: 90,
    ampY: 45,
    phase: 0,
    rotate: -4,
    innerLines: 4,
  },
  {
    width: 220,
    height: 150,
    baseX: 1400,
    baseY: 400,
    ampX: 70,
    ampY: 55,
    phase: Math.PI * 0.6,
    rotate: 3,
    innerLines: 3,
  },
  {
    width: 180,
    height: 220,
    baseX: 900,
    baseY: 650,
    ampX: 110,
    ampY: 35,
    phase: Math.PI * 1.2,
    rotate: -2,
    innerLines: 5,
  },
  {
    width: 200,
    height: 130,
    baseX: 500,
    baseY: 750,
    ampX: 60,
    ampY: 50,
    phase: Math.PI * 1.8,
    rotate: 5,
    innerLines: 3,
  },
];

const FloatingGlassPanel: React.FC<{
  panel: GlassPanelData;
  frame: number;
}> = ({ panel, frame }) => {
  const x = panel.baseX + loop(frame, panel.phase) * panel.ampX;
  const y = panel.baseY + loopCos(frame, panel.phase) * panel.ampY;
  const rot =
    panel.rotate + loop(frame, panel.phase + Math.PI * 0.5) * 2;

  const innerLineElements: React.ReactNode[] = [];
  for (let i = 0; i < panel.innerLines; i++) {
    const lineY = 28 + i * ((panel.height - 56) / (panel.innerLines - 1 || 1));
    const lineWidth =
      panel.width * (0.4 + 0.3 * ((i % 2 === 0) ? 1 : 0.6));
    innerLineElements.push(
      <div
        key={i}
        style={{
          position: "absolute",
          left: 20,
          top: lineY,
          width: lineWidth,
          height: 3,
          borderRadius: 2,
          background: "rgba(255, 255, 255, 0.15)",
        }}
      />,
    );
  }

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: panel.width,
        height: panel.height,
        borderRadius: 16,
        border: "1px solid rgba(255, 255, 255, 0.1)",
        background: "rgba(255, 255, 255, 0.04)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        boxShadow:
          "0 4px 24px rgba(0, 0, 0, 0.15), inset 0 1px 0 rgba(255,255,255,0.06)",
        opacity: 0.15,
        transform: `rotate(${rot}deg)`,
      }}
    >
      {/* Title bar placeholder */}
      <div
        style={{
          position: "absolute",
          left: 14,
          top: 12,
          display: "flex",
          gap: 5,
        }}
      >
        {[0, 1, 2].map((d) => (
          <div
            key={d}
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "rgba(255, 255, 255, 0.25)",
            }}
          />
        ))}
      </div>
      {innerLineElements}
    </div>
  );
};

// ---------------------------------------------------------------------------
// 2. Glowing Line / Graph (SVG polyline)
// ---------------------------------------------------------------------------
const GRAPH_POINTS = 12;
const GRAPH_WIDTH = 1400;
const GRAPH_LEFT = 260;
const GRAPH_TOP = 480;
const GRAPH_HEIGHT = 160;

const buildPolyline = (frame: number): string => {
  const points: string[] = [];
  for (let i = 0; i <= GRAPH_POINTS; i++) {
    const t = i / GRAPH_POINTS;
    const x = GRAPH_LEFT + t * GRAPH_WIDTH;
    // Use sin with a small per-point phase so the line undulates
    const y =
      GRAPH_TOP +
      Math.sin(t * Math.PI * 3 + (frame / TOTAL_FRAMES) * TWO_PI) *
        (GRAPH_HEIGHT * 0.35) +
      Math.cos(t * Math.PI * 1.5 + (frame / TOTAL_FRAMES) * TWO_PI * 0.7) *
        (GRAPH_HEIGHT * 0.2);
    points.push(`${x},${y}`);
  }
  return points.join(" ");
};

const GlowingGraph: React.FC<{ frame: number }> = ({ frame }) => {
  const totalLength = 2400; // approximate path length
  // Draw in first half (0-225), hold briefly, fade out second half (225-450)
  const drawProgress = interpolate(frame, [0, 200], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [250, 440], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Fade in at start for seamless loop (frame 0 matches frame 450 = faded out)
  const fadeIn = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const dashOffset = totalLength * (1 - drawProgress);
  const opacity = 0.3 * fadeIn * fadeOut;

  return (
    <svg
      width="1920"
      height="1080"
      viewBox="0 0 1920 1080"
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <defs>
        <filter id="glowLine" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <polyline
        points={buildPolyline(frame)}
        fill="none"
        stroke="#8b5cf6"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={totalLength}
        strokeDashoffset={dashOffset}
        filter="url(#glowLine)"
        opacity={opacity}
      />
    </svg>
  );
};

// ---------------------------------------------------------------------------
// 3. Floating Icon Dots
// ---------------------------------------------------------------------------
interface DotData {
  cx: number;
  cy: number;
  r: number;
  color: string;
  phase: number;
  ampY: number;
  opacity: number;
}

const DOTS: DotData[] = [
  { cx: 320, cy: 180, r: 12, color: "#8b5cf6", phase: 0, ampY: 18, opacity: 0.16 },
  { cx: 1580, cy: 260, r: 18, color: "#a78bfa", phase: 1.2, ampY: 22, opacity: 0.12 },
  { cx: 740, cy: 860, r: 10, color: "#7c3aed", phase: 2.4, ampY: 15, opacity: 0.18 },
  { cx: 1200, cy: 140, r: 22, color: "#6d28d9", phase: 3.6, ampY: 25, opacity: 0.1 },
  { cx: 160, cy: 620, r: 14, color: "#c4b5fd", phase: 4.8, ampY: 20, opacity: 0.14 },
  { cx: 1700, cy: 780, r: 16, color: "#9333ea", phase: 5.5, ampY: 17, opacity: 0.13 },
];

const FloatingDots: React.FC<{ frame: number }> = ({ frame }) => (
  <svg
    width="1920"
    height="1080"
    viewBox="0 0 1920 1080"
    style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
  >
    <defs>
      <filter id="dotGlow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="4" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    {DOTS.map((dot, i) => {
      const y = dot.cy + loop(frame, dot.phase) * dot.ampY;
      return (
        <circle
          key={i}
          cx={dot.cx}
          cy={y}
          r={dot.r}
          fill={dot.color}
          opacity={dot.opacity}
          filter="url(#dotGlow)"
        />
      );
    })}
  </svg>
);

// ---------------------------------------------------------------------------
// 4. Subtle Light Sweep
// ---------------------------------------------------------------------------
const LightSweep: React.FC<{ frame: number }> = ({ frame }) => {
  // Sweep from -600 to 2520 and back using periodic cosine
  const sweepX = interpolate(
    loopCos(frame),
    [-1, 1],
    [-600, 2520],
  );

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -200,
          left: sweepX,
          width: 500,
          height: 1480,
          background:
            "linear-gradient(135deg, rgba(139, 92, 246, 0.06) 0%, rgba(255,255,255,0.04) 50%, transparent 100%)",
          transform: "rotate(15deg)",
          filter: "blur(60px)",
        }}
      />
    </div>
  );
};

// ---------------------------------------------------------------------------
// 5. Circuit-pattern grid overlay
// ---------------------------------------------------------------------------
const CircuitGrid: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      opacity: 0.035,
      backgroundImage: [
        "linear-gradient(rgba(139, 92, 246, 0.25) 1px, transparent 1px)",
        "linear-gradient(90deg, rgba(139, 92, 246, 0.25) 1px, transparent 1px)",
      ].join(", "),
      backgroundSize: "80px 80px",
      pointerEvents: "none",
    }}
  >
    {/* Small accent nodes at some grid intersections */}
    {[
      [240, 160],
      [560, 480],
      [880, 320],
      [1200, 640],
      [1520, 240],
      [400, 800],
      [1040, 880],
      [1680, 560],
    ].map(([x, y], i) => (
      <div
        key={i}
        style={{
          position: "absolute",
          left: x,
          top: y,
          width: 4,
          height: 4,
          borderRadius: "50%",
          background: "rgba(139, 92, 246, 0.4)",
        }}
      />
    ))}
  </div>
);

// ---------------------------------------------------------------------------
// Main Component
// ---------------------------------------------------------------------------
export const HeroBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(145deg, #0f0a1e 0%, #1a1145 55%, #0f0a1e 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Circuit-pattern grid */}
      <CircuitGrid />

      {/* Light sweep */}
      <LightSweep frame={frame} />

      {/* Floating glass panels */}
      {GLASS_PANELS.map((panel, i) => (
        <FloatingGlassPanel key={i} panel={panel} frame={frame} />
      ))}

      {/* Glowing graph line */}
      <GlowingGraph frame={frame} />

      {/* Floating icon dots */}
      <FloatingDots frame={frame} />
    </AbsoluteFill>
  );
};

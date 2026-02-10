import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { spring, useVideoConfig } from "remotion";

interface GlassPanelProps {
  children: React.ReactNode;
  className?: string;
  enterFrom?: "left" | "right" | "top" | "bottom" | "none";
  delay?: number;
  blur?: number;
  opacity?: number;
  style?: React.CSSProperties;
}

export const GlassPanel: React.FC<GlassPanelProps> = ({
  children,
  className = "",
  enterFrom = "none",
  delay = 0,
  blur = 10,
  opacity = 0.15,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 15, stiffness: 80 },
  });

  const directions: Record<string, { x: number; y: number }> = {
    left: { x: -120, y: 0 },
    right: { x: 120, y: 0 },
    top: { x: 0, y: -80 },
    bottom: { x: 0, y: 80 },
    none: { x: 0, y: 0 },
  };

  const dir = directions[enterFrom];
  const translateX = enterFrom !== "none" ? interpolate(progress, [0, 1], [dir.x, 0]) : 0;
  const translateY = enterFrom !== "none" ? interpolate(progress, [0, 1], [dir.y, 0]) : 0;
  const opacityAnim = enterFrom !== "none" ? progress : 1;

  return (
    <div
      className={`rounded-2xl border border-white/20 ${className}`}
      style={{
        background: `rgba(255, 255, 255, ${opacity})`,
        backdropFilter: `blur(${blur}px)`,
        WebkitBackdropFilter: `blur(${blur}px)`,
        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)",
        transform: `translate(${translateX}px, ${translateY}px)`,
        opacity: opacityAnim,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

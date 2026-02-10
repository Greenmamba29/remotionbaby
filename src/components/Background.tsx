import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

interface BackgroundProps {
  variant?: "dark" | "light" | "gradient" | "cyber" | "neutral";
  animated?: boolean;
}

export const Background: React.FC<BackgroundProps> = ({
  variant = "dark",
  animated = true,
}) => {
  const frame = useCurrentFrame();
  const offset = animated ? Math.sin(frame * 0.01) * 5 : 0;

  const gradients: Record<string, string> = {
    dark: `linear-gradient(${135 + offset}deg, #0f0a1e, #1a1145, #0d0b2e)`,
    light: `linear-gradient(${135 + offset}deg, #f0f4ff, #e8eeff, #f5f3ff)`,
    gradient: `linear-gradient(${135 + offset}deg, #1e1b4b, #312e81, #4c1d95)`,
    cyber: `linear-gradient(${135 + offset}deg, #000000, #0a0a2e, #000814)`,
    neutral: `linear-gradient(${135 + offset}deg, #f8fafc, #eef2ff, #f1f5f9)`,
  };

  return (
    <AbsoluteFill
      style={{
        background: gradients[variant],
      }}
    >
      {/* Subtle grid pattern */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.03,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
    </AbsoluteFill>
  );
};

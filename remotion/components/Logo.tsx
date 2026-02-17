import React from "react";
import { interpolate, useCurrentFrame, spring, useVideoConfig } from "remotion";

interface LogoProps {
  size?: number;
  delay?: number;
  withGlow?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  size = 80,
  delay = 0,
  withGlow = false,
  className = "",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, stiffness: 80 },
  });

  const glowScale = withGlow
    ? interpolate(
        Math.sin((frame - delay) * 0.05),
        [-1, 1],
        [1, 1.15]
      )
    : 1;

  return (
    <div
      className={`flex items-center gap-4 ${className}`}
      style={{
        opacity: progress,
        transform: `scale(${interpolate(progress, [0, 1], [0.8, 1])})`,
      }}
    >
      <div
        style={{
          width: size,
          height: size,
          borderRadius: size * 0.2,
          background: "linear-gradient(135deg, #6366f1, #8b5cf6, #a78bfa)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${glowScale})`,
          boxShadow: withGlow
            ? `0 0 ${30 * glowScale}px rgba(139, 92, 246, 0.6)`
            : "0 4px 20px rgba(0,0,0,0.3)",
        }}
      >
        <span
          style={{
            color: "white",
            fontSize: size * 0.45,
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
          fontSize: size * 0.4,
          fontWeight: 700,
          fontFamily: "Inter, sans-serif",
          letterSpacing: "-0.02em",
        }}
      >
        DiscoverMake
      </span>
    </div>
  );
};

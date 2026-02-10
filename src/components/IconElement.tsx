import React from "react";
import { spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";

interface IconElementProps {
  emoji: string;
  size?: number;
  delay?: number;
  className?: string;
  withBounce?: boolean;
}

export const IconElement: React.FC<IconElementProps> = ({
  emoji,
  size = 64,
  delay = 0,
  className = "",
  withBounce = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 10, stiffness: 120 },
  });

  const bounce = withBounce
    ? Math.sin((frame - delay) * 0.08) * 3
    : 0;

  return (
    <span
      className={className}
      style={{
        fontSize: size,
        display: "inline-block",
        opacity: progress,
        transform: `scale(${interpolate(progress, [0, 1], [0.3, 1])}) translateY(${bounce}px)`,
      }}
    >
      {emoji}
    </span>
  );
};

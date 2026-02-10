import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";

interface TransitionFlashProps {
  startFrame: number;
  duration?: number;
  color?: string;
}

export const TransitionFlash: React.FC<TransitionFlashProps> = ({
  startFrame,
  duration = 10,
  color = "white",
}) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(
    frame,
    [startFrame, startFrame + duration / 2, startFrame + duration],
    [0, 0.8, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: color,
        opacity,
        pointerEvents: "none",
      }}
    />
  );
};

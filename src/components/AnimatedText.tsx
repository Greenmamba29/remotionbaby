import React from "react";
import { interpolate, useCurrentFrame, spring, useVideoConfig } from "remotion";

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  type?: "fade" | "slideUp" | "scaleUp" | "typewriter" | "bounce";
  style?: React.CSSProperties;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  className = "",
  delay = 0,
  type = "fade",
  style = {},
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  if (type === "typewriter") {
    const charsToShow = Math.floor(
      interpolate(frame - delay, [0, text.length * 2], [0, text.length], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    );
    return (
      <span className={className} style={style}>
        {text.substring(0, charsToShow)}
        {charsToShow < text.length && (
          <span style={{ opacity: frame % 10 < 5 ? 1 : 0 }}>|</span>
        )}
      </span>
    );
  }

  const styles: Record<string, React.CSSProperties> = {
    fade: {
      opacity: progress,
    },
    slideUp: {
      opacity: progress,
      transform: `translateY(${interpolate(progress, [0, 1], [40, 0])}px)`,
    },
    scaleUp: {
      opacity: progress,
      transform: `scale(${interpolate(progress, [0, 1], [0.8, 1])})`,
    },
    bounce: {
      opacity: progress,
      transform: `scale(${interpolate(progress, [0, 1], [0.5, 1])})`,
    },
  };

  return (
    <span className={className} style={{ ...styles[type], ...style }}>
      {text}
    </span>
  );
};

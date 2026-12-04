import '../style.css';
import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Sequence,
} from 'remotion';
import { GlassPanel } from '../components/GlassPanel';
import { AnimatedText } from '../components/AnimatedText';
import { Logo } from '../components/Logo';
import { Background } from '../components/Background';
import { IconElement } from '../components/IconElement';
import { TransitionFlash } from '../components/TransitionFlash';

/* ------------------------------------------------------------------ */
/*  Constants                                                          */
/* ------------------------------------------------------------------ */
const BRAND_PURPLE = '#8b5cf6';
const BRAND_INDIGO = '#6366f1';
const DARK_TEXT = '#1e1b4b';
const CROSSFADE = 15;

/* ------------------------------------------------------------------ */
/*  Helper: cross-fade opacity for scene edges                         */
/* ------------------------------------------------------------------ */
const useCrossFade = (
  frame: number,
  sceneDuration: number,
  fadeIn = CROSSFADE,
  fadeOut = CROSSFADE,
) => {
  // A zero-length fade means "no fade": interpolate() throws on a [0, 0] range,
  // which crashed the opening scene (it passes fadeIn = 0).
  const inOpacity =
    fadeIn > 0
      ? interpolate(frame, [0, fadeIn], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 1;
  const outOpacity =
    fadeOut > 0
      ? interpolate(frame, [sceneDuration - fadeOut, sceneDuration], [1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 1;
  return Math.min(inOpacity, outOpacity);
};

/* ------------------------------------------------------------------ */
/*  Scene 1 — Identify Problem  (frames 0-180)                        */
/* ------------------------------------------------------------------ */
const IdentifyProblemScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const DURATION = 195; // extra frames for crossfade overlap

  const sceneOpacity = useCrossFade(frame, DURATION, 0, CROSSFADE);

  /* Avatar slides in from left */
  const avatarSlide = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 70 },
  });
  const avatarX = interpolate(avatarSlide, [0, 1], [-300, 0]);

  /* Speech bubble pops up */
  const bubbleSpring = spring({
    frame: frame - 20,
    fps,
    config: { damping: 12, stiffness: 90 },
  });
  const bubbleScale = interpolate(bubbleSpring, [0, 1], [0.3, 1]);

  /* Loading spinner rotation */
  const spinnerRotation = frame * 6;
  const spinnerOpacity = interpolate(frame, [50, 70], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  /* Bottom text fade in */
  const bottomTextOpacity = interpolate(frame, [80, 110], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bottomTextY = interpolate(frame, [80, 110], [30, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        opacity: sceneOpacity,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 60,
          position: 'relative',
        }}
      >
        {/* Character avatar — purple gradient circle with "A" */}
        <div
          style={{
            transform: `translateX(${avatarX}px)`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <div
            style={{
              width: 160,
              height: 160,
              borderRadius: '50%',
              background: `linear-gradient(135deg, ${BRAND_PURPLE}, ${BRAND_INDIGO})`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: `0 8px 40px rgba(139, 92, 246, 0.35)`,
            }}
          >
            <span
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 800,
                fontSize: 72,
                color: 'white',
              }}
            >
              A
            </span>
          </div>
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 700,
              fontSize: 22,
              color: DARK_TEXT,
            }}
          >
            Meet Alex
          </span>
        </div>

        {/* Speech bubble */}
        <div
          style={{
            transform: `scale(${bubbleScale})`,
            opacity: bubbleSpring,
            transformOrigin: 'left center',
          }}
        >
          <GlassPanel
            enterFrom="none"
            blur={14}
            opacity={0.2}
            style={{
              padding: '36px 44px',
              maxWidth: 560,
              position: 'relative',
              borderColor: 'rgba(139, 92, 246, 0.2)',
            }}
          >
            {/* Bubble tail */}
            <div
              style={{
                position: 'absolute',
                left: -18,
                top: '50%',
                transform: 'translateY(-50%)',
                width: 0,
                height: 0,
                borderTop: '16px solid transparent',
                borderBottom: '16px solid transparent',
                borderRight: '20px solid rgba(255,255,255,0.2)',
              }}
            />
            <span
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 600,
                fontSize: 26,
                color: DARK_TEXT,
                lineHeight: 1.5,
              }}
            >
              &ldquo;I need to build an app fast,
              <br />
              but resources are limited.&rdquo;
            </span>
          </GlassPanel>
        </div>
      </div>

      {/* Loading spinner icon */}
      <div
        style={{
          position: 'absolute',
          top: 160,
          right: 260,
          opacity: spinnerOpacity,
        }}
      >
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: '50%',
            border: `4px solid rgba(139, 92, 246, 0.2)`,
            borderTopColor: BRAND_PURPLE,
            transform: `rotate(${spinnerRotation}deg)`,
          }}
        />
      </div>

      {/* Bottom text */}
      <div
        style={{
          position: 'absolute',
          bottom: 160,
          opacity: bottomTextOpacity,
          transform: `translateY(${bottomTextY}px)`,
          textAlign: 'center',
        }}
      >
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 500,
            fontSize: 30,
            color: '#64748b',
            letterSpacing: '-0.01em',
          }}
        >
          Building software is slow and expensive...
        </span>
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  Scene 2 — Introduce Solution  (frames 180-300)                     */
/* ------------------------------------------------------------------ */

/* Small sparkle star */
const Sparkle: React.FC<{
  x: number;
  y: number;
  size: number;
  delay: number;
}> = ({ x, y, size, delay }) => {
  const frame = useCurrentFrame();
  const t = Math.max(frame - delay, 0);

  const sparkleOpacity = interpolate(t, [0, 8, 20, 35], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const sparkleScale = interpolate(t, [0, 10, 35], [0.2, 1.2, 0.4], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rotation = t * 4;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        opacity: sparkleOpacity,
        transform: `scale(${sparkleScale}) rotate(${rotation}deg)`,
        pointerEvents: 'none',
      }}
    >
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2L14.09 8.26L20.18 8.64L15.54 12.74L16.91 19.02L12 15.77L7.09 19.02L8.46 12.74L3.82 8.64L9.91 8.26L12 2Z"
          fill={BRAND_PURPLE}
        />
      </svg>
    </div>
  );
};

const IntroduceSolutionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const DURATION = 135;

  const sceneOpacity = useCrossFade(frame, DURATION);

  /* Title spring bounce */
  const titleSpring = spring({
    frame: frame - 5,
    fps,
    config: { damping: 10, stiffness: 90 },
  });
  const titleScale = interpolate(titleSpring, [0, 1], [0.6, 1]);

  /* Logo bounce in */
  const logoSpring = spring({
    frame: frame - 20,
    fps,
    config: { damping: 10, stiffness: 100 },
  });
  const logoScale = interpolate(logoSpring, [0, 1], [0, 1]);

  /* Browser window appearance */
  const browserSpring = spring({
    frame: frame - 40,
    fps,
    config: { damping: 14, stiffness: 70 },
  });
  const browserY = interpolate(browserSpring, [0, 1], [80, 0]);

  /* Glow pulse around browser */
  const glowPulse = interpolate(
    Math.sin((frame - 40) * 0.06),
    [-1, 1],
    [0.3, 0.7],
  );

  /* Sparkle data */
  const sparkles = [
    { x: 320, y: 100, size: 28, delay: 8 },
    { x: 1500, y: 120, size: 22, delay: 14 },
    { x: 600, y: 80, size: 18, delay: 20 },
    { x: 1300, y: 160, size: 24, delay: 26 },
    { x: 400, y: 200, size: 16, delay: 32 },
    { x: 1100, y: 90, size: 20, delay: 38 },
    { x: 800, y: 140, size: 26, delay: 12 },
    { x: 950, y: 60, size: 20, delay: 44 },
  ];

  return (
    <AbsoluteFill
      style={{
        opacity: sceneOpacity,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Sparkles layer */}
      {sparkles.map((s, i) => (
        <Sparkle key={i} {...s} />
      ))}

      {/* Title */}
      <div
        style={{
          transform: `scale(${titleScale})`,
          opacity: titleSpring,
          marginBottom: 20,
          textAlign: 'center',
        }}
      >
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 900,
            fontSize: 64,
            color: DARK_TEXT,
          }}
        >
          DiscoverMake to the Rescue!
        </span>
      </div>

      {/* Logo */}
      <div
        style={{
          transform: `scale(${logoScale})`,
          opacity: logoSpring,
          marginBottom: 32,
        }}
      >
        <Logo size={60} delay={0} withGlow />
      </div>

      {/* Browser window UI */}
      <div
        style={{
          transform: `translateY(${browserY}px)`,
          opacity: browserSpring,
        }}
      >
        <div
          style={{
            width: 720,
            borderRadius: 16,
            overflow: 'hidden',
            border: '2px solid rgba(139, 92, 246, 0.35)',
            boxShadow: `0 0 ${40 * glowPulse}px rgba(139, 92, 246, ${glowPulse * 0.4}), 0 12px 40px rgba(0,0,0,0.08)`,
            background: 'white',
          }}
        >
          {/* Browser chrome */}
          <div
            style={{
              height: 36,
              background: '#f1f5f9',
              display: 'flex',
              alignItems: 'center',
              padding: '0 14px',
              gap: 8,
              borderBottom: '1px solid #e2e8f0',
            }}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                background: '#ef4444',
              }}
            />
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                background: '#f59e0b',
              }}
            />
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                background: '#22c55e',
              }}
            />
            <div
              style={{
                flex: 1,
                height: 20,
                borderRadius: 6,
                background: 'white',
                marginLeft: 12,
                display: 'flex',
                alignItems: 'center',
                paddingLeft: 10,
              }}
            >
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 11,
                  color: '#94a3b8',
                }}
              >
                discovermake.com/dashboard
              </span>
            </div>
          </div>
          {/* Dashboard content blocks */}
          <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
            {/* Top bar */}
            <div
              style={{
                height: 16,
                width: '45%',
                borderRadius: 4,
                background: BRAND_PURPLE,
                opacity: 0.7,
              }}
            />
            <div style={{ display: 'flex', gap: 12 }}>
              <div
                style={{
                  flex: 2,
                  height: 80,
                  borderRadius: 10,
                  background: 'linear-gradient(135deg, #ede9fe, #e0e7ff)',
                }}
              />
              <div
                style={{
                  flex: 1,
                  height: 80,
                  borderRadius: 10,
                  background: 'linear-gradient(135deg, #f0fdf4, #ecfdf5)',
                }}
              />
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    height: 44,
                    borderRadius: 8,
                    background:
                      i === 2
                        ? `linear-gradient(135deg, ${BRAND_PURPLE}30, ${BRAND_INDIGO}20)`
                        : '#f8fafc',
                    border: '1px solid #e2e8f0',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  Helper: Big numeral that slides in and fades for feature sections   */
/* ------------------------------------------------------------------ */
const BigNumeral: React.FC<{ number: string; delay?: number }> = ({
  number,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const numSpring = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, stiffness: 80 },
  });
  const slideX = interpolate(numSpring, [0, 1], [-120, 0]);
  const numOpacity = interpolate(numSpring, [0, 1], [0, 0.12]);

  return (
    <div
      style={{
        position: 'absolute',
        left: 60,
        top: '50%',
        transform: `translateY(-50%) translateX(${slideX}px)`,
        opacity: numOpacity,
        pointerEvents: 'none',
      }}
    >
      <span
        style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 900,
          fontSize: 400,
          color: BRAND_PURPLE,
          lineHeight: 1,
        }}
      >
        {number}
      </span>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  Scene 3 — Feature 1: Templates  (frames 300-480)                   */
/* ------------------------------------------------------------------ */
const TemplatesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const DURATION = 195;

  const sceneOpacity = useCrossFade(frame, DURATION);

  /* Template grid colors */
  const templateColors = [
    '#8b5cf6',
    '#6366f1',
    '#ec4899',
    '#f59e0b',
    '#10b981',
    '#3b82f6',
  ];

  /* Selected thumbnail index */
  const selectedIdx = 2;

  /* Selection zoom spring — starts at frame 50 */
  const selectSpring = spring({
    frame: frame - 50,
    fps,
    config: { damping: 12, stiffness: 90 },
  });
  const selectedScale = interpolate(selectSpring, [0, 1], [1, 1.25]);

  /* Pulse animation: scale 1 -> 1.05 -> 1 twice after selection */
  const pulseT = Math.max(frame - 80, 0);
  const pulse =
    1 + Math.sin(pulseT * 0.25) * 0.05 * interpolate(selectSpring, [0, 1], [0, 1]);

  /* Text slides in */
  const textSpring = spring({
    frame: frame - 70,
    fps,
    config: { damping: 14, stiffness: 80 },
  });
  const textX = interpolate(textSpring, [0, 1], [60, 0]);

  return (
    <AbsoluteFill
      style={{
        opacity: sceneOpacity,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <BigNumeral number="1" />

      {/* Title */}
      <AnimatedText
        text="Ready-Made Templates"
        type="scaleUp"
        delay={5}
        style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 800,
          fontSize: 54,
          color: DARK_TEXT,
          marginBottom: 48,
          display: 'block',
        }}
      />

      {/* Template grid: 3x2 */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 180px)',
          gap: 20,
          marginBottom: 40,
        }}
      >
        {templateColors.map((color, i) => {
          const isSelected = i === selectedIdx;
          const delay = 10 + i * 6;
          const entrySpring = spring({
            frame: frame - delay,
            fps,
            config: { damping: 12, stiffness: 100 },
          });
          const itemScale = isSelected ? selectedScale * pulse : 1;
          const itemOpacity = entrySpring;

          return (
            <div
              key={i}
              style={{
                width: 180,
                height: 120,
                borderRadius: 14,
                background: color,
                opacity: itemOpacity,
                transform: `scale(${interpolate(entrySpring, [0, 1], [0.6, 1]) * itemScale})`,
                border: isSelected
                  ? `3px solid #f59e0b`
                  : '2px solid rgba(255,255,255,0.3)',
                boxShadow: isSelected
                  ? `0 0 24px rgba(245, 158, 11, 0.4), 0 8px 24px rgba(0,0,0,0.12)`
                  : '0 4px 12px rgba(0,0,0,0.08)',
                position: 'relative',
                zIndex: isSelected ? 10 : 1,
              }}
            >
              {/* Fake template lines */}
              <div style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div
                  style={{
                    height: 6,
                    width: '60%',
                    borderRadius: 3,
                    background: 'rgba(255,255,255,0.4)',
                  }}
                />
                <div
                  style={{
                    height: 6,
                    width: '80%',
                    borderRadius: 3,
                    background: 'rgba(255,255,255,0.25)',
                  }}
                />
                <div
                  style={{
                    height: 6,
                    width: '45%',
                    borderRadius: 3,
                    background: 'rgba(255,255,255,0.25)',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Description text */}
      <div
        style={{
          opacity: textSpring,
          transform: `translateX(${textX}px)`,
        }}
      >
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 600,
            fontSize: 28,
            color: '#475569',
          }}
        >
          Choose from 100+ app and web templates
        </span>
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  Scene 4 — Feature 2: Expert Marketplace  (frames 480-660)          */
/* ------------------------------------------------------------------ */
const ExpertMarketplaceScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const DURATION = 195;

  const sceneOpacity = useCrossFade(frame, DURATION);

  /* Profile data */
  const profiles = [
    { initial: 'JK', color: '#8b5cf6' },
    { initial: 'SR', color: '#ec4899' },
    { initial: 'MT', color: '#3b82f6' },
    { initial: 'AL', color: '#10b981' },
    { initial: 'DN', color: '#f59e0b' },
  ];

  /* Text slide in */
  const textSpring = spring({
    frame: frame - 80,
    fps,
    config: { damping: 14, stiffness: 80 },
  });
  const textY = interpolate(textSpring, [0, 1], [40, 0]);

  return (
    <AbsoluteFill
      style={{
        opacity: sceneOpacity,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <BigNumeral number="2" />

      {/* Title */}
      <AnimatedText
        text="Expert Marketplace"
        type="scaleUp"
        delay={5}
        style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 800,
          fontSize: 54,
          color: DARK_TEXT,
          marginBottom: 56,
          display: 'block',
        }}
      />

      {/* Profile icons row */}
      <div style={{ display: 'flex', gap: 40, marginBottom: 48 }}>
        {profiles.map((profile, i) => {
          /* Fade in one by one */
          const entryDelay = 15 + i * 14;
          const entryOpacity = interpolate(
            frame,
            [entryDelay, entryDelay + 15],
            [0, 1],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
          );
          const entryScale = interpolate(
            frame,
            [entryDelay, entryDelay + 15],
            [0.5, 1],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
          );

          /* Slight floating effect */
          const floatY =
            Math.sin((frame + i * 20) * 0.06) * 6 * entryOpacity;

          /* Chat bubble on 3rd profile */
          const hasChatBubble = i === 2;
          const chatOpacity = interpolate(frame, [70, 85], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });

          return (
            <div
              key={i}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 10,
                opacity: entryOpacity,
                transform: `scale(${entryScale}) translateY(${floatY}px)`,
                position: 'relative',
              }}
            >
              <div
                style={{
                  width: 100,
                  height: 100,
                  borderRadius: '50%',
                  background: `linear-gradient(135deg, ${profile.color}, ${profile.color}cc)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: `0 6px 24px ${profile.color}40`,
                }}
              >
                <span
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 700,
                    fontSize: 32,
                    color: 'white',
                  }}
                >
                  {profile.initial}
                </span>
              </div>

              {/* Chat bubble icon on selected profile */}
              {hasChatBubble && (
                <div
                  style={{
                    position: 'absolute',
                    top: -16,
                    right: -12,
                    opacity: chatOpacity,
                    background: BRAND_PURPLE,
                    borderRadius: 10,
                    padding: '4px 10px',
                    boxShadow: `0 4px 12px rgba(139,92,246,0.3)`,
                  }}
                >
                  <span style={{ fontSize: 18 }}>💬</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Description text */}
      <div
        style={{
          opacity: textSpring,
          transform: `translateY(${textY}px)`,
        }}
      >
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 600,
            fontSize: 28,
            color: '#475569',
          }}
        >
          Hire vetted developers &amp; designers on-demand
        </span>
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  Scene 5 — Feature 3: Bug Bounty & Community  (frames 660-810)      */
/* ------------------------------------------------------------------ */
const BugBountyScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const DURATION = 165;

  const sceneOpacity = useCrossFade(frame, DURATION);

  /* Shield icon spring */
  const shieldSpring = spring({
    frame: frame - 10,
    fps,
    config: { damping: 12, stiffness: 90 },
  });

  /* Bug icon appears */
  const bugSpring = spring({
    frame: frame - 30,
    fps,
    config: { damping: 14, stiffness: 80 },
  });
  const bugScale = interpolate(bugSpring, [0, 1], [0, 1]);

  /* "FIXED" stamp comes down with satisfying bounce */
  const stampSpring = spring({
    frame: frame - 65,
    fps,
    config: { damping: 8, stiffness: 120 },
  });
  const stampY = interpolate(stampSpring, [0, 1], [-200, 0]);
  const stampScale = interpolate(stampSpring, [0, 1], [1.8, 1]);
  const stampRotation = interpolate(stampSpring, [0, 1], [-15, -8]);

  /* Text slide */
  const textSpring = spring({
    frame: frame - 85,
    fps,
    config: { damping: 14, stiffness: 80 },
  });
  const textY = interpolate(textSpring, [0, 1], [40, 0]);

  return (
    <AbsoluteFill
      style={{
        opacity: sceneOpacity,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <BigNumeral number="3" />

      {/* Title */}
      <AnimatedText
        text="Secure & Evolve"
        type="scaleUp"
        delay={5}
        style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 800,
          fontSize: 54,
          color: DARK_TEXT,
          marginBottom: 48,
          display: 'block',
        }}
      />

      {/* Icons row: Shield + Bug with FIXED stamp */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 80, marginBottom: 48 }}>
        {/* Shield icon */}
        <div
          style={{
            opacity: shieldSpring,
            transform: `scale(${interpolate(shieldSpring, [0, 1], [0.4, 1])})`,
          }}
        >
          <IconElement emoji="🛡️" size={96} delay={0} />
        </div>

        {/* Bug icon with FIXED stamp overlay */}
        <div style={{ position: 'relative' }}>
          <div
            style={{
              transform: `scale(${bugScale})`,
              opacity: bugSpring,
            }}
          >
            <IconElement emoji="🐛" size={96} delay={0} />
          </div>

          {/* FIXED stamp */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: `translate(-50%, -50%) translateY(${stampY}px) scale(${stampScale}) rotate(${stampRotation}deg)`,
              opacity: stampSpring,
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                border: `4px solid #22c55e`,
                borderRadius: 8,
                padding: '6px 18px',
                background: 'rgba(255,255,255,0.95)',
                boxShadow: '0 4px 16px rgba(34, 197, 94, 0.25)',
              }}
            >
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 900,
                  fontSize: 28,
                  color: '#22c55e',
                  letterSpacing: '0.08em',
                }}
              >
                FIXED
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Description */}
      <div
        style={{
          opacity: textSpring,
          transform: `translateY(${textY}px)`,
        }}
      >
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 600,
            fontSize: 28,
            color: '#475569',
          }}
        >
          Crowdsourced bug bounties for continuous improvement
        </span>
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  Scene 6 — How It Works Summary  (frames 810-1020)                  */
/* ------------------------------------------------------------------ */
const HowItWorksScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const DURATION = 225;

  const sceneOpacity = useCrossFade(frame, DURATION);

  /* Three step icons with pop-in delays */
  const steps = [
    { emoji: '📋', label: 'Pick a template', delay: 10 },
    { emoji: '⚙️', label: 'Customize', delay: 35 },
    { emoji: '🚀', label: 'Launch!', delay: 60 },
  ];

  /* Connecting line progress */
  const lineProgress = interpolate(frame, [30, 100], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  /* Bottom text */
  const textSpring = spring({
    frame: frame - 80,
    fps,
    config: { damping: 14, stiffness: 80 },
  });

  return (
    <AbsoluteFill
      style={{
        opacity: sceneOpacity,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Title */}
      <AnimatedText
        text="How It Works"
        type="slideUp"
        delay={0}
        style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 800,
          fontSize: 54,
          color: DARK_TEXT,
          marginBottom: 72,
          display: 'block',
        }}
      />

      {/* Steps row with connecting line */}
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 120 }}>
        {/* Connecting line behind icons */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: 70,
            right: 70,
            height: 4,
            background: '#e2e8f0',
            borderRadius: 2,
            transform: 'translateY(-50%)',
            zIndex: 0,
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${lineProgress * 100}%`,
              background: `linear-gradient(90deg, ${BRAND_PURPLE}, ${BRAND_INDIGO})`,
              borderRadius: 2,
            }}
          />
        </div>

        {steps.map((step, i) => {
          const popSpring = spring({
            frame: frame - step.delay,
            fps,
            config: { damping: 10, stiffness: 110 },
          });
          const popScale = interpolate(popSpring, [0, 1], [0, 1]);

          return (
            <div
              key={i}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 16,
                zIndex: 1,
                opacity: popSpring,
                transform: `scale(${popScale})`,
              }}
            >
              <div
                style={{
                  width: 110,
                  height: 110,
                  borderRadius: '50%',
                  background: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: `0 8px 30px rgba(139, 92, 246, 0.15)`,
                  border: `3px solid ${BRAND_PURPLE}30`,
                }}
              >
                <span style={{ fontSize: 52 }}>{step.emoji}</span>
              </div>
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 700,
                  fontSize: 22,
                  color: DARK_TEXT,
                }}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Flow text */}
      <div
        style={{
          marginTop: 56,
          opacity: textSpring,
        }}
      >
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 600,
            fontSize: 30,
            color: '#475569',
          }}
        >
          Pick a template → Customize → Launch!
        </span>
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  Scene 7 — Trust / Social Proof  (frames 1020-1260)                 */
/* ------------------------------------------------------------------ */
const TrustScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const DURATION = 255;

  const sceneOpacity = useCrossFade(frame, DURATION);

  /* Title spring */
  const titleSpring = spring({
    frame: frame - 5,
    fps,
    config: { damping: 12, stiffness: 80 },
  });

  /* Five stars appearing one by one */
  const starCount = 5;
  const starDelay = 18;

  /* Credibility text */
  const credSpring = spring({
    frame: frame - 120,
    fps,
    config: { damping: 14, stiffness: 80 },
  });

  return (
    <AbsoluteFill
      style={{
        opacity: sceneOpacity,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Title */}
      <div
        style={{
          opacity: titleSpring,
          transform: `scale(${interpolate(titleSpring, [0, 1], [0.8, 1])})`,
          marginBottom: 56,
          textAlign: 'center',
        }}
      >
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 900,
            fontSize: 60,
            color: DARK_TEXT,
          }}
        >
          Trusted by 500+ startups
        </span>
      </div>

      {/* Stars row */}
      <div style={{ display: 'flex', gap: 24, marginBottom: 56 }}>
        {Array.from({ length: starCount }).map((_, i) => {
          const delay = 25 + i * starDelay;
          const starSpring = spring({
            frame: frame - delay,
            fps,
            config: { damping: 8, stiffness: 120 },
          });
          const starScale = interpolate(starSpring, [0, 1], [0, 1]);

          /* Sparkle flash when star appears */
          const sparkleOpacity = interpolate(
            frame,
            [delay + 3, delay + 8, delay + 18],
            [0, 0.9, 0],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
          );

          return (
            <div
              key={i}
              style={{
                position: 'relative',
                opacity: starSpring,
                transform: `scale(${starScale})`,
              }}
            >
              {/* Star */}
              <svg width={72} height={72} viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2L14.09 8.26L20.18 8.64L15.54 12.74L16.91 19.02L12 15.77L7.09 19.02L8.46 12.74L3.82 8.64L9.91 8.26L12 2Z"
                  fill="#f59e0b"
                />
              </svg>
              {/* Sparkle ring */}
              <div
                style={{
                  position: 'absolute',
                  inset: -12,
                  borderRadius: '50%',
                  border: '2px solid #f59e0b',
                  opacity: sparkleOpacity,
                  transform: `scale(${1 + sparkleOpacity * 0.5})`,
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Credibility text */}
      <GlassPanel
        enterFrom="none"
        blur={12}
        opacity={0.15}
        style={{
          padding: '24px 48px',
          opacity: credSpring,
          transform: `translateY(${interpolate(credSpring, [0, 1], [20, 0])}px)`,
          borderColor: 'rgba(139, 92, 246, 0.15)',
        }}
      >
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 600,
            fontSize: 24,
            color: '#64748b',
          }}
        >
          Backed by industry leaders &bull; 4.9/5 average rating &bull; 50k+
          projects shipped
        </span>
      </GlassPanel>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  Scene 8 — Final CTA  (frames 1260-1800)                           */
/* ------------------------------------------------------------------ */
const FinalCTAScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  /* Entrance spring */
  const entrySpring = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 70 },
  });
  const entryScale = interpolate(entrySpring, [0, 1], [0.85, 1]);

  /* URL text slide in */
  const urlSpring = spring({
    frame: frame - 30,
    fps,
    config: { damping: 14, stiffness: 80 },
  });
  const urlY = interpolate(urlSpring, [0, 1], [40, 0]);

  /* Light sweep across logo area — bright streak moving left to right */
  const sweepCycle = 120; // frames per sweep cycle
  const sweepProgress = ((frame - 50) % sweepCycle) / sweepCycle;
  const sweepX = interpolate(sweepProgress, [0, 1], [-400, 1920 + 400]);
  /* Only show sweep after initial entry */
  const sweepVisible = frame > 60 ? 1 : 0;

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: entrySpring,
      }}
    >
      {/* Main CTA text */}
      <div
        style={{
          transform: `scale(${entryScale})`,
          marginBottom: 36,
          textAlign: 'center',
        }}
      >
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 900,
            fontSize: 72,
            background: `linear-gradient(135deg, ${BRAND_PURPLE}, ${BRAND_INDIGO})`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Join DiscoverMake Today
        </span>
      </div>

      {/* Logo with light sweep */}
      <div
        style={{
          position: 'relative',
          overflow: 'hidden',
          padding: '20px 40px',
          borderRadius: 20,
          marginBottom: 28,
        }}
      >
        <Logo size={70} delay={10} withGlow />

        {/* Light sweep streak */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: sweepX,
            width: 120,
            height: '100%',
            background:
              'linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)',
            transform: 'skewX(-15deg)',
            opacity: sweepVisible,
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* URL */}
      <div
        style={{
          opacity: urlSpring,
          transform: `translateY(${urlY}px)`,
        }}
      >
        <GlassPanel
          enterFrom="none"
          blur={12}
          opacity={0.15}
          style={{
            padding: '18px 48px',
            borderColor: 'rgba(139, 92, 246, 0.2)',
          }}
        >
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 700,
              fontSize: 34,
              color: BRAND_PURPLE,
              letterSpacing: '0.02em',
            }}
          >
            discovermake.com
          </span>
        </GlassPanel>
      </div>
    </AbsoluteFill>
  );
};

/* ================================================================== */
/*  Main Composition — MarketingExplainer                              */
/* ================================================================== */
export const MarketingExplainer: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        fontFamily: 'Inter, sans-serif',
        overflow: 'hidden',
      }}
    >
      {/* Light neutral background — always visible */}
      <Background variant="neutral" animated />

      {/* Subtle floating accent orbs */}
      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        <div
          style={{
            position: 'absolute',
            width: 500,
            height: 500,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)',
            top: -120,
            right: -100,
            transform: `translate(${Math.sin(frame * 0.007) * 25}px, ${Math.cos(frame * 0.007) * 18}px)`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            width: 400,
            height: 400,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)',
            bottom: -80,
            left: -100,
            transform: `translate(${Math.cos(frame * 0.009) * 20}px, ${Math.sin(frame * 0.009) * 14}px)`,
          }}
        />
      </AbsoluteFill>

      {/* ---- Scene 1: Identify Problem (0-180) ---- */}
      <Sequence from={0} durationInFrames={195}>
        <IdentifyProblemScene />
      </Sequence>

      {/* ---- Scene 2: Introduce Solution (180-300) ---- */}
      <Sequence from={180} durationInFrames={135}>
        <IntroduceSolutionScene />
      </Sequence>

      {/* ---- Scene 3: Feature 1 - Templates (300-480) ---- */}
      <Sequence from={300} durationInFrames={195}>
        <TemplatesScene />
      </Sequence>

      {/* ---- Scene 4: Feature 2 - Expert Marketplace (480-660) ---- */}
      <Sequence from={480} durationInFrames={195}>
        <ExpertMarketplaceScene />
      </Sequence>

      {/* ---- Scene 5: Feature 3 - Bug Bounty (660-810) ---- */}
      <Sequence from={660} durationInFrames={165}>
        <BugBountyScene />
      </Sequence>

      {/* ---- Scene 6: How It Works (810-1020) ---- */}
      <Sequence from={810} durationInFrames={225}>
        <HowItWorksScene />
      </Sequence>

      {/* ---- Scene 7: Trust / Social Proof (1020-1260) ---- */}
      <Sequence from={1020} durationInFrames={255}>
        <TrustScene />
      </Sequence>

      {/* ---- Scene 8: Final CTA (1260-1800) ---- */}
      <Sequence from={1260} durationInFrames={540}>
        <FinalCTAScene />
      </Sequence>

      {/* Transition flashes at scene boundaries */}
      <TransitionFlash startFrame={175} duration={12} color="white" />
      <TransitionFlash startFrame={295} duration={12} color="white" />
      <TransitionFlash startFrame={475} duration={12} color="white" />
      <TransitionFlash startFrame={655} duration={12} color="white" />
      <TransitionFlash startFrame={805} duration={12} color="white" />
      <TransitionFlash startFrame={1015} duration={12} color="white" />
      <TransitionFlash startFrame={1255} duration={12} color="white" />

      {/* Top-left logo watermark — persistent, fades in early */}
      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        <div
          style={{
            position: 'absolute',
            top: 32,
            left: 36,
            opacity: interpolate(frame, [10, 40], [0, 0.7], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          <Logo size={40} delay={5} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

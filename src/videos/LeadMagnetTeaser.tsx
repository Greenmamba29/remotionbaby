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

/* ------------------------------------------------------------------ */
/*  Helper: fade a layer out over a given range                       */
/* ------------------------------------------------------------------ */
const useFadeOut = (frame: number, start: number, duration: number) =>
  interpolate(frame, [start, start + duration], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

/* ------------------------------------------------------------------ */
/*  Scene 1 – Hook  (frames 0-150)                                   */
/* ------------------------------------------------------------------ */
const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  /* Dramatic scale-up 0.8 → 1.0 with spring */
  const titleSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 80 },
  });
  const titleScale = interpolate(titleSpring, [0, 1], [0.8, 1]);
  const titleOpacity = titleSpring;

  /* Blur that sharpens over ~30 frames */
  const blurAmount = interpolate(frame, [0, 30], [12, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  /* Sub-text slides in from right */
  const subSpring = spring({
    frame: frame - 20,
    fps,
    config: { damping: 16, stiffness: 90 },
  });
  const subTranslateX = interpolate(subSpring, [0, 1], [200, 0]);
  const subOpacity = subSpring;

  /* Dark-to-light diagonal gradient shift */
  const bgBrightness = interpolate(frame, [0, 100], [0.6, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  /* Scene fade-out at end */
  const sceneFade = useFadeOut(frame, 120, 30);

  return (
    <AbsoluteFill
      style={{
        opacity: sceneFade,
        filter: `brightness(${bgBrightness})`,
      }}
    >
      <AbsoluteFill
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <GlassPanel
          enterFrom="none"
          blur={18}
          opacity={0.12}
          style={{
            padding: '60px 80px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 28,
            maxWidth: 1200,
          }}
        >
          {/* Bold headline */}
          <div
            style={{
              opacity: titleOpacity,
              transform: `scale(${titleScale})`,
              filter: `blur(${blurAmount}px)`,
              textAlign: 'center',
            }}
          >
            <span
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 900,
                fontSize: 72,
                lineHeight: 1.1,
                color: 'white',
                textShadow: '0 4px 30px rgba(139,92,246,0.45)',
              }}
            >
              5 Secrets to Accelerate
              <br />
              Your Startup
            </span>
          </div>

          {/* Sub-text */}
          <div
            style={{
              opacity: subOpacity,
              transform: `translateX(${subTranslateX}px)`,
            }}
          >
            <span
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 600,
                fontSize: 32,
                color: '#a78bfa',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}
            >
              Free 10-page guide
            </span>
          </div>
        </GlassPanel>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  Scene 2 – Teaser Points  (frames 150-400, local frame 0-250)     */
/* ------------------------------------------------------------------ */
interface TeaserPointData {
  emoji: string;
  text: string;
}

const TEASER_POINTS: TeaserPointData[] = [
  { emoji: '\u26A1', text: 'Cut development time by 50%' },
  { emoji: '\uD83E\uDD1D', text: 'Leverage on-demand experts' },
  { emoji: '\uD83D\uDE80', text: 'Launch with pre-built templates' },
];

const POINT_DURATION = 80; // frames per point

const TeaserPointsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {TEASER_POINTS.map((point, index) => {
        const pointStart = index * POINT_DURATION;
        const localFrame = frame - pointStart;

        /* Only render while roughly in view (small buffer) */
        if (localFrame < -5 || localFrame > POINT_DURATION + 5) return null;

        /* Entry spring – slide up + fade in */
        const entrySpring = spring({
          frame: localFrame,
          fps,
          config: { damping: 13, stiffness: 110 },
        });
        const translateY = interpolate(entrySpring, [0, 1], [70, 0]);
        const opacity = entrySpring;

        /* Exit fade */
        const exitOpacity = interpolate(
          localFrame,
          [POINT_DURATION - 20, POINT_DURATION],
          [1, 0],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
        );

        const combinedOpacity = Math.min(opacity, exitOpacity);

        return (
          <div
            key={index}
            style={{
              position: 'absolute',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 24,
              opacity: combinedOpacity,
              transform: `translateY(${translateY}px)`,
            }}
          >
            {/* Emoji icon */}
            <span style={{ fontSize: 96 }}>{point.emoji}</span>

            {/* Text */}
            <GlassPanel
              enterFrom="none"
              blur={14}
              opacity={0.12}
              style={{
                padding: '30px 60px',
              }}
            >
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 700,
                  fontSize: 48,
                  color: 'white',
                  textShadow: '0 2px 20px rgba(139,92,246,0.35)',
                }}
              >
                {point.text}
              </span>
            </GlassPanel>
          </div>
        );
      })}

      {/* Quick flash transitions between points */}
      {TEASER_POINTS.slice(0, -1).map((_, index) => {
        const flashFrame = (index + 1) * POINT_DURATION;
        const flashOpacity = interpolate(
          frame,
          [flashFrame - 4, flashFrame, flashFrame + 4],
          [0, 0.7, 0],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
        );
        return (
          <AbsoluteFill
            key={`flash-${index}`}
            style={{
              backgroundColor: '#8b5cf6',
              opacity: flashOpacity,
              pointerEvents: 'none',
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  Scene 3 – Call-to-Action  (frames 400-600, local frame 0-200)    */
/* ------------------------------------------------------------------ */
const CTAScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  /* Entry spring for CTA text */
  const ctaSpring = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 80 },
  });
  const ctaScale = interpolate(ctaSpring, [0, 1], [0.85, 1]);

  /* Bounce animation for the ebook illustration */
  const bounceY = Math.sin(frame * 0.06) * 8;
  const bounceScale = 1 + Math.sin(frame * 0.06) * 0.025;

  /* URL text slides up after a delay */
  const urlSpring = spring({
    frame: frame - 25,
    fps,
    config: { damping: 16, stiffness: 90 },
  });
  const urlTranslateY = interpolate(urlSpring, [0, 1], [30, 0]);

  /* Subtle glow pulse */
  const glowPulse = interpolate(
    Math.sin(frame * 0.05),
    [-1, 1],
    [0.4, 0.7],
  );

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Glassmorphic ebook / document illustration */}
      <div
        style={{
          position: 'absolute',
          width: 320,
          height: 420,
          borderRadius: 18,
          background:
            'linear-gradient(160deg, rgba(139,92,246,0.18), rgba(99,102,241,0.10))',
          border: '1.5px solid rgba(255,255,255,0.18)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          boxShadow: `0 12px 48px rgba(139,92,246,${glowPulse})`,
          transform: `translateY(${bounceY}px) scale(${bounceScale})`,
          opacity: ctaSpring,
          display: 'flex',
          flexDirection: 'column',
          padding: '40px 30px',
          gap: 18,
        }}
      >
        {/* Decorative "page" lines */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            style={{
              height: 8,
              width: i === 0 ? '60%' : i === 5 ? '40%' : '85%',
              borderRadius: 4,
              background: `rgba(255,255,255,${0.08 + i * 0.015})`,
            }}
          />
        ))}
        {/* Small cover icon */}
        <div
          style={{
            marginTop: 'auto',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 8,
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            }}
          />
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 14,
              fontWeight: 600,
              color: 'rgba(255,255,255,0.5)',
            }}
          >
            DiscoverMake
          </span>
        </div>
      </div>

      {/* CTA text overlay */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 24,
          opacity: ctaSpring,
          transform: `scale(${ctaScale})`,
        }}
      >
        <GlassPanel
          enterFrom="none"
          blur={20}
          opacity={0.18}
          style={{
            padding: '36px 64px',
          }}
        >
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 900,
              fontSize: 58,
              background: 'linear-gradient(135deg, #a78bfa, #8b5cf6, #6366f1)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: 'none',
            }}
          >
            Get the Free Guide Now
          </span>
        </GlassPanel>

        <div
          style={{
            opacity: urlSpring,
            transform: `translateY(${urlTranslateY}px)`,
          }}
        >
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 600,
              fontSize: 30,
              color: 'rgba(255,255,255,0.7)',
              letterSpacing: '0.02em',
            }}
          >
            Visit{' '}
            <span style={{ color: '#a78bfa', fontWeight: 700 }}>
              DiscoverMake.com
            </span>
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ================================================================== */
/*  Main Composition                                                   */
/* ================================================================== */
export const LeadMagnetTeaser: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        fontFamily: 'Inter, sans-serif',
        overflow: 'hidden',
      }}
    >
      {/* Animated dark gradient background (always visible) */}
      <Background variant="gradient" animated />

      {/* Floating ambient glow orbs for depth */}
      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        <div
          style={{
            position: 'absolute',
            width: 600,
            height: 600,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)',
            top: -100,
            right: -150,
            transform: `translate(${Math.sin(frame * 0.008) * 30}px, ${Math.cos(frame * 0.008) * 20}px)`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            width: 500,
            height: 500,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)',
            bottom: -80,
            left: -120,
            transform: `translate(${Math.cos(frame * 0.01) * 25}px, ${Math.sin(frame * 0.01) * 15}px)`,
          }}
        />
      </AbsoluteFill>

      {/* Scene 1: Hook (frames 0-150) */}
      <Sequence from={0} durationInFrames={150}>
        <HookScene />
      </Sequence>

      {/* Scene 2: Teaser Points (frames 150-400) */}
      <Sequence from={150} durationInFrames={250}>
        <TeaserPointsScene />
      </Sequence>

      {/* Scene 3: Call-to-Action (frames 400-600) */}
      <Sequence from={400} durationInFrames={200}>
        <CTAScene />
      </Sequence>

      {/* Top-left logo watermark – always present, fades in early */}
      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        <div
          style={{
            position: 'absolute',
            top: 36,
            left: 40,
            opacity: interpolate(frame, [10, 40], [0, 0.85], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          <Logo size={48} delay={5} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

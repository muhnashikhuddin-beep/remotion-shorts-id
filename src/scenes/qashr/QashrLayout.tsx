import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { QASHR_COLORS, QASHR_FONTS } from "../../data/qashrTimeline";

export const QashrBackdrop: React.FC<{
  chapterLabel: string;
}> = ({ chapterLabel }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: QASHR_COLORS.bg,
        fontFamily: QASHR_FONTS.latin,
        color: QASHR_COLORS.text,
        overflow: "hidden",
      }}
    >
      {/* Tekstur grid halus hampir tak terlihat */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, ${QASHR_COLORS.grid} 1px, transparent 1px),
            linear-gradient(to bottom, ${QASHR_COLORS.grid} 1px, transparent 1px)
          `,
          backgroundSize: "54px 54px",
        }}
      />

      {/* Progress bar super tipis di paling atas */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 6,
          backgroundColor: "rgba(24, 24, 27, 0.06)",
          zIndex: 40,
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progress}%`,
            backgroundColor: QASHR_COLORS.maqshur,
          }}
        />
      </div>

      {/* Indikator label bab kecil di pojok atas */}
      <div
        style={{
          position: "absolute",
          top: 56,
          left: 68,
          right: 68,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          zIndex: 30,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 18px",
            borderRadius: 999,
            backgroundColor: "rgba(255, 255, 255, 0.9)",
            border: `1px solid ${QASHR_COLORS.border}`,
            fontSize: 24,
            fontWeight: 600,
            color: QASHR_COLORS.textMuted,
            letterSpacing: "0.01em",
          }}
        >
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: "50%",
              backgroundColor: QASHR_COLORS.maqshur,
              display: "inline-block",
            }}
          />
          {chapterLabel}
        </div>
        <div
          style={{
            fontSize: 22,
            fontWeight: 600,
            color: QASHR_COLORS.textSubtle,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          Ilmu Ma&apos;ani
        </div>
      </div>

      {/* Legenda warna kecil & tenang di bawah */}
      <div
        style={{
          position: "absolute",
          bottom: 56,
          left: 68,
          right: 68,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 32,
          zIndex: 30,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            fontSize: 22,
            fontWeight: 500,
            color: QASHR_COLORS.textMuted,
          }}
        >
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: 3,
              backgroundColor: QASHR_COLORS.maqshur,
              display: "inline-block",
            }}
          />
          Al-Maqshur
        </div>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            fontSize: 22,
            fontWeight: 500,
            color: QASHR_COLORS.textMuted,
          }}
        >
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: 3,
              backgroundColor: QASHR_COLORS.alaih,
              display: "inline-block",
            }}
          />
          Al-Maqshur &apos;Alaih
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const SceneStage: React.FC<{
  durationInFrames: number;
  children: React.ReactNode;
}> = ({ durationInFrames, children }) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    frame,
    [Math.max(0, durationInFrames - 14), durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill
      style={{
        paddingTop: 150,
        paddingBottom: 120,
        paddingLeft: 68,
        paddingRight: 68,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "stretch",
        opacity: Math.min(fadeIn, fadeOut),
        fontFamily: QASHR_FONTS.latin,
        color: QASHR_COLORS.text,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const EditorialCard: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ children, style }) => (
  <div
    style={{
      backgroundColor: QASHR_COLORS.surface,
      border: `1px solid ${QASHR_COLORS.border}`,
      borderRadius: 28,
      boxShadow: "0 6px 24px rgba(24, 24, 27, 0.04)",
      ...style,
    }}
  >
    {children}
  </div>
);

export const ArabicText: React.FC<{
  children: React.ReactNode;
  size?: number;
  color?: string;
  weight?: number;
  style?: React.CSSProperties;
}> = ({ children, size = 64, color = QASHR_COLORS.text, weight = 700, style }) => (
  <div
    dir="rtl"
    style={{
      fontFamily: QASHR_FONTS.arabic,
      fontSize: size,
      fontWeight: weight,
      lineHeight: 1.9,
      color,
      textAlign: "center",
      ...style,
    }}
  >
    {children}
  </div>
);

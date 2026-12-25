import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { QASHR_COLORS, QASHR_CUES, secToFrame } from "../../data/qashrTimeline";
import { ArabicText, EditorialCard } from "./QashrLayout";

export const Scene1HookTitle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const translationFrame = secToFrame(QASHR_CUES.scene1.translationAt);
  const hanyaFrame = secToFrame(QASHR_CUES.scene1.hanyaHighlightAt);
  const titleFrame = secToFrame(QASHR_CUES.scene1.titleCardAt);

  const ayahSpring = spring({ frame, fps, config: { damping: 18, stiffness: 90 } });
  const transSpring = spring({
    frame: frame - translationFrame,
    fps,
    config: { damping: 20, stiffness: 90 },
  });
  const hanyaProgress = interpolate(frame, [hanyaFrame, hanyaFrame + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const hookFadeOut = interpolate(frame, [titleFrame - 18, titleFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleSpring = spring({
    frame: frame - titleFrame,
    fps,
    config: { damping: 18, stiffness: 85 },
  });

  const showTitle = frame >= titleFrame - 10;

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      {/* Bagian 1: Hook ayat */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: 44,
          opacity: hookFadeOut,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            transform: `translateY(${(1 - ayahSpring) * 20}px)`,
            opacity: ayahSpring,
          }}
        >
          <EditorialCard
            style={{
              padding: "56px 72px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 16,
            }}
          >
            <div
              style={{
                fontSize: 22,
                fontWeight: 600,
                color: QASHR_COLORS.textSubtle,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              QS. Al-Fatihah : 5
            </div>
            <ArabicText size={118} color={QASHR_COLORS.text}>
              إِيَّاكَ نَعْبُدُ
            </ArabicText>
          </EditorialCard>
        </div>

        {/* Terjemahan + sorot "Hanya" + ikon tanda tanya */}
        <div
          style={{
            opacity: Math.max(0, transSpring),
            transform: `translateY(${(1 - Math.max(0, transSpring)) * 16}px)`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
            maxWidth: 860,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: 48,
              lineHeight: 1.45,
              fontWeight: 500,
              color: QASHR_COLORS.textMuted,
              fontStyle: "italic",
            }}
          >
            &ldquo;
            <span
              style={{
                position: "relative",
                display: "inline-block",
                fontWeight: 800,
                fontStyle: "normal",
                color: hanyaProgress > 0.2 ? QASHR_COLORS.alaih : QASHR_COLORS.text,
                backgroundColor: `rgba(253, 230, 138, ${0.65 * hanyaProgress})`,
                borderRadius: 12,
                padding: "2px 14px",
                marginRight: 6,
                border:
                  hanyaProgress > 0.1
                    ? `1.5px solid rgba(180, 83, 9, ${0.5 * hanyaProgress})`
                    : "1.5px solid transparent",
              }}
            >
              Hanya
            </span>
            kepada Engkau kami menyembah&rdquo;
          </div>

          {/* Ikon tanda tanya halus */}
          <div
            style={{
              opacity: hanyaProgress,
              transform: `scale(${0.85 + 0.15 * hanyaProgress})`,
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
              padding: "14px 26px",
              borderRadius: 999,
              backgroundColor: QASHR_COLORS.surface,
              border: `1px solid ${QASHR_COLORS.border}`,
              fontSize: 28,
              fontWeight: 600,
              color: QASHR_COLORS.alaih,
            }}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke={QASHR_COLORS.alaih} strokeWidth="2" />
              <path
                d="M9.5 9.5a2.5 2.5 0 1 1 3.7 2.2c-.8.4-1.2 1-1.2 1.8V14"
                stroke={QASHR_COLORS.alaih}
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="12" cy="17.2" r="1.1" fill={QASHR_COLORS.alaih} />
            </svg>
            Dari mana muncul kata &ldquo;Hanya&rdquo;?
          </div>
        </div>
      </div>

      {/* Bagian 2: Kartu Judul */}
      {showTitle && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            opacity: Math.max(0, titleSpring),
            transform: `translateY(${(1 - Math.max(0, titleSpring)) * 20}px)`,
          }}
        >
          <EditorialCard
            style={{
              width: "100%",
              maxWidth: 880,
              padding: "72px 64px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 24,
              borderTop: `6px solid ${QASHR_COLORS.maqshur}`,
            }}
          >
            <div
              style={{
                fontSize: 24,
                fontWeight: 700,
                color: QASHR_COLORS.maqshur,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              Ilmu Balaghah
            </div>

            <ArabicText size={136} color={QASHR_COLORS.maqshur}>
              الْقَصْرُ
            </ArabicText>

            <div
              style={{
                width: 96,
                height: 2,
                backgroundColor: QASHR_COLORS.border,
              }}
            />

            <div
              style={{
                fontSize: 64,
                fontWeight: 800,
                color: QASHR_COLORS.text,
                letterSpacing: "-0.02em",
                textAlign: "center",
              }}
            >
              Bab Al-Qashr
            </div>

            <div
              style={{
                fontSize: 32,
                fontWeight: 500,
                color: QASHR_COLORS.textMuted,
                textAlign: "center",
              }}
            >
              Ilmu Ma&apos;ani — Durusul Balaghah
            </div>
          </EditorialCard>
        </div>
      )}
    </div>
  );
};

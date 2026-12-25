import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { QASHR_COLORS, QASHR_CUES, secToFrame } from "../../data/qashrTimeline";
import { ArabicText, EditorialCard } from "./QashrLayout";

export const Scene3Arkan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({ frame, fps, config: { damping: 18, stiffness: 85 } });
  const block1Spring = spring({
    frame: frame - secToFrame(QASHR_CUES.scene3.maqshurAt),
    fps,
    config: { damping: 18, stiffness: 85 },
  });
  const arrowDraw = interpolate(
    frame,
    [secToFrame(QASHR_CUES.scene3.arrowAt), secToFrame(QASHR_CUES.scene3.arrowAt) + 28],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const block2Spring = spring({
    frame: frame - secToFrame(QASHR_CUES.scene3.alaihAt),
    fps,
    config: { damping: 18, stiffness: 85 },
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 36,
        width: "100%",
      }}
    >
      <div
        style={{
          opacity: headerSpring,
          transform: `translateY(${(1 - headerSpring) * 14}px)`,
          textAlign: "center",
          marginBottom: 12,
        }}
      >
        <div
          style={{
            fontSize: 26,
            fontWeight: 700,
            color: QASHR_COLORS.maqshur,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: 10,
          }}
        >
          Arkan Al-Qashr
        </div>
        <div style={{ fontSize: 52, fontWeight: 800, color: QASHR_COLORS.text }}>
          Dua Unsur Utama
        </div>
      </div>

      {/* Blok 1: Al-Maqshur */}
      <div
        style={{
          width: "100%",
          opacity: Math.max(0, block1Spring),
          transform: `translateY(${(1 - Math.max(0, block1Spring)) * 20}px)`,
        }}
      >
        <EditorialCard
          style={{
            padding: "48px 44px",
            borderLeft: `10px solid ${QASHR_COLORS.maqshur}`,
            backgroundColor: QASHR_COLORS.maqshurBg,
            borderColor: QASHR_COLORS.maqshurBorder,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: QASHR_COLORS.maqshur,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            Unsur 1 · Al-Maqshur
          </div>
          <ArabicText size={88} color={QASHR_COLORS.maqshur}>
            الْمَقْصُورُ
          </ArabicText>
          <div
            style={{
              fontSize: 34,
              fontWeight: 600,
              color: QASHR_COLORS.text,
              textAlign: "center",
            }}
          >
            Hal yang dibatasi
          </div>
        </EditorialCard>
      </div>

      {/* Panah SVG halus */}
      <div
        style={{
          height: 110,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          opacity: arrowDraw,
        }}
      >
        <svg width="80" height="110" viewBox="0 0 80 110" fill="none">
          <line
            x1="40"
            y1="4"
            x2="40"
            y2={4 + 86 * arrowDraw}
            stroke={QASHR_COLORS.textSubtle}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="6 8"
          />
          {arrowDraw > 0.7 && (
            <path
              d="M26 78L40 96L54 78"
              stroke={QASHR_COLORS.alaih}
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
        </svg>
      </div>

      {/* Blok 2: Al-Maqshur 'Alaih */}
      <div
        style={{
          width: "100%",
          opacity: Math.max(0, block2Spring),
          transform: `translateY(${(1 - Math.max(0, block2Spring)) * 20}px)`,
        }}
      >
        <EditorialCard
          style={{
            padding: "48px 44px",
            borderLeft: `10px solid ${QASHR_COLORS.alaih}`,
            backgroundColor: QASHR_COLORS.alaihBg,
            borderColor: QASHR_COLORS.alaihBorder,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: QASHR_COLORS.alaih,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            Unsur 2 · Al-Maqshur &apos;Alaih
          </div>
          <ArabicText size={84} color={QASHR_COLORS.alaih}>
            الْمَقْصُورُ عَلَيْهِ
          </ArabicText>
          <div
            style={{
              fontSize: 34,
              fontWeight: 700,
              color: QASHR_COLORS.text,
              textAlign: "center",
            }}
          >
            Target batasan
          </div>
          <div
            style={{
              marginTop: 4,
              padding: "10px 22px",
              borderRadius: 999,
              backgroundColor: "#FFFFFF",
              border: `1px solid ${QASHR_COLORS.alaihBorder}`,
              fontSize: 26,
              fontWeight: 600,
              color: QASHR_COLORS.alaih,
            }}
          >
            Tempat kata &ldquo;hanya&rdquo; menempel
          </div>
        </EditorialCard>
      </div>
    </div>
  );
};

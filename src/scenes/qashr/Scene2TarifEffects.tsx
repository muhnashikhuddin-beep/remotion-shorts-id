import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { QASHR_COLORS, QASHR_CUES, secToFrame } from "../../data/qashrTimeline";
import { ArabicText, EditorialCard } from "./QashrLayout";

export const Scene2TarifEffects: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const defSpring = spring({ frame, fps, config: { damping: 18, stiffness: 85 } });
  const card1Spring = spring({
    frame: frame - secToFrame(QASHR_CUES.scene2.effect1At),
    fps,
    config: { damping: 18, stiffness: 85 },
  });
  const card2Spring = spring({
    frame: frame - secToFrame(QASHR_CUES.scene2.effect2At),
    fps,
    config: { damping: 18, stiffness: 85 },
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 44,
        width: "100%",
      }}
    >
      {/* Judul kecil */}
      <div
        style={{
          opacity: defSpring,
          transform: `translateY(${(1 - defSpring) * 14}px)`,
          textAlign: "center",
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
          Ta&apos;rif Al-Qashr
        </div>
        <div style={{ fontSize: 50, fontWeight: 800, color: QASHR_COLORS.text }}>
          Apa itu Al-Qashr?
        </div>
      </div>

      {/* Kartu definisi */}
      <div
        style={{
          opacity: defSpring,
          transform: `translateY(${(1 - defSpring) * 18}px)`,
        }}
      >
        <EditorialCard
          style={{
            padding: "48px 52px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
            borderTop: `5px solid ${QASHR_COLORS.maqshur}`,
          }}
        >
          <ArabicText size={62} color={QASHR_COLORS.text}>
            تَخْصِيصُ شَيْءٍ بِشَيْءٍ بِطَرِيقٍ مَخْصُوصٍ
          </ArabicText>
          <div
            style={{
              width: 80,
              height: 1.5,
              backgroundColor: QASHR_COLORS.border,
            }}
          />
          <div
            style={{
              fontSize: 34,
              lineHeight: 1.5,
              color: QASHR_COLORS.textMuted,
              textAlign: "center",
              fontWeight: 500,
            }}
          >
            &ldquo;Mengkhususkan satu perkara pada perkara lain dengan cara tertentu.&rdquo;
          </div>
        </EditorialCard>
      </div>

      {/* Dua kotak berdampingan */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 24,
        }}
      >
        {/* Kartu 1: Menetapkan */}
        <div
          style={{
            opacity: Math.max(0, card1Spring),
            transform: `translateY(${(1 - Math.max(0, card1Spring)) * 20}px)`,
          }}
        >
          <EditorialCard
            style={{
              padding: "40px 32px",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: 20,
              backgroundColor: QASHR_COLORS.maqshurBg,
              borderColor: QASHR_COLORS.maqshurBorder,
            }}
          >
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: "50%",
                backgroundColor: QASHR_COLORS.maqshur,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 12.5L9.5 17L19 7.5"
                  stroke="#FFFFFF"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div style={{ fontSize: 36, fontWeight: 800, color: QASHR_COLORS.maqshur }}>
              Menetapkan
            </div>
            <div style={{ fontSize: 28, lineHeight: 1.45, color: QASHR_COLORS.textMuted }}>
              Hukum pada hal yang disebut.
            </div>
          </EditorialCard>
        </div>

        {/* Kartu 2: Menolak */}
        <div
          style={{
            opacity: Math.max(0, card2Spring),
            transform: `translateY(${(1 - Math.max(0, card2Spring)) * 20}px)`,
          }}
        >
          <EditorialCard
            style={{
              padding: "40px 32px",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: 20,
              backgroundColor: QASHR_COLORS.alaihBg,
              borderColor: QASHR_COLORS.alaihBorder,
            }}
          >
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: "50%",
                backgroundColor: QASHR_COLORS.alaih,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                <path
                  d="M6.5 6.5L17.5 17.5M17.5 6.5L6.5 17.5"
                  stroke="#FFFFFF"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div style={{ fontSize: 36, fontWeight: 800, color: QASHR_COLORS.alaih }}>
              Menolak
            </div>
            <div style={{ fontSize: 28, lineHeight: 1.45, color: QASHR_COLORS.textMuted }}>
              Hukum dari selainnya.
            </div>
          </EditorialCard>
        </div>
      </div>
    </div>
  );
};

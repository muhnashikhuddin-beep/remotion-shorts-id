import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { QASHR_COLORS, QASHR_CUES, secToFrame } from "../../data/qashrTimeline";
import { ArabicText, EditorialCard } from "./QashrLayout";

export const Scene6Practice1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({ frame, fps, config: { damping: 18, stiffness: 85 } });
  const moveAt = secToFrame(QASHR_CUES.scene6.moveWordAt);
  const badgesAt = secToFrame(QASHR_CUES.scene6.badgesAt);
  const analysisAt = secToFrame(QASHR_CUES.scene6.analysisCardAt);

  const moveProgress = spring({
    frame: frame - moveAt,
    fps,
    config: { damping: 20, stiffness: 70 },
  });
  const clampedMove = interpolate(moveProgress, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const badgeOpacity = Math.max(
    0,
    spring({ frame: frame - badgesAt, fps, config: { damping: 18, stiffness: 85 } }),
  );
  const analysisSpring = Math.max(
    0,
    spring({ frame: frame - analysisAt, fps, config: { damping: 18, stiffness: 85 } }),
  );

  // Dalam urutan RTL, kata kanan adalah pertama, kata kiri kedua.
  // Animasi menggeser objek dari kiri/akhir (نَعْبُدُكَ) ke depan/kanan (إِيَّاكَ نَعْبُدُ).
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 36, width: "100%" }}>
      <div
        style={{
          opacity: headerSpring,
          transform: `translateY(${(1 - headerSpring) * 14}px)`,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 24,
            fontWeight: 700,
            color: QASHR_COLORS.maqshur,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: 8,
          }}
        >
          Praktik Ijro&apos; · Contoh 1
        </div>
        <div style={{ fontSize: 50, fontWeight: 800, color: QASHR_COLORS.text }}>
          Mengapa objek dimajukan?
        </div>
      </div>

      {/* Susunan asal */}
      <EditorialCard
        style={{
          padding: "28px 40px",
          backgroundColor: QASHR_COLORS.surfaceSoft,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
          opacity: 1 - 0.3 * clampedMove,
        }}
      >
        <div
          style={{
            fontSize: 22,
            fontWeight: 700,
            color: QASHR_COLORS.textSubtle,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          Susunan Asal (Normal)
        </div>
        <ArabicText size={76} color={QASHR_COLORS.textMuted}>
          نَعْبُدُكَ
        </ArabicText>
        <div style={{ fontSize: 26, color: QASHR_COLORS.textSubtle }}>
          &ldquo;Kami menyembah Engkau&rdquo;
        </div>
      </EditorialCard>

      {/* Panah transisi */}
      <div style={{ display: "flex", justifyContent: "center", opacity: clampedMove }}>
        <svg width="48" height="44" viewBox="0 0 48 44" fill="none">
          <path
            d="M24 4V38M24 38L12 26M24 38L36 26"
            stroke={QASHR_COLORS.alaih}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Ayat hasil Taqdim: إِيَّاكَ نَعْبُدُ */}
      <EditorialCard
        style={{
          padding: "46px 40px",
          borderTop: `6px solid ${QASHR_COLORS.alaih}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
        }}
      >
        <div
          dir="rtl"
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 28,
            width: "100%",
          }}
        >
          {/* Kata 1 (kanan di RTL): إِيَّاكَ */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
              transform: `translateX(${(1 - clampedMove) * -140}px)`,
            }}
          >
            <div
              style={{
                padding: "12px 34px",
                borderRadius: 22,
                backgroundColor:
                  badgeOpacity > 0.1 ? QASHR_COLORS.alaihBg : "transparent",
                border:
                  badgeOpacity > 0.1
                    ? `2px solid ${QASHR_COLORS.alaihBorder}`
                    : "2px solid transparent",
              }}
            >
              <ArabicText size={96} color={QASHR_COLORS.alaih}>
                إِيَّاكَ
              </ArabicText>
            </div>
            <div
              dir="ltr"
              style={{
                opacity: badgeOpacity,
                padding: "8px 18px",
                borderRadius: 999,
                backgroundColor: QASHR_COLORS.alaih,
                color: "#FFFFFF",
                fontSize: 22,
                fontWeight: 700,
              }}
            >
              Maqshur &apos;Alaih · Zat Allah
            </div>
          </div>

          {/* Kata 2 (kiri di RTL): نَعْبُدُ */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
              transform: `translateX(${(1 - clampedMove) * 140}px)`,
            }}
          >
            <div
              style={{
                padding: "12px 34px",
                borderRadius: 22,
                backgroundColor:
                  badgeOpacity > 0.1 ? QASHR_COLORS.maqshurBg : "transparent",
                border:
                  badgeOpacity > 0.1
                    ? `2px solid ${QASHR_COLORS.maqshurBorder}`
                    : "2px solid transparent",
              }}
            >
              <ArabicText size={96} color={QASHR_COLORS.maqshur}>
                نَعْبُدُ
              </ArabicText>
            </div>
            <div
              dir="ltr"
              style={{
                opacity: badgeOpacity,
                padding: "8px 18px",
                borderRadius: 999,
                backgroundColor: QASHR_COLORS.maqshur,
                color: "#FFFFFF",
                fontSize: 22,
                fontWeight: 700,
              }}
            >
              Maqshur · Sifat Ibadah
            </div>
          </div>
        </div>
      </EditorialCard>

      {/* Kartu analisis */}
      <div
        style={{
          opacity: analysisSpring,
          transform: `translateY(${(1 - analysisSpring) * 18}px)`,
        }}
      >
        <EditorialCard
          style={{
            padding: "32px 36px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: QASHR_COLORS.textSubtle,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              textAlign: "center",
            }}
          >
            Hasil Analisis Ijro&apos;
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              alignItems: "center",
              gap: 14,
              fontSize: 26,
              fontWeight: 700,
              color: QASHR_COLORS.text,
            }}
          >
            <span
              style={{
                padding: "10px 22px",
                borderRadius: 999,
                backgroundColor: QASHR_COLORS.alaihBg,
                border: `1.5px solid ${QASHR_COLORS.alaihBorder}`,
                color: QASHR_COLORS.alaih,
              }}
            >
              Jalan: Taqdim
            </span>
            <span style={{ color: QASHR_COLORS.borderStrong }}>•</span>
            <ArabicText size={40} color={QASHR_COLORS.maqshur} style={{ lineHeight: 1.4 }}>
              قَصْرٌ حَقِيقِيٌّ
            </ArabicText>
            <span style={{ color: QASHR_COLORS.borderStrong }}>•</span>
            <ArabicText size={40} color={QASHR_COLORS.text} style={{ lineHeight: 1.4 }}>
              قَصْرُ صِفَةٍ عَلَى مَوْصُوفٍ
            </ArabicText>
          </div>
        </EditorialCard>
      </div>
    </div>
  );
};

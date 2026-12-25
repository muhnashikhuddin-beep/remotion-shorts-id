import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { QASHR_COLORS, QASHR_CUES, secToFrame } from "../../data/qashrTimeline";
import { ArabicText, EditorialCard } from "./QashrLayout";

const SubHeader: React.FC<{ step: string; title: string }> = ({ step, title }) => (
  <div style={{ textAlign: "center", marginBottom: 8 }}>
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
      {step}
    </div>
    <div style={{ fontSize: 48, fontWeight: 800, color: QASHR_COLORS.text }}>{title}</div>
  </div>
);

export const Scene4Classification: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const subAEnd = secToFrame(QASHR_CUES.scene4.subAEnd);
  const subBEnd = secToFrame(QASHR_CUES.scene4.subBEnd);

  const isSubA = frame < subAEnd;
  const isSubB = frame >= subAEnd && frame < subBEnd;
  const isSubC = frame >= subBEnd;

  const s = (atSec: number) =>
    Math.max(
      0,
      spring({ frame: frame - secToFrame(atSec), fps, config: { damping: 18, stiffness: 85 } }),
    );

  const fadeWindow = (start: number, end: number) => {
    const fi = interpolate(frame, [start, start + 14], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const fo = interpolate(frame, [end - 14, end], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return Math.min(fi, fo);
  };

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      {/* Sub-scene 4A: Kenyataan */}
      {isSubA && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 32,
            opacity: fadeWindow(0, subAEnd),
          }}
        >
          <SubHeader step="Sudut Pandang 1 · Kenyataan" title="Haqiqi & Idhafi" />

          <div
            style={{
              opacity: s(QASHR_CUES.scene4.cardHaqiqiAt),
              transform: `translateY(${(1 - s(QASHR_CUES.scene4.cardHaqiqiAt)) * 18}px)`,
            }}
          >
            <EditorialCard
              style={{
                padding: "40px 44px",
                borderTop: `5px solid ${QASHR_COLORS.maqshur}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 12,
              }}
            >
              <ArabicText size={62} color={QASHR_COLORS.maqshur}>
                قَصْرٌ حَقِيقِيٌّ
              </ArabicText>
              <div style={{ fontSize: 28, fontWeight: 600, color: QASHR_COLORS.textMuted }}>
                Mutlak nyata (tidak ada pengecualian)
              </div>
              <div
                style={{
                  marginTop: 12,
                  padding: "16px 36px",
                  borderRadius: 18,
                  backgroundColor: QASHR_COLORS.maqshurBg,
                  border: `1px solid ${QASHR_COLORS.maqshurBorder}`,
                }}
              >
                <ArabicText size={58} color={QASHR_COLORS.text}>
                  لَا إِلٰهَ إِلَّا اللَّهُ
                </ArabicText>
              </div>
            </EditorialCard>
          </div>

          <div
            style={{
              opacity: s(QASHR_CUES.scene4.cardIdhafiAt),
              transform: `translateY(${(1 - s(QASHR_CUES.scene4.cardIdhafiAt)) * 18}px)`,
            }}
          >
            <EditorialCard
              style={{
                padding: "40px 44px",
                borderTop: `5px solid ${QASHR_COLORS.alaih}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 12,
              }}
            >
              <ArabicText size={62} color={QASHR_COLORS.alaih}>
                قَصْرٌ إِضَافِيٌّ
              </ArabicText>
              <div style={{ fontSize: 28, fontWeight: 600, color: QASHR_COLORS.textMuted }}>
                Relatif terhadap pembanding tertentu
              </div>
              <div
                style={{
                  marginTop: 12,
                  padding: "16px 36px",
                  borderRadius: 18,
                  backgroundColor: QASHR_COLORS.alaihBg,
                  border: `1px solid ${QASHR_COLORS.alaihBorder}`,
                }}
              >
                <ArabicText size={58} color={QASHR_COLORS.text}>
                  مَا عَلِيٌّ إِلَّا قَائِمٌ
                </ArabicText>
              </div>
              <div
                style={{
                  marginTop: 8,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 16,
                  padding: "10px 24px",
                  borderRadius: 999,
                  backgroundColor: QASHR_COLORS.surfaceSoft,
                  border: `1px solid ${QASHR_COLORS.border}`,
                  fontSize: 26,
                  fontWeight: 700,
                }}
              >
                <span style={{ color: QASHR_COLORS.maqshur }}>Berdiri ✓</span>
                <span style={{ color: QASHR_COLORS.borderStrong }}>|</span>
                <span style={{ color: QASHR_COLORS.alaih }}>Duduk ✕</span>
              </div>
            </EditorialCard>
          </div>
        </div>
      )}

      {/* Sub-scene 4B: Dua Unsur */}
      {isSubB && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 32,
            opacity: fadeWindow(subAEnd, subBEnd),
          }}
        >
          <SubHeader step="Sudut Pandang 2 · Dua Unsur" title="Arah Pembatasan" />

          <div
            style={{
              opacity: s(QASHR_CUES.scene4.cardSifatAlaAt),
              transform: `translateY(${(1 - s(QASHR_CUES.scene4.cardSifatAlaAt)) * 18}px)`,
            }}
          >
            <EditorialCard
              style={{
                padding: "48px 44px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 20,
              }}
            >
              <ArabicText size={58} color={QASHR_COLORS.text}>
                قَصْرُ صِفَةٍ عَلَى مَوْصُوفٍ
              </ArabicText>
              <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <div
                  style={{
                    padding: "12px 26px",
                    borderRadius: 14,
                    backgroundColor: QASHR_COLORS.maqshurBg,
                    border: `1.5px solid ${QASHR_COLORS.maqshurBorder}`,
                    color: QASHR_COLORS.maqshur,
                    fontSize: 30,
                    fontWeight: 700,
                  }}
                >
                  Sifat
                </div>
                <svg width="48" height="24" viewBox="0 0 48 24" fill="none">
                  <path
                    d="M4 12H42M42 12L32 4M42 12L32 20"
                    stroke={QASHR_COLORS.textSubtle}
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div
                  style={{
                    padding: "12px 26px",
                    borderRadius: 14,
                    backgroundColor: QASHR_COLORS.alaihBg,
                    border: `1.5px solid ${QASHR_COLORS.alaihBorder}`,
                    color: QASHR_COLORS.alaih,
                    fontSize: 30,
                    fontWeight: 700,
                  }}
                >
                  Pelaku
                </div>
              </div>
            </EditorialCard>
          </div>

          <div
            style={{
              opacity: s(QASHR_CUES.scene4.cardMaushufAlaAt),
              transform: `translateY(${(1 - s(QASHR_CUES.scene4.cardMaushufAlaAt)) * 18}px)`,
            }}
          >
            <EditorialCard
              style={{
                padding: "48px 44px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 20,
              }}
            >
              <ArabicText size={58} color={QASHR_COLORS.text}>
                قَصْرُ مَوْصُوفٍ عَلَى صِفَةٍ
              </ArabicText>
              <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <div
                  style={{
                    padding: "12px 26px",
                    borderRadius: 14,
                    backgroundColor: QASHR_COLORS.maqshurBg,
                    border: `1.5px solid ${QASHR_COLORS.maqshurBorder}`,
                    color: QASHR_COLORS.maqshur,
                    fontSize: 30,
                    fontWeight: 700,
                  }}
                >
                  Pelaku
                </div>
                <svg width="48" height="24" viewBox="0 0 48 24" fill="none">
                  <path
                    d="M4 12H42M42 12L32 4M42 12L32 20"
                    stroke={QASHR_COLORS.textSubtle}
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div
                  style={{
                    padding: "12px 26px",
                    borderRadius: 14,
                    backgroundColor: QASHR_COLORS.alaihBg,
                    border: `1.5px solid ${QASHR_COLORS.alaihBorder}`,
                    color: QASHR_COLORS.alaih,
                    fontSize: 30,
                    fontWeight: 700,
                  }}
                >
                  Sifat
                </div>
              </div>
            </EditorialCard>
          </div>
        </div>
      )}

      {/* Sub-scene 4C: Khusus Idhafi — Kondisi Lawan Bicara */}
      {isSubC && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 28,
            opacity: interpolate(frame, [subBEnd, subBEnd + 14], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <SubHeader
            step="Sudut Pandang 3 · Khusus Idhafi"
            title="Kondisi Lawan Bicara"
          />

          {/* 1. Qashr Ifrad */}
          <div
            style={{
              opacity: s(QASHR_CUES.scene4.cardIfradAt),
              transform: `translateY(${(1 - s(QASHR_CUES.scene4.cardIfradAt)) * 18}px)`,
            }}
          >
            <EditorialCard
              style={{
                padding: "32px 36px",
                display: "flex",
                alignItems: "center",
                gap: 28,
              }}
            >
              <div
                style={{
                  width: 112,
                  height: 92,
                  borderRadius: 18,
                  backgroundColor: QASHR_COLORS.maqshurBg,
                  border: `1px solid ${QASHR_COLORS.maqshurBorder}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <svg width="86" height="54" viewBox="0 0 86 54" fill="none">
                  <circle cx="14" cy="16" r="7" fill={QASHR_COLORS.textSubtle} />
                  <circle cx="14" cy="38" r="7" fill={QASHR_COLORS.textSubtle} />
                  <path
                    d="M28 27H54M54 27L46 19M54 27L46 35"
                    stroke={QASHR_COLORS.maqshur}
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="70" cy="27" r="9" fill={QASHR_COLORS.maqshur} />
                </svg>
              </div>
              <div style={{ flex: 1 }}>
                <ArabicText
                  size={52}
                  color={QASHR_COLORS.maqshur}
                  style={{ textAlign: "right", lineHeight: 1.5 }}
                >
                  قَصْرُ إِفْرَادٍ
                </ArabicText>
                <div style={{ fontSize: 27, color: QASHR_COLORS.textMuted, marginTop: 4 }}>
                  2 hal digabung → ditunggalkan jadi 1
                </div>
              </div>
            </EditorialCard>
          </div>

          {/* 2. Qashr Qalb */}
          <div
            style={{
              opacity: s(QASHR_CUES.scene4.cardQalbAt),
              transform: `translateY(${(1 - s(QASHR_CUES.scene4.cardQalbAt)) * 18}px)`,
            }}
          >
            <EditorialCard
              style={{
                padding: "32px 36px",
                display: "flex",
                alignItems: "center",
                gap: 28,
              }}
            >
              <div
                style={{
                  width: 112,
                  height: 92,
                  borderRadius: 18,
                  backgroundColor: QASHR_COLORS.alaihBg,
                  border: `1px solid ${QASHR_COLORS.alaihBorder}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <svg width="86" height="54" viewBox="0 0 86 54" fill="none">
                  <path
                    d="M18 18H68M68 18L58 10"
                    stroke={QASHR_COLORS.textSubtle}
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M68 36H18M18 36L28 44"
                    stroke={QASHR_COLORS.alaih}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div style={{ flex: 1 }}>
                <ArabicText
                  size={52}
                  color={QASHR_COLORS.alaih}
                  style={{ textAlign: "right", lineHeight: 1.5 }}
                >
                  قَصْرُ قَلْبٍ
                </ArabicText>
                <div style={{ fontSize: 27, color: QASHR_COLORS.textMuted, marginTop: 4 }}>
                  Keyakinan terbalik → dibalikkan panahnya
                </div>
              </div>
            </EditorialCard>
          </div>

          {/* 3. Qashr Ta'yin */}
          <div
            style={{
              opacity: s(QASHR_CUES.scene4.cardTayinAt),
              transform: `translateY(${(1 - s(QASHR_CUES.scene4.cardTayinAt)) * 18}px)`,
            }}
          >
            <EditorialCard
              style={{
                padding: "32px 36px",
                display: "flex",
                alignItems: "center",
                gap: 28,
              }}
            >
              <div
                style={{
                  width: 112,
                  height: 92,
                  borderRadius: 18,
                  backgroundColor: QASHR_COLORS.surfaceSoft,
                  border: `1px solid ${QASHR_COLORS.borderStrong}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <svg width="86" height="54" viewBox="0 0 86 54" fill="none">
                  <rect
                    x="10"
                    y="12"
                    width="26"
                    height="30"
                    rx="7"
                    stroke={QASHR_COLORS.maqshur}
                    strokeWidth="3"
                    fill={QASHR_COLORS.maqshurBg}
                  />
                  <text
                    x="23"
                    y="34"
                    textAnchor="middle"
                    fill={QASHR_COLORS.maqshur}
                    fontSize="18"
                    fontWeight="700"
                  >
                    A
                  </text>
                  <rect
                    x="50"
                    y="12"
                    width="26"
                    height="30"
                    rx="7"
                    stroke={QASHR_COLORS.borderStrong}
                    strokeWidth="2.5"
                    strokeDasharray="4 3"
                  />
                  <text
                    x="63"
                    y="34"
                    textAnchor="middle"
                    fill={QASHR_COLORS.textSubtle}
                    fontSize="18"
                    fontWeight="600"
                  >
                    B
                  </text>
                </svg>
              </div>
              <div style={{ flex: 1 }}>
                <ArabicText
                  size={52}
                  color={QASHR_COLORS.text}
                  style={{ textAlign: "right", lineHeight: 1.5 }}
                >
                  قَصْرُ تَعْيِينٍ
                </ArabicText>
                <div style={{ fontSize: 27, color: QASHR_COLORS.textMuted, marginTop: 4 }}>
                  Ragu antara A/B → dipastikan satu
                </div>
              </div>
            </EditorialCard>
          </div>
        </div>
      )}
    </div>
  );
};

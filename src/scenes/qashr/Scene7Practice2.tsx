import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { QASHR_COLORS, QASHR_CUES, secToFrame } from "../../data/qashrTimeline";
import { ArabicText, EditorialCard } from "./QashrLayout";

export const Scene7Practice2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({ frame, fps, config: { damping: 18, stiffness: 85 } });
  const toolsOn = Math.max(
    0,
    spring({
      frame: frame - secToFrame(QASHR_CUES.scene7.highlightToolsAt),
      fps,
      config: { damping: 18, stiffness: 85 },
    }),
  );
  const maqshurOn = Math.max(
    0,
    spring({
      frame: frame - secToFrame(QASHR_CUES.scene7.tagMaqshurAt),
      fps,
      config: { damping: 18, stiffness: 85 },
    }),
  );
  const alaihOn = Math.max(
    0,
    spring({
      frame: frame - secToFrame(QASHR_CUES.scene7.tagAlaihAt),
      fps,
      config: { damping: 18, stiffness: 85 },
    }),
  );
  const analysisOn = Math.max(
    0,
    spring({
      frame: frame - secToFrame(QASHR_CUES.scene7.analysisCardAt),
      fps,
      config: { damping: 18, stiffness: 85 },
    }),
  );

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
          Praktik Ijro&apos; · Contoh 2
        </div>
        <div style={{ fontSize: 48, fontWeight: 800, color: QASHR_COLORS.text }}>
          QS. Ali &apos;Imran : 144
        </div>
      </div>

      {/* Ayat utama */}
      <EditorialCard
        style={{
          padding: "56px 36px",
          borderTop: `6px solid ${QASHR_COLORS.maqshur}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 32,
        }}
      >
        <div
          dir="rtl"
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            gap: 18,
          }}
        >
          <span
            style={{
              padding: "8px 18px",
              borderRadius: 16,
              backgroundColor:
                toolsOn > 0.1 ? QASHR_COLORS.surfaceSoft : "transparent",
              border:
                toolsOn > 0.1
                  ? `2px solid ${QASHR_COLORS.borderStrong}`
                  : "2px solid transparent",
            }}
          >
            <ArabicText size={76} color={QASHR_COLORS.text}>
              وَمَا
            </ArabicText>
          </span>

          <span
            style={{
              padding: "8px 24px",
              borderRadius: 18,
              backgroundColor:
                maqshurOn > 0.1 ? QASHR_COLORS.maqshurBg : "transparent",
              border:
                maqshurOn > 0.1
                  ? `2px solid ${QASHR_COLORS.maqshurBorder}`
                  : "2px solid transparent",
            }}
          >
            <ArabicText size={80} color={QASHR_COLORS.maqshur}>
              مُحَمَّدٌ
            </ArabicText>
          </span>

          <span
            style={{
              padding: "8px 18px",
              borderRadius: 16,
              backgroundColor:
                toolsOn > 0.1 ? QASHR_COLORS.surfaceSoft : "transparent",
              border:
                toolsOn > 0.1
                  ? `2px solid ${QASHR_COLORS.borderStrong}`
                  : "2px solid transparent",
            }}
          >
            <ArabicText size={76} color={QASHR_COLORS.text}>
              إِلَّا
            </ArabicText>
          </span>

          <span
            style={{
              padding: "8px 24px",
              borderRadius: 18,
              backgroundColor:
                alaihOn > 0.1 ? QASHR_COLORS.alaihBg : "transparent",
              border:
                alaihOn > 0.1
                  ? `2px solid ${QASHR_COLORS.alaihBorder}`
                  : "2px solid transparent",
            }}
          >
            <ArabicText size={80} color={QASHR_COLORS.alaih}>
              رَسُولٌ
            </ArabicText>
          </span>
        </div>

        {/* Badge perangkat + unsur */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              opacity: toolsOn,
              padding: "10px 22px",
              borderRadius: 999,
              backgroundColor: QASHR_COLORS.surfaceSoft,
              border: `1.5px solid ${QASHR_COLORS.borderStrong}`,
              fontSize: 24,
              fontWeight: 700,
              color: QASHR_COLORS.text,
            }}
          >
            Perangkat: مَا ... إِلَّا
          </div>
          <div
            style={{
              opacity: maqshurOn,
              padding: "10px 22px",
              borderRadius: 999,
              backgroundColor: QASHR_COLORS.maqshur,
              color: "#FFFFFF",
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            مُحَمَّدٌ · Maqshur (Zat)
          </div>
          <div
            style={{
              opacity: alaihOn,
              padding: "10px 22px",
              borderRadius: 999,
              backgroundColor: QASHR_COLORS.alaih,
              color: "#FFFFFF",
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            رَسُولٌ · Maqshur &apos;Alaih (Sifat Rasul, bukan abadi)
          </div>
        </div>
      </EditorialCard>

      {/* Kartu analisis */}
      <div
        style={{
          opacity: analysisOn,
          transform: `translateY(${(1 - analysisOn) * 18}px)`,
        }}
      >
        <EditorialCard
          style={{
            padding: "36px 40px",
            display: "flex",
            flexDirection: "column",
            gap: 18,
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
                backgroundColor: QASHR_COLORS.surfaceSoft,
                border: `1.5px solid ${QASHR_COLORS.borderStrong}`,
              }}
            >
              Jalan: Nafyi &amp; Istitsna&apos;
            </span>
            <span style={{ color: QASHR_COLORS.borderStrong }}>•</span>
            <ArabicText size={40} color={QASHR_COLORS.alaih} style={{ lineHeight: 1.4 }}>
              قَصْرٌ إِضَافِيٌّ
            </ArabicText>
            <span style={{ color: QASHR_COLORS.borderStrong }}>•</span>
            <ArabicText size={40} color={QASHR_COLORS.text} style={{ lineHeight: 1.4 }}>
              قَصْرُ مَوْصُوفٍ عَلَى صِفَةٍ
            </ArabicText>
          </div>
        </EditorialCard>
      </div>
    </div>
  );
};

import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { QASHR_COLORS, QASHR_CUES, QASHR_FONTS, secToFrame } from "../../data/qashrTimeline";
import { EditorialCard } from "./QashrLayout";

const TargetChip: React.FC<{ children: React.ReactNode; active: boolean }> = ({
  children,
  active,
}) => (
  <span
    style={{
      display: "inline-block",
      padding: "4px 14px",
      borderRadius: 10,
      backgroundColor: active ? QASHR_COLORS.alaih : QASHR_COLORS.alaihBg,
      color: active ? "#FFFFFF" : QASHR_COLORS.alaih,
      border: `1.5px solid ${active ? QASHR_COLORS.alaih : QASHR_COLORS.alaihBorder}`,
      fontWeight: 700,
      fontSize: 24,
      margin: "0 4px",
    }}
  >
    {children}
  </span>
);

const ArabChip: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span
    dir="rtl"
    style={{
      fontFamily: QASHR_FONTS.arabic,
      fontSize: 34,
      fontWeight: 700,
      color: QASHR_COLORS.text,
      padding: "0 6px",
    }}
  >
    {children}
  </span>
);

export const Scene5FourWays: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const w1 = secToFrame(QASHR_CUES.scene5.way1At);
  const w2 = secToFrame(QASHR_CUES.scene5.way2At);
  const w3 = secToFrame(QASHR_CUES.scene5.way3At);
  const w4 = secToFrame(QASHR_CUES.scene5.way4At);

  const activeIndex = frame >= w4 ? 3 : frame >= w3 ? 2 : frame >= w2 ? 1 : frame >= w1 ? 0 : -1;

  const headerSpring = spring({ frame, fps, config: { damping: 18, stiffness: 85 } });

  const ways: {
    num: string;
    arabic: string;
    subtitle: string;
    pattern: (active: boolean) => React.ReactNode;
  }[] = [
    {
      num: "1",
      arabic: "النَّفْيُ وَالِاسْتِثْنَاءُ",
      subtitle: "Nafyi & Istitsna'",
      pattern: (active) => (
        <>
          <ArabChip>مَا</ArabChip> + <span style={{ color: QASHR_COLORS.textSubtle }}>...</span> +{" "}
          <ArabChip>إِلَّا</ArabChip> +{" "}
          <TargetChip active={active}>Target setelah إِلَّا</TargetChip>
        </>
      ),
    },
    {
      num: "2",
      arabic: "إِنَّمَا",
      subtitle: "Innama",
      pattern: (active) => (
        <>
          <ArabChip>إِنَّمَا</ArabChip> +{" "}
          <span style={{ color: QASHR_COLORS.textSubtle }}>...</span> +{" "}
          <TargetChip active={active}>Target wajib di akhir</TargetChip>
        </>
      ),
    },
    {
      num: "3",
      arabic: "لَا / بَلْ / لَكِنْ",
      subtitle: "Huruf 'Athaf",
      pattern: (active) => (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div>
            <TargetChip active={active}>Target</TargetChip> + <ArabChip>لَا</ArabChip>{" "}
            <span style={{ color: QASHR_COLORS.textSubtle }}>...</span>
          </div>
          <div>
            <ArabChip>بَلْ</ArabChip> / <ArabChip>لَكِنْ</ArabChip> +{" "}
            <TargetChip active={active}>Target</TargetChip>
          </div>
        </div>
      ),
    },
    {
      num: "4",
      arabic: "تَقْدِيمُ مَا حَقُّهُ التَّأْخِيرُ",
      subtitle: "Taqdim (Mengedepankan)",
      pattern: (active) => (
        <>
          <TargetChip active={active}>Target dimajukan ke depan</TargetChip> +{" "}
          <span style={{ color: QASHR_COLORS.textSubtle }}>...</span>
        </>
      ),
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 28, width: "100%" }}>
      <div
        style={{
          opacity: headerSpring,
          transform: `translateY(${(1 - headerSpring) * 14}px)`,
          textAlign: "center",
          marginBottom: 8,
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
          Thuruq Al-Qashr
        </div>
        <div style={{ fontSize: 50, fontWeight: 800, color: QASHR_COLORS.text }}>
          Empat Jalan Utama Qashr
        </div>
      </div>

      {ways.map((way, idx) => {
        const isActive = activeIndex === idx;
        const isPast = activeIndex > idx;
        const entrance = Math.max(
          0,
          spring({
            frame: frame - idx * 6,
            fps,
            config: { damping: 18, stiffness: 90 },
          }),
        );

        return (
          <div
            key={way.num}
            style={{
              opacity: entrance * (activeIndex === -1 || isActive || isPast ? 1 : 0.62),
              transform: `translateY(${(1 - entrance) * 14}px) scale(${isActive ? 1.02 : 1})`,
            }}
          >
            <EditorialCard
              style={{
                padding: "28px 34px",
                borderLeft: isActive
                  ? `8px solid ${QASHR_COLORS.alaih}`
                  : `4px solid ${isPast ? QASHR_COLORS.maqshurBorder : QASHR_COLORS.border}`,
                backgroundColor: isActive ? QASHR_COLORS.alaihBg : QASHR_COLORS.surface,
                borderColor: isActive ? QASHR_COLORS.alaihBorder : QASHR_COLORS.border,
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 16,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      backgroundColor: isActive
                        ? QASHR_COLORS.alaih
                        : isPast
                          ? QASHR_COLORS.maqshur
                          : QASHR_COLORS.surfaceSoft,
                      color: isActive || isPast ? "#FFFFFF" : QASHR_COLORS.textMuted,
                      fontSize: 24,
                      fontWeight: 800,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {way.num}
                  </div>
                  <div style={{ fontSize: 26, fontWeight: 700, color: QASHR_COLORS.textMuted }}>
                    {way.subtitle}
                  </div>
                </div>

                <div
                  dir="rtl"
                  style={{
                    fontFamily: QASHR_FONTS.arabic,
                    fontSize: 44,
                    fontWeight: 700,
                    lineHeight: 1.5,
                    color: isActive ? QASHR_COLORS.alaih : QASHR_COLORS.text,
                  }}
                >
                  {way.arabic}
                </div>
              </div>

              <div
                style={{
                  padding: "14px 20px",
                  borderRadius: 16,
                  backgroundColor: isActive ? "#FFFFFF" : QASHR_COLORS.surfaceSoft,
                  border: `1px solid ${isActive ? QASHR_COLORS.alaihBorder : QASHR_COLORS.border}`,
                  fontSize: 26,
                  lineHeight: 1.6,
                  color: QASHR_COLORS.text,
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                {way.pattern(isActive)}
              </div>
            </EditorialCard>
          </div>
        );
      })}
    </div>
  );
};

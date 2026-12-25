import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { QASHR_COLORS, QASHR_CUES, QASHR_FONTS, secToFrame } from "../../data/qashrTimeline";
import { EditorialCard } from "./QashrLayout";

export const Scene8Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({ frame, fps, config: { damping: 18, stiffness: 85 } });
  const s1 = Math.max(
    0,
    spring({
      frame: frame - secToFrame(QASHR_CUES.scene8.step1At),
      fps,
      config: { damping: 18, stiffness: 85 },
    }),
  );
  const s2 = Math.max(
    0,
    spring({
      frame: frame - secToFrame(QASHR_CUES.scene8.step2At),
      fps,
      config: { damping: 18, stiffness: 85 },
    }),
  );
  const s3 = Math.max(
    0,
    spring({
      frame: frame - secToFrame(QASHR_CUES.scene8.step3At),
      fps,
      config: { damping: 18, stiffness: 85 },
    }),
  );

  const steps = [
    {
      num: "1",
      title: "Kenali 4 Jalannya",
      desc: "Nafyi & Istitsna', Innama, 'Athaf, atau Taqdim.",
      accent: QASHR_COLORS.maqshur,
      bg: QASHR_COLORS.maqshurBg,
      border: QASHR_COLORS.maqshurBorder,
      progress: s1,
    },
    {
      num: "2",
      title: "Temukan Targetnya",
      desc: (
        <>
          Tentukan posisi{" "}
          <span
            dir="rtl"
            style={{
              fontFamily: QASHR_FONTS.arabic,
              fontSize: 36,
              fontWeight: 700,
              color: QASHR_COLORS.alaih,
            }}
          >
            الْمَقْصُورُ عَلَيْهِ
          </span>
          .
        </>
      ),
      accent: QASHR_COLORS.alaih,
      bg: QASHR_COLORS.alaihBg,
      border: QASHR_COLORS.alaihBorder,
      progress: s2,
    },
    {
      num: "3",
      title: 'Selipkan kata "HANYA"',
      desc: "Makna ayat langsung terbuka dengan jelas.",
      accent: QASHR_COLORS.text,
      bg: QASHR_COLORS.surfaceSoft,
      border: QASHR_COLORS.borderStrong,
      progress: s3,
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 36, width: "100%" }}>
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
            marginBottom: 10,
          }}
        >
          Rumus Cepat
        </div>
        <div style={{ fontSize: 54, fontWeight: 800, color: QASHR_COLORS.text }}>
          3 Langkah Membaca Qashr
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        {steps.map((step, idx) => (
          <React.Fragment key={step.num}>
            <div
              style={{
                opacity: step.progress,
                transform: `translateY(${(1 - step.progress) * 18}px)`,
              }}
            >
              <EditorialCard
                style={{
                  padding: "36px 40px",
                  display: "flex",
                  alignItems: "center",
                  gap: 28,
                  borderLeft: `8px solid ${step.accent}`,
                  backgroundColor: QASHR_COLORS.surface,
                }}
              >
                <div
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: "50%",
                    backgroundColor: step.bg,
                    border: `2px solid ${step.border}`,
                    color: step.accent,
                    fontSize: 34,
                    fontWeight: 800,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {step.num}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <div style={{ fontSize: 36, fontWeight: 800, color: step.accent }}>
                    {step.title}
                  </div>
                  <div style={{ fontSize: 28, color: QASHR_COLORS.textMuted, lineHeight: 1.5 }}>
                    {step.desc}
                  </div>
                </div>
              </EditorialCard>
            </div>

            {idx < steps.length - 1 && (
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  opacity: steps[idx + 1].progress,
                }}
              >
                <svg width="36" height="32" viewBox="0 0 36 32" fill="none">
                  <path
                    d="M18 2V26M18 26L8 16M18 26L28 16"
                    stroke={QASHR_COLORS.textSubtle}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

import { loadFont as loadAmiri } from "@remotion/google-fonts/Amiri";
import { loadFont as loadPlusJakartaSans } from "@remotion/google-fonts/PlusJakartaSans";

const plusJakarta = loadPlusJakartaSans("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

const amiri = loadAmiri("normal", {
  weights: ["400", "700"],
  subsets: ["arabic", "latin"],
});

export const QASHR_FONTS = {
  latin: plusJakarta.fontFamily,
  arabic: amiri.fontFamily,
} as const;

export const QASHR_VIDEO = {
  id: "BabQashr",
  width: 1080,
  height: 1920,
  fps: 30,
  audioSrc: "audio/qashr-full.wav",
  /** Durasi eksak public/audio/qashr-full.wav dari ffprobe (detik). */
  durationSec: 226.8,
  /** 226.8 * 30 = 6804 frame. */
  durationInFrames: Math.round(226.8 * 30),
  /** Jeda hening yang disisipkan antara part1.wav dan part2.wav. */
  partGapSec: 0.6,
  part1DurationSec: 112.35,
  part2DurationSec: 113.85,
} as const;

export const secToFrame = (sec: number): number =>
  Math.round(sec * QASHR_VIDEO.fps);

/**
 * Palet Minimalis Editorial — Light Mode (60-30-10)
 * - 60%: Latar putih kertas hangat #FAF9F6
 * - 30%: Kartu #FFFFFF, teks utama #18181B, teks sekunder #52525B
 * - 10%: Hijau zamrud #0F766E (Al-Maqshur), Terakota #B45309 (Al-Maqshur 'Alaih)
 */
export const QASHR_COLORS = {
  bg: "#FAF9F6",
  grid: "rgba(24, 24, 27, 0.04)",
  surface: "#FFFFFF",
  surfaceSoft: "#F4F2EC",
  border: "#E5E7EB",
  borderStrong: "#D4D4D8",
  text: "#18181B",
  textMuted: "#52525B",
  textSubtle: "#71717A",
  /** Hijau zamrud gelap — khusus Al-Maqshur / konsep utama */
  maqshur: "#0F766E",
  maqshurBg: "#F0FDFA",
  maqshurBorder: "#99F6E4",
  /** Terakota hangat — khusus Al-Maqshur 'Alaih / target "hanya" */
  alaih: "#B45309",
  alaihBg: "#FFFBEB",
  alaihBorder: "#FDE68A",
} as const;

export type SceneTiming = {
  id: string;
  label: string;
  startSec: number;
  endSec: number;
};

/**
 * Timestamp hasil `ffmpeg silencedetect` pada public/audio/qashr-full.wav
 * (durasi total 226.80s). Ubah angka detik di bawah ini bila ingin menggeser
 * transisi atau kemunculan elemen secara mikro.
 *
 * Titik jeda utama terdeteksi (noise=-30dB, d>=0.45s):
 * - Part 1 (0.00 - 112.35s):
 *   6.56-7.03, 8.82-9.29, 27.95-28.57, 34.70-35.51, 47.92-48.59,
 *   50.43-50.97, 52.42-53.12, 71.39-71.87, 73.73-74.30, 78.19-79.12,
 *   91.60-92.44, 96.45-96.91, 107.05-107.59, 112.10-112.98 (jeda Part 1->2)
 * - Part 2 (112.95 - 226.80s):
 *   115.41-115.87, 128.57-129.04, 146.06-146.81, 158.42-159.22,
 *   185.52-186.22, 211.97-212.62, 220.67-221.28
 */
export const QASHR_SCENES = {
  scene1: {
    id: "scene-1-hook",
    label: "Bab Al-Qashr · Pembuka",
    startSec: 0,
    endSec: 28.26,
  },
  scene2: {
    id: "scene-2-tarif",
    label: "01 · Ta'rif & Dua Efek",
    startSec: 28.26,
    endSec: 48.26,
  },
  scene3: {
    id: "scene-3-arkan",
    label: "02 · Dua Unsur Utama",
    startSec: 48.26,
    endSec: 78.65,
  },
  scene4: {
    id: "scene-4-pembagian",
    label: "03 · Tiga Pembagian",
    startSec: 78.65,
    endSec: 112.55,
  },
  scene5: {
    id: "scene-5-jalan",
    label: "04 · Empat Jalan Qashr",
    startSec: 112.55,
    endSec: 158.87,
  },
  scene6: {
    id: "scene-6-praktik-1",
    label: "05 · Praktik Ijro' 1",
    startSec: 158.87,
    endSec: 185.87,
  },
  scene7: {
    id: "scene-7-praktik-2",
    label: "06 · Praktik Ijro' 2",
    startSec: 185.87,
    endSec: 212.29,
  },
  scene8: {
    id: "scene-8-outro",
    label: "07 · Ringkasan Cepat",
    startSec: 212.29,
    endSec: 226.8,
  },
} as const satisfies Record<string, SceneTiming>;

/**
 * Penanda sub-tahap di dalam tiap scene (dalam detik relatif terhadap awal scene).
 */
export const QASHR_CUES = {
  scene1: {
    translationAt: 6.8,
    hanyaHighlightAt: 9.0,
    titleCardAt: 14.0,
  },
  scene2: {
    effect1At: 6.8,
    effect2At: 13.6,
  },
  scene3: {
    maqshurAt: 2.5,
    arrowAt: 9.0,
    alaihAt: 16.5,
  },
  scene4: {
    /** Relatif dari startSec (78.65s): */
    subAEnd: 13.37, // ~92.02s
    subBEnd: 23.31, // ~101.96s
    cardHaqiqiAt: 0.6,
    cardIdhafiAt: 6.8,
    cardSifatAlaAt: 14.0,
    cardMaushufAlaAt: 18.6,
    cardIfradAt: 23.8,
    cardQalbAt: 26.8,
    cardTayinAt: 29.5,
  },
  scene5: {
    /** Relatif dari startSec (112.55s): 4 jalan disorot bergantian */
    way1At: 2.8, // ~115.35s
    way2At: 16.2, // ~128.75s
    way3At: 26.8, // ~139.35s
    way4At: 33.8, // ~146.35s
  },
  scene6: {
    /** Relatif dari startSec (158.87s): animasi pergeseran kata */
    moveWordAt: 3.0,
    badgesAt: 9.5,
    analysisCardAt: 16.5,
  },
  scene7: {
    /** Relatif dari startSec (185.87s): sorot perangkat & unsur */
    highlightToolsAt: 3.4,
    tagMaqshurAt: 6.6,
    tagAlaihAt: 10.6,
    analysisCardAt: 14.8,
  },
  scene8: {
    step1At: 0.6,
    step2At: 4.0,
    step3At: 8.6,
  },
} as const;

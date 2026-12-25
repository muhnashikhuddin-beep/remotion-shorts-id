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
 * Timestamp EKSak hasil transkripsi `whisper.cpp` (model `small`, bahasa `id`)
 * pada public/audio/qashr-full.wav (durasi total 226.80s).
 * Semua angka sub-cue di QASHR_CUES bersifat relatif terhadap startSec scene.
 */
export const QASHR_SCENES = {
  scene1: {
    id: "scene-1-hook",
    label: "Bab Al-Qashr · Pembuka",
    startSec: 0,
    endSec: 14.0,
  },
  scene2: {
    id: "scene-2-tarif",
    label: "01 · Ta'rif & Dua Efek",
    startSec: 14.0,
    endSec: 35.12,
  },
  scene3: {
    id: "scene-3-arkan",
    label: "02 · Dua Unsur Utama",
    startSec: 35.12,
    endSec: 48.24,
  },
  scene4: {
    id: "scene-4-pembagian",
    label: "03 · Tiga Pembagian",
    startSec: 48.24,
    endSec: 112.98,
  },
  scene5: {
    id: "scene-5-jalan",
    label: "04 · Empat Jalan Qashr",
    startSec: 112.98,
    endSec: 158.88,
  },
  scene6: {
    id: "scene-6-praktik-1",
    label: "05 · Praktik Ijro' 1",
    startSec: 158.88,
    endSec: 186.08,
  },
  scene7: {
    id: "scene-7-praktik-2",
    label: "06 · Praktik Ijro' 2",
    startSec: 186.08,
    endSec: 212.32,
  },
  scene8: {
    id: "scene-8-outro",
    label: "07 · Ringkasan Cepat",
    startSec: 212.32,
    endSec: 226.8,
  },
} as const satisfies Record<string, SceneTiming>;

/**
 * Penanda sub-tahap di dalam tiap scene (dalam detik relatif terhadap awal scene),
 * diselaraskan langsung ke kata pertama setiap poin pada hasil Whisper.
 */
export const QASHR_CUES = {
  scene1: {
    /** 3.79s "artinya 'hanya kepada engkau kami menyembah?'" */
    translationAt: 3.6,
    /** 4.78s kata "hanya" diucapkan */
    hanyaHighlightAt: 4.5,
    /** 9.73s "jawabannya ada di satu bab penting... Bab Al-Qashr" */
    titleCardAt: 9.2,
  },
  scene2: {
    /** 30.51s "menetapkan hukum pada hal yang disebut" */
    effect1At: 16.4,
    /** 32.40s "dan menolak hukum itu dari selainnya" */
    effect2At: 18.4,
  },
  scene3: {
    /** 38.56s "Pertama, al-maqshur..." */
    maqshurAt: 3.4,
    /** transisi sebelum unsur 2 */
    arrowAt: 6.3,
    /** 42.16s "Kedua, al-maqshur 'alaih..." */
    alaihAt: 7.0,
  },
  scene4: {
    /** Relatif dari startSec (48.24s): */
    /** 78.72s "Kedua, dilihat dari dua unsurnya." */
    subAEnd: 30.48,
    /** 92.16s "Ketiga, khusus qashr idhafi..." */
    subBEnd: 43.92,
    /** 52.72s "Pertama... qashrun haqiqi" */
    cardHaqiqiAt: 4.4,
    /** 62.88s "Dan ada qashrun idhafi" */
    cardIdhafiAt: 14.6,
    /** 81.44s "pembatasan sifat pada pelaku" */
    cardSifatAlaAt: 33.1,
    /** 86.98s "pembatasan pelaku pada sifat" */
    cardMaushufAlaAt: 38.7,
    /** 96.72s "Jika ia mengira ada dua hal bergabung... ifrad" */
    cardIfradAt: 48.4,
    /** 102.00s "Jika ia meyakini kebalikannya... qalb" */
    cardQalbAt: 53.7,
    /** 107.36s "Dan jika ia masih ragu memilih... ta'yin" */
    cardTayinAt: 59.1,
  },
  scene5: {
    /** Relatif dari startSec (112.98s): */
    /** 119.28s "Satu, nafyi wal istitsna'" */
    way1At: 6.2,
    /** 128.80s "Dua, memakai kata innama" */
    way2At: 15.8,
    /** 135.52s "Tiga, memakai kata sambung la, bal, atau lakin" */
    way3At: 22.5,
    /** 146.48s "Empat, taqdimu ma haqquhut ta'khir" */
    way4At: 33.4,
  },
  scene6: {
    /** Relatif dari startSec (158.88s): */
    /** 166.08s "Karena kata iyyaka ditarik ke depan" */
    moveWordAt: 7.2,
    /** 171.51s "Ibadah sebagai sifat dibatasi hanya kepada Allah..." */
    badgesAt: 12.6,
    /** 175.60s "Maka ini adalah qashrun haqiqi..." */
    analysisCardAt: 16.7,
  },
  scene7: {
    /** Relatif dari startSec (186.08s): */
    /** 192.40s "Jalannya adalah nafyi dan istitsna'..." */
    highlightToolsAt: 6.3,
    /** 196.48s "Target batasannya berada setelah illa..." */
    tagAlaihAt: 10.4,
    /** 200.87s "Artinya, zat nabi Muhammad dibatasi..." */
    tagMaqshurAt: 14.8,
    /** 207.20s "Ini adalah qashrun idhafi..." */
    analysisCardAt: 21.1,
  },
  scene8: {
    /** Relatif dari startSec (212.32s): */
    /** 213.80s "setiap bertemu empat jalan qashr tadi" */
    step1At: 1.5,
    /** 216.08s "cukup cari letak target batasannya" */
    step2At: 3.7,
    /** 218.24s "lalu selipkan kata 'hanya' di sana" */
    step3At: 5.9,
  },
} as const;

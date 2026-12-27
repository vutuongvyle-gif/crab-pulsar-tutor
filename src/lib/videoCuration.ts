const MIN_VIEWS = 50_000;
const MIN_DURATION_SECONDS = 3 * 60;
const MAX_DURATION_SECONDS = 15 * 60;

/**
 * Examples named in the spec, plus the handful of real channels our seeded lessons actually use.
 * Matching is substring/case-insensitive, so e.g. "HOCMAI THCS" still matches "HOCMAI".
 */
const TRUSTED_CHANNELS = ["math antics", "mathantics", "khan academy", "don't memorise", "vtv", "hocmai", "ted-ed", "scribbr", "bro code", "kurzgesagt", "noaa", "national weather service", "nasa"];

function isTrustedChannel(channelTitle: string | null): boolean {
  if (!channelTitle) return false;
  const lower = channelTitle.toLowerCase();
  return TRUSTED_CHANNELS.some((c) => lower.includes(c));
}

interface RawVideoMetadata {
  title: string | null;
  channelTitle: string | null;
  viewCount: number | null;
  durationSeconds: number | null;
}

export interface VideoCurationResult {
  videoId: string;
  title: string | null;
  channelTitle: string | null;
  viewCount: number | null;
  durationSeconds: number | null;
  verifiedChannel: boolean;
  meetsViewThreshold: boolean;
  meetsDuration: boolean;
  /** True only when channel, view count, and duration all pass. */
  verified: boolean;
  /**
   * Best-effort embeddability probe via YouTube's oEmbed endpoint. `false` means the video is
   * deleted/private/embed-blocked (oEmbed returned 404), so the UI should skip the iframe and
   * show the concept-summary fallback instead. Defaults to `true` when the probe itself fails
   * (network blip, rate limit) so a transient error never hides a working video.
   */
  available: boolean;
  /** Where this metadata came from — useful for debugging/transparency, not shown to the student. */
  source: "youtube-api" | "curated-fallback" | "unavailable";
  reasons: string[];
  /** A pre-vetted backup video id to switch to if this one fails to embed. */
  fallbackVideoId?: string;
}

/**
 * Manually-verified metadata for the videos this app actually seeds (see src/data/curriculum.ts),
 * looked up for real (channel name via YouTube's oEmbed endpoint, view count + duration by
 * reading each watch page) rather than guessed. This is the fallback used whenever no
 * `YOUTUBE_API_KEY` is configured, so the quality badges still show honest, real numbers instead
 * of nothing. If a real API key is added, live data always takes priority over this table.
 */
const CURATED_METADATA: Record<string, RawVideoMetadata & { fallbackVideoId?: string }> = {
  "4fMipjAnlRk": {
    title: "Subject-verb agreement | Syntax | Khan Academy",
    channelTitle: "Khan Academy",
    viewCount: 810_111,
    durationSeconds: 293,
    fallbackVideoId: "qXykcBGNvbk",
  },
  qXykcBGNvbk: {
    title: "Subjects and predicates | Syntax | Khan Academy",
    channelTitle: "Khan Academy",
    viewCount: 770_916,
    durationSeconds: 153,
  },
  Ksu1lo312BM: {
    title: "Number sets | Fractions | Pre-Algebra | Khan Academy",
    channelTitle: "Khan Academy",
    viewCount: 365_090,
    durationSeconds: 316,
    fallbackVideoId: "aqsIWLqlDhE",
  },
  aqsIWLqlDhE: {
    title: "Number sets 1 | Fractions | Pre-Algebra | Khan Academy",
    channelTitle: "Khan Academy",
    viewCount: 232_511,
    durationSeconds: 377,
  },
  dAgfnK528RA: {
    title: "Math Antics - Order Of Operations",
    channelTitle: "mathantics",
    viewCount: 9_757_707,
    durationSeconds: 579,
    fallbackVideoId: "SWRCjspjJko",
  },
  SWRCjspjJko: {
    title: "Order of operations",
    channelTitle: "Math Meeting",
    viewCount: 39_738,
    durationSeconds: 405,
  },
  CKgCahkAkQ8: {
    title: "Cấu trúc câu trong tiếng Anh | Ngữ Pháp Tiếng Anh Cơ Bản",
    channelTitle: "Imax Toeic Official",
    viewCount: 145_348,
    durationSeconds: 625,
  },
  HMOLi8zYJts: {
    title: "Toán Lớp 6 | Tập Hợp. Phần Tử Của Tập Hợp",
    channelTitle: "Thầy Giang - Học Toán Không Khó",
    viewCount: 25_364,
    durationSeconds: 351,
  },
  // w2-wed-powers-of-ten, read from the YouTube watch pages on 2026-11-21.
  Xvsqv2oO2ac: {
    title: "Introduction to powers of 10",
    channelTitle: "Khan Academy",
    viewCount: 72_486,
    durationSeconds: 251,
  },
  cIgA5p4F7qQ: {
    title: "Bài 5. Lũy thừa với số mũ tự nhiên (Khái niệm)- Toán lớp 6 (SGK mới) - OLM.vn",
    channelTitle: "Học trực tuyến OLM",
    viewCount: 21_873,
    durationSeconds: 254,
  },
  // Week 2 (WEEK_META, w2 Thursday and Sunday), read from the YouTube watch pages on 2026-11-21.
  "-zUmvpkhvW8": {
    title: "Math Antics - Intro To Exponents (aka Indices)",
    channelTitle: "mathantics",
    viewCount: 2_164_398,
    durationSeconds: 604,
  },
  AmFMJC45f1Q: {
    title: "Exponential growth: How folding paper can get you to the Moon",
    channelTitle: "TED-Ed",
    viewCount: 7_052_500,
    durationSeconds: 229,
  },
  LkhPRz7Hocg: {
    title: "Algebra Basics: Laws Of Exponents - Math Antics",
    channelTitle: "mathantics",
    viewCount: 4_023_289,
    durationSeconds: 826,
  },
  "1i7WMzegGD4": {
    title: "Bài 5. Lũy thừa với số mũ tự nhiên (Nhân chia lũy thừa cùng cơ số)- Toán lớp 6 (SGK mới) - OLM.vn",
    channelTitle: "Học trực tuyến OLM",
    viewCount: 14_426,
    durationSeconds: 232,
  },
  // Week 7, read from the YouTube watch pages on 2026-11-21.
  yiREqzDsMP8: {
    title: "Math Antics - Quadrilaterals",
    channelTitle: "mathantics",
    viewCount: 2_897_036,
    durationSeconds: 589,
  },
  CudQGkTKFA8: {
    title: "Bài 2. Hình bình hành_Chương 4_SGK 6 mới",
    channelTitle: "Học trực tuyến OLM",
    viewCount: 8_191,
    durationSeconds: 511,
  },
  "0JuNKjiV5o4": {
    title: "Bài 2. Hình thoi_Chương 4_SGK 6 mới",
    channelTitle: "Học trực tuyến OLM",
    viewCount: 8_442,
    durationSeconds: 705,
  },
  hxbdtCKKtAI: {
    title: "Bài 2. Hình chữ nhật_Chương 4_SGK 6 mới",
    channelTitle: "Học trực tuyến OLM",
    viewCount: 10_919,
    durationSeconds: 455,
  },
  // Week 8, read from the YouTube watch pages on 2026-11-21.
  tFhBAeZVTMw: {
    title: "Area of a parallelogram | Perimeter, area, and volume | Geometry | Khan Academy",
    channelTitle: "Khan Academy",
    viewCount: 492_293,
    durationSeconds: 341,
  },
  "j3-XYLnxJDY": {
    title: "Area of a trapezoid | Perimeter, area, and volume | Geometry | Khan Academy",
    channelTitle: "Khan Academy",
    viewCount: 974_284,
    durationSeconds: 288,
  },
  xCdxURXMdFY: {
    title: "Math Antics - Area",
    channelTitle: "mathantics",
    viewCount: 8_160_291,
    durationSeconds: 626,
  },
  "s-ccjkJex00": {
    title: "Bài 3. Chu vi, diện tích hình thoi, hình bình hành_Chương 4_SGK 6 mới",
    channelTitle: "Học trực tuyến OLM",
    viewCount: 5_784,
    durationSeconds: 464,
  },
  g608zgQ6ZBE: {
    title: "Bài 3. Chu vi, diện tích hình thang_Chương 4_SGK 6 mới",
    channelTitle: "Học trực tuyến OLM",
    viewCount: 3_950,
    durationSeconds: 246,
  },
  // Week 9, read from the YouTube watch pages on 2026-11-21.
  AIb5x7fmtvE: {
    title: "Area and perimeter word problem: width of a dog pen | Khan Academy",
    channelTitle: "Khan Academy",
    viewCount: 398_029,
    durationSeconds: 194,
  },
  "5oD-7oE2aOI": {
    title: "Bài 3. Chu vi, diện tích hình vuông, hình chữ nhật_Chương 4_SGK 6 mới",
    channelTitle: "Học trực tuyến OLM",
    viewCount: 5_328,
    durationSeconds: 309,
  },
  AAY1bsazcgM: {
    title: "Math Antics - Perimeter",
    channelTitle: "mathantics",
    viewCount: 4_336_823,
    durationSeconds: 448,
  },
  // w6-mon-verb-tense-consistency, read from the YouTube watch page on 2026-11-21.
  tpPVWcwWobo: {
    title: "Verb tense consistency",
    channelTitle: "The University of Notre Dame Australia",
    viewCount: 11_462,
    durationSeconds: 304,
  },
  // Week 6 English (Tuesday, Saturday), read from the YouTube watch pages on 2026-11-21.
  Mxblg8xKBoc: {
    title: "Forming comparative and superlative modifiers | The parts of speech | Grammar | Khan Academy",
    channelTitle: "Khan Academy",
    viewCount: 150_946,
    durationSeconds: 460,
  },
  "7sHbB9VQBgo": {
    title: "Adjective order | The parts of speech | Grammar | Khan Academy",
    channelTitle: "Khan Academy",
    viewCount: 269_292,
    durationSeconds: 349,
  },
  // Week 6 STEM (Friday nested loops; session-2 life support), read from the YouTube watch pages on 2026-11-21.
  "tdjDQ-uVjR0": {
    title: "Nested for Loop in Python",
    channelTitle: "Neso Academy",
    viewCount: 72_605,
    durationSeconds: 569,
  },
  THFdq7T0RRk: {
    title: "Lập trình Python - 19. Vòng lặp lồng nhau trong Lập trình Python",
    channelTitle: "TITV",
    viewCount: 29_993,
    durationSeconds: 421,
  },
  MB68LeUOvZI: {
    title: "NASA ScienceCasts: ECLSS on Station",
    channelTitle: "NASA Science",
    viewCount: 9_831,
    durationSeconds: 258,
  },
  "5ljV0Vxu00M": {
    title: "How does the space station never run out of oxygen? - Alvaro Romero-Calvo and Theo St Francis",
    channelTitle: "TED-Ed",
    viewCount: 431_454,
    durationSeconds: 371,
  },
  lJJ_tpiclcc: {
    title: "Cuộc sống không trọng lực của phi hành đoàn Artemis II bên trong tàu vũ trụ Orion | VTV",
    channelTitle: "Ấn tượng VTV",
    viewCount: 25_854,
    durationSeconds: 337,
  },
  ynv60pm6QdU: {
    title: "Samantha Cristoforetti interviews Melissa scientists from space",
    channelTitle: "European Space Agency, ESA",
    viewCount: 6_530,
    durationSeconds: 519,
  },
  "6uYdXkS6Bwk": {
    title: "Bài 6. Thứ tự thực hiện phép tính. Toán lớp 6. SGK mới",
    channelTitle: "Học trực tuyến OLM",
    viewCount: 34_449,
    durationSeconds: 453,
  },
  // w7-mon-pronoun-agreement, checked 2026-12-27 (oEmbed 200, watch page ~580K views, 4:07).
  j9kIACViG60: {
    title: "Pronoun-antecedent agreement | Syntax | Khan Academy",
    channelTitle: "Khan Academy",
    viewCount: 580_000,
    durationSeconds: 247,
  },
  // w7-tue-strong-conclusions, checked 2026-12-27 (oEmbed 200, watch page ~745K views, 3:50).
  "2UElC_YZ0Eo": {
    title: "How to Write a Strong Essay Conclusion | Scribbr 🎓",
    channelTitle: "Scribbr",
    viewCount: 745_000,
    durationSeconds: 230,
  },
  // w7-fri-string-methods, checked 2026-12-27 (oEmbed 200).
  tb6EYiHtcXU: {
    title: "String methods in Python are easy! 〰️",
    channelTitle: "Bro Code",
    viewCount: 316_000,
    durationSeconds: 726,
  },
  TOSpEvVM1OY: {
    title: "Lập trình Python - 20. Kiểu dữ liệu String trong Lập trình Python",
    channelTitle: "TITV",
    viewCount: 41_000,
    durationSeconds: null,
  },
  // w7-sat-dialogue-punctuation, checked 2026-12-27 (oEmbed 200, watch page ~269K views, ~3:00).
  uYoX_Qyknao: {
    title: "Commas in dialogue | Punctuation | Grammar | Khan Academy",
    channelTitle: "Khan Academy",
    viewCount: 269_000,
    durationSeconds: 180,
  },
  // Week 7 S2 Aerospace & Space Weather (Fri/Sat/Sun), checked 2026-12-27 (all oEmbed 200).
  oHHSSJDJ4oo: {
    title: "Could Solar Storms Destroy Civilization? Solar Flares & Coronal Mass Ejections",
    channelTitle: "Kurzgesagt – In a Nutshell",
    viewCount: 15_000_000,
    durationSeconds: 558,
  },
  lr0wkANIC7c: {
    title: "Bão Mặt Trời và những điều KỲ LẠ | Kiến Thức Thú Vị | Hoạt Hình Giáo Dục",
    channelTitle: "Hoạt Hình Khám Phá Khoa Học Cùng Dr.Binocs",
    viewCount: 30_000,
    durationSeconds: null,
  },
  OxJJdyPmC3Y: {
    title: "NCEP: Space Weather Prediction Center",
    channelTitle: "NOAA Weather Partners",
    viewCount: null,
    durationSeconds: 516,
  },
  Pzsw6j2i5UU: {
    title: "Hiện tượng cực quang hiếm gặp là dấu vết của 1 cơn bão mặt trời rất mạnh | VTV24",
    channelTitle: "VTV24",
    viewCount: null,
    durationSeconds: null,
  },
  caHYgTf6tO8: {
    title: "Space Weather Impacts: Power",
    channelTitle: "National Weather Service (NWS)",
    viewCount: null,
    durationSeconds: null,
  },
  R2PyHSPi9aY: {
    title: "Bão mặt trời mạnh nhất 20 năm tấn công Trái Đất | VTVWDB",
    channelTitle: "VTV Thời Tiết",
    viewCount: 1_900,
    durationSeconds: null,
  },
  // Week 8 English (Mon/Tue/Sat), checked 2026-12-27 (all oEmbed 200).
  "2l2FgUrln1A": {
    title: "Parallel structure | Syntax | Khan Academy",
    channelTitle: "Khan Academy",
    viewCount: 647_000,
    durationSeconds: 305,
  },
  msaynBwwxkA: {
    title: "How to Write an Eye-Catching Essay Introduction | Scribbr 🎓",
    channelTitle: "Scribbr",
    viewCount: 1_600_000,
    durationSeconds: 273,
  },
  CpDTxvxuFpM: {
    title: "How to use Transition Words and Sentences in Essays | Scribbr 🎓",
    channelTitle: "Scribbr",
    viewCount: 326_000,
    durationSeconds: null,
  },
  // w8-fri-debugging (Python debugging & exceptions, EN + VI), checked 2026-12-27 (oEmbed 200).
  "V_NXT2-QIlE": {
    title: "Learn Python EXCEPTION HANDLING in 5 minutes! 🚦",
    channelTitle: "Bro Code",
    viewCount: null,
    durationSeconds: null,
  },
  "gaYm8EUCQ-k": {
    title: "Python 13 - Các lỗi trong python",
    channelTitle: "JMaster IO",
    viewCount: null,
    durationSeconds: null,
  },
  // Week 8 S2 Aerospace & Magnetosphere/Aurora (Fri/Sat/Sun, EN + VI), checked 2026-12-27 (all oEmbed 200).
  "o4FSg-90XlA": {
    title: "NASA ScienceCasts: Earth's Magnetosphere",
    channelTitle: "NASA Science",
    viewCount: 275_000,
    durationSeconds: null,
  },
  "51VunCosKII": {
    title: "Từ trường của Trái Đất đến từ đâu? Tại sao từ trường Trái Đất là chìa khóa cho sự sống? - Thiên Văn",
    channelTitle: "Together with Physics",
    viewCount: null,
    durationSeconds: null,
  },
  GgRCkduKCLE: {
    title: "Magnetic field lines (& their properties)",
    channelTitle: "Khan Academy India - English",
    viewCount: 379_000,
    durationSeconds: null,
  },
  fKZw8QbcxAY: {
    title: "Từ Trường Của Nam Châm Là Gì? 🔍 Kiến Thức Trọng Tâm & Thí Nghiệm Thực Tế | KHTN 7",
    channelTitle: "HOCMAI THCS",
    viewCount: null,
    durationSeconds: null,
  },
  czMh3BnHFHQ: {
    title: "What is an aurora? - Michael Molina",
    channelTitle: "TED-Ed",
    viewCount: 3_700_000,
    durationSeconds: null,
  },
  dvuFg6EJVng: {
    title: "Vì sao có cực quang? Giải thích bằng từ trường Trái Đất | KHTN 7",
    channelTitle: "Minh Tường Đoàn",
    viewCount: null,
    durationSeconds: null,
  },
  // Week 9 English (Mon/Tue/Sat), checked 2026-12-27 (all oEmbed 200).
  bGz1acC3Wew: {
    title: "Common and proper nouns | The parts of speech | Grammar | Khan Academy",
    channelTitle: "Khan Academy",
    viewCount: null,
    durationSeconds: null,
    fallbackVideoId: "WqK2ArLX8fQ",
  },
  NXO3KT8bne4: {
    title: "What is an argument? | Reading | Khan Academy",
    channelTitle: "Khan Academy",
    viewCount: null,
    durationSeconds: null,
    fallbackVideoId: "VZKUeEBryOk",
  },
  xM7sAD_oEDk: {
    title: "5 Steps of the Academic Writing Process | Scribbr 🎓",
    channelTitle: "Scribbr",
    viewCount: null,
    durationSeconds: null,
  },
  // w9-fri-mini-project (Python synthesis, EN + VI), checked 2026-12-27 (oEmbed 200).
  zehwgTB0vV8: {
    title: "Create a QUIZ GAME with Python 💯",
    channelTitle: "Bro Code",
    viewCount: 333_000,
    durationSeconds: 567,
    fallbackVideoId: "yUrYouDQZL8",
  },
  KXBEiDCpPCM: {
    title: "Bài tập #Python tự luyện -Bài 45: Viết hàm máy tính đơn giản cho hai số thực|#Kteam #Howkteam",
    channelTitle: "K team",
    viewCount: 2_600,
    durationSeconds: null,
  },
  // Week 9 S2 Aerospace & Earth Observation (Fri/Sat/Sun, EN + VI), checked 2026-12-27 (all oEmbed 200).
  "11ZI9aqurfA": {
    title: "What Does the Atmosphere Do? Crash Course Geography #6",
    channelTitle: "CrashCourse",
    viewCount: null,
    durationSeconds: null,
  },
  UqcGJ3cWoro: {
    title: "Khám Phá Các Tầng Khí Quyển | Phim Hoạt Hình Mới 2020 | Hoạt Hình Khoa Học Hay Nhất",
    channelTitle: "Hoạt Hình Khám Phá Khoa Học Cùng Dr.Binocs",
    viewCount: 46_000,
    durationSeconds: null,
    fallbackVideoId: "_WE7nltuCp8",
  },
  Yn7ICU3Q4mE: {
    title: "The greenhouse effect | Earth and space science | Khan Academy",
    channelTitle: "Khan Academy",
    viewCount: 49_000,
    durationSeconds: null,
    fallbackVideoId: "SN5-DnOHQmE",
  },
  "5RChxUT7Pr8": {
    title: "Hiệu ứng nhà kính là gì? Trái Đất có đang nóng lên?",
    channelTitle: "BÀI HỌC THÚ VỊ",
    viewCount: 3_000,
    durationSeconds: 420,
    fallbackVideoId: "Hb7X-kC_MjI",
  },
  N0G_3FWOOPA: {
    title: "ESA's Earth Observation Programmes: an introduction",
    channelTitle: "European Space Agency, ESA",
    viewCount: null,
    durationSeconds: null,
    fallbackVideoId: "YSh_S2bHrHE",
  },
  Pilwogoe2mg: {
    title: "Vệ tinh VNREDSat-1 tiếp tục hoạt động, cung cấp ảnh trong 1-2 năm tới | Báo Nhân Dân",
    channelTitle: "Báo Nhân Dân",
    viewCount: null,
    durationSeconds: null,
    fallbackVideoId: "yyWDoFtLo8w",
  },
  // Week 10 Renewable & Space Energy Capstone (Mon–Sun, EN + VI), checked 2026-12-27 (all oEmbed 200).
  "1kUE0BZtTRc": {
    title: "Renewable Energy 101 | National Geographic",
    channelTitle: "National Geographic",
    viewCount: 2_700_000,
    durationSeconds: null,
    fallbackVideoId: "G2lQFo69_hc",
  },
  "2jQIAVsNX90": {
    title: "Bài 50: Năng lượng tái tạo - Khoa học tự nhiên 6 (Sách Kết nối tri thức...) - OLM.VN",
    channelTitle: "Học trực tuyến OLM",
    viewCount: 27_000,
    durationSeconds: null,
    fallbackVideoId: "mVfwYsqZmn8",
  },
  rDkaZWirNME: {
    title: "How Can We Store Renewable Energy?: Crash Course Climate & Energy #4",
    channelTitle: "CrashCourse",
    viewCount: null,
    durationSeconds: null,
    fallbackVideoId: "_ZembIF5xmU",
  },
  bO0a8BWjUgg: {
    title: "Bài 48: Sự chuyển hóa năng lượng - Khoa học tự nhiên 6 (Sách Kết nối tri thức...) - OLM.VN",
    channelTitle: "Học trực tuyến OLM",
    viewCount: null,
    durationSeconds: null,
    fallbackVideoId: "9EoJT6Nq_4A",
  },
  dnFMyX_mrBY: {
    title: "The role of microgrids in the energy transition",
    channelTitle: "Climate Now",
    viewCount: null,
    durationSeconds: null,
    fallbackVideoId: "4L31dHXP6i0",
  },
  NmH0OcZmOJQ: {
    title: "Những thách thức khi chuyển đổi năng lượng tái tạo | VTV24",
    channelTitle: "VTV24",
    viewCount: null,
    durationSeconds: null,
    fallbackVideoId: "RYn1pocdB0Y",
  },
  "5CzuwztCw-E": {
    title: "STEMonstrations: Solar Energy",
    channelTitle: "NASA Johnson",
    viewCount: null,
    durationSeconds: null,
    fallbackVideoId: "HHkMp1D_-KY",
  },
  UAFk6p3_Nas: {
    title: "Phi hành gia lắp đặt các tấm pin mặt trời trên Trạm vũ trụ ISS",
    channelTitle: "Tư liệu VOVTV",
    viewCount: null,
    durationSeconds: null,
  },
  "l-Puj0uyCAg": {
    title: "How Does a Radioisotope Thermoelectric Generator Work? The Seebeck Effect",
    channelTitle: "JPLraw",
    viewCount: null,
    durationSeconds: null,
    fallbackVideoId: "wkVwWtRUqq4",
  },
  sRNeTxHa64w: {
    title: "Hành trình thế kỷ của tàu du hành vũ trụ Voyager 1 của Nasa | Khoa học vũ trụ - Top thú vị |",
    channelTitle: "Top Thú vị",
    viewCount: null,
    durationSeconds: null,
    fallbackVideoId: "g8yrVQNgZC4",
  },
  qPXTslFe00Y: {
    title: "NASA Science - The Surprising Power of a Solar Storm",
    channelTitle: "LittleSDOHMI",
    viewCount: null,
    durationSeconds: null,
    fallbackVideoId: "lxG0VBryhT0",
  },
  xXlCUOKuC8w: {
    title: "Bão Mặt Trời kỷ lục tấn công Trái Đất: Tia lửa khổng lồ hơn 40 giờ, phi hành gia ISS phải trú ẩn",
    channelTitle: "VTC NEWS",
    viewCount: null,
    durationSeconds: null,
    fallbackVideoId: "ZYWkMy8IFOQ",
  },
  txHdY5eeW1k: {
    title: "From Dream to Discovery: Inside NASA",
    channelTitle: "Museum of Science",
    viewCount: null,
    durationSeconds: null,
    fallbackVideoId: "C9p5xXv6w0s",
  },
  pdMD58BxBXA: {
    title: "Những sứ mệnh vũ trụ mang nhiều kỳ vọng trong năm 2025 | VTV24",
    channelTitle: "VTV24",
    viewCount: null,
    durationSeconds: null,
    fallbackVideoId: "dsjgBTJM7zE",
  },
};

/**
 * Best-effort embeddability probe. YouTube's oEmbed endpoint returns 200 for embeddable videos
 * and 404 for deleted/private/embed-disabled ones. Returns `true` on any non-404 outcome
 * (including network errors) so a transient failure never hides a working video — the iframe's
 * own `onError` handler remains the second line of defense for the cases oEmbed can't catch.
 */
async function checkOEmbedAvailable(videoId: string): Promise<boolean> {
  try {
    const res = await fetch(
      `https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${videoId}`)}&format=json`,
      { method: "GET" }
    );
    return res.status !== 404;
  } catch {
    return true;
  }
}

function parseIsoDuration(iso?: string): number | null {
  if (!iso) return null;
  const match = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(iso);
  if (!match) return null;
  const [, h, m, s] = match;
  return Number(h ?? 0) * 3600 + Number(m ?? 0) * 60 + Number(s ?? 0);
}

interface YouTubeApiVideoItem {
  snippet?: { title?: string; channelTitle?: string };
  statistics?: { viewCount?: string };
  contentDetails?: { duration?: string };
}

async function fetchFromYouTubeApi(videoId: string): Promise<RawVideoMetadata | null> {
  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) return null;

  try {
    const res = await fetch(
      `https://www.googleapis.com/youtube/v3/videos?id=${encodeURIComponent(videoId)}&part=snippet,statistics,contentDetails&key=${apiKey}`
    );
    if (!res.ok) return null;

    const data = (await res.json()) as { items?: YouTubeApiVideoItem[] };
    const item = data.items?.[0];
    if (!item) return null;

    return {
      title: item.snippet?.title ?? null,
      channelTitle: item.snippet?.channelTitle ?? null,
      viewCount: item.statistics?.viewCount ? Number(item.statistics.viewCount) : null,
      durationSeconds: parseIsoDuration(item.contentDetails?.duration),
    };
  } catch {
    return null;
  }
}

/**
 * Validates a YouTube video against the curation rules: a trusted educational channel, >50,000
 * views, and a 3–15 minute runtime. Prefers a live YouTube Data API v3 lookup (`YOUTUBE_API_KEY`);
 * without one, falls back to `CURATED_METADATA` for videos this app already knows about, and
 * reports `source: "unavailable"` (never throws) for anything else.
 */
export async function curateVideo(videoId: string): Promise<VideoCurationResult> {
  const [live, available] = await Promise.all([fetchFromYouTubeApi(videoId), checkOEmbedAvailable(videoId)]);
  const curated = CURATED_METADATA[videoId];
  const data: RawVideoMetadata | undefined = live ?? curated;
  const source: VideoCurationResult["source"] = live ? "youtube-api" : curated ? "curated-fallback" : "unavailable";

  if (!data) {
    return {
      videoId,
      title: null,
      channelTitle: null,
      viewCount: null,
      durationSeconds: null,
      verifiedChannel: false,
      meetsViewThreshold: false,
      meetsDuration: false,
      verified: false,
      available,
      source,
      reasons: ["No YOUTUBE_API_KEY configured and no cached metadata for this video."],
    };
  }

  const verifiedChannel = isTrustedChannel(data.channelTitle);
  const meetsViewThreshold = (data.viewCount ?? 0) > MIN_VIEWS;
  const meetsDuration =
    data.durationSeconds != null && data.durationSeconds >= MIN_DURATION_SECONDS && data.durationSeconds <= MAX_DURATION_SECONDS;

  const reasons: string[] = [];
  if (!verifiedChannel) reasons.push(`Channel "${data.channelTitle ?? "unknown"}" is not on the trusted-channel allowlist.`);
  if (!meetsViewThreshold) reasons.push(`View count (${data.viewCount ?? "unknown"}) is below the ${MIN_VIEWS.toLocaleString()} threshold.`);
  if (!meetsDuration) reasons.push(`Duration (${data.durationSeconds ?? "unknown"}s) is outside the 3–15 minute window.`);

  return {
    videoId,
    title: data.title,
    channelTitle: data.channelTitle,
    viewCount: data.viewCount,
    durationSeconds: data.durationSeconds,
    verifiedChannel,
    meetsViewThreshold,
    meetsDuration,
    verified: verifiedChannel && meetsViewThreshold && meetsDuration,
    available,
    source,
    reasons,
    fallbackVideoId: curated?.fallbackVideoId,
  };
}

/** "1234" -> "1.2K", "9757707" -> "9.8M" — for the "⭐ 1.2M views" badge. */
export function formatViewCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, "")}K`;
  return String(n);
}

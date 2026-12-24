export type ServiceCategory = "rutin" | "estetik" | "tindakan";

export interface ClinicService {
  index: string;
  title: string;
  shortTitle: string;
  bookingValue: string;
  category: ServiceCategory;
  categoryLabel: string;
  description: string;
  consultationFocus: readonly string[];
  visualSrc: string;
  visualAlt: string;
  visualWidth: number;
  visualHeight: number;
  visualPosition: string;
  visualCaption: string;
  keywords: string;
}

export interface ClinicSession {
  startMin: number;
  endMin: number;
  timeLabel: string;
  doctor: string;
}

export interface ClinicHourRow {
  dayIndex: number;
  label: string;
  hours: string;
  sessions: readonly ClinicSession[];
  closed?: boolean;
}

export interface ClinicDoctor {
  name: string;
  shifts: ReadonlyArray<{ days: string; hours: string }>;
  defaultDay: string;
  defaultSlot: string;
}

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
const RAW_SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://marlina-dental.vercel.app"
).replace(/\/+$/, "");

export const SITE_URL = `${RAW_SITE_URL}${BASE_PATH}`;

export const CLINIC = {
  name: "Marlina Dental Care",
  officialType: "Klinik Pratama",
  officialFullName: "Klinik Pratama Marlina Dental Care",
  shortName: "MARLINA",
  shortArea: "Klinik Pratama · Pulo Gebang",
  siteUrl: SITE_URL,
  logoSrc: `${BASE_PATH}/images/marlina-logo.jpg`,
  heroImage: `${BASE_PATH}/images/marlina-ruang-praktik.jpg`,
  receptionImage: `${BASE_PATH}/images/marlina-resepsionis.jpg`,
  consultationImage: `${BASE_PATH}/images/marlina-konsultasi.jpg`,
  unitMonitorImage: `${BASE_PATH}/images/marlina-unit-monitor.jpg`,
  whatsappNumber: "6282246365756",
  phoneDisplay: "0822-4636-5756",
  phoneIntl: "+62-822-4636-5756",
  phoneHref: "tel:+6282246365756",
  whatsappBaseUrl: "https://wa.me/6282246365756",
  linktreeUrl: "https://linktr.ee/marlinadentalcare",
  mapsUrl:
    "https://www.google.com/maps/place/Marlina+Dental+Care+Pulogebang/@-6.1965071,106.9543891,17z/data=!3m1!4b1!4m6!3m5!1s0x2e698ba5361297bf:0xdc474997da5b74d6!8m2!3d-6.1965071!4d106.9543891!16s%2Fg%2F11krs5ldyn",
  shortLocation:
    "Pertokoan Blok FD 6, Perumahan Pulo Gebang Permai, Jakarta Timur",
  fullAddress:
    "Pertokoan Blok FD 6, Jl. Flamboyan, Perumahan Pulo Gebang Permai, RT.6/RW.12, Pulo Gebang, Kec. Cakung, Kota Jakarta Timur, DKI Jakarta 13950",
  addressParts: {
    streetAddress:
      "Pertokoan Blok FD 6, Jl. Flamboyan, Perumahan Pulo Gebang Permai, RT.6/RW.12, Pulo Gebang",
    addressLocality: "Cakung, Jakarta Timur",
    addressRegion: "DKI Jakarta",
    postalCode: "13950",
    addressCountry: "ID",
  },
  geo: {
    latitude: -6.1965071,
    longitude: 106.9543891,
  },
  hoursSummary: "Senin - Sabtu, 10.00 - 20.00 WIB",
} as const;

export const BOOKING_SERVICES = [
  "Scaling (Pembersihan Karang Gigi)",
  "Restorasi / Penambalan Gigi",
  "Pemasangan & Perawatan Behel",
  "Perawatan Estetik Gigi",
  "Pencabutan / Pemeriksaan Gigi Umum",
  "Konsultasi & Informasi Estimasi Biaya",
] as const;

export const BOOKING_DAYS = [
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
] as const;

export const BOOKING_SLOTS = [
  { value: "Sesi Pagi / Siang (10.00 - 15.30 WIB)", label: "Sesi Pagi / Siang (sesuai jadwal dokter)" },
  { value: "Sesi Sore / Malam (16.00 - 20.00 WIB)", label: "Sesi Sore / Malam (16.00 - 20.00 WIB)" },
] as const;

export const CLINIC_DOCTORS: readonly ClinicDoctor[] = [
  {
    name: "drg. Lucy Marlina",
    shifts: [
      { days: "Senin & Sabtu", hours: "16.00 - 20.00 WIB" },
      { days: "Rabu", hours: "10.00 - 14.00 WIB" },
    ],
    defaultDay: "Senin",
    defaultSlot: "Sesi Sore / Malam (16.00 - 20.00 WIB)",
  },
  {
    name: "drg. Mega Nur Fitasari",
    shifts: [
      { days: "Kamis", hours: "11.00 - 15.00 WIB" },
      { days: "Selasa & Jumat", hours: "16.00 - 20.00 WIB" },
    ],
    defaultDay: "Kamis",
    defaultSlot: "Sesi Pagi / Siang (10.00 - 15.30 WIB)",
  },
  {
    name: "drg. Aries Mendy",
    shifts: [{ days: "Selasa", hours: "11.00 - 15.30 WIB" }],
    defaultDay: "Selasa",
    defaultSlot: "Sesi Pagi / Siang (10.00 - 15.30 WIB)",
  },
  {
    name: "drg. Dannyar Ysmu",
    shifts: [
      { days: "Senin & Jumat", hours: "11.00 - 15.00 WIB" },
      { days: "Rabu & Kamis", hours: "16.00 - 20.00 WIB" },
      { days: "Sabtu", hours: "13.00 - 15.00 WIB" },
    ],
    defaultDay: "Senin",
    defaultSlot: "Sesi Pagi / Siang (10.00 - 15.30 WIB)",
  },
];

export const SERVICE_TABS: ReadonlyArray<{
  id: string;
  key: "semua" | ServiceCategory;
  label: string;
}> = [
  { id: "tab-semua", key: "semua", label: "Semua" },
  { id: "tab-rutin", key: "rutin", label: "Rutin" },
  { id: "tab-estetik", key: "estetik", label: "Behel & Estetik" },
  { id: "tab-tindakan", key: "tindakan", label: "Tindakan" },
];

export const CLINIC_SERVICES: readonly ClinicService[] = [
  {
    index: "01",
    title: "Scaling (Pembersihan Karang Gigi)",
    shortTitle: "Scaling Karang Gigi",
    bookingValue: "Scaling (Pembersihan Karang Gigi)",
    category: "rutin",
    categoryLabel: "Perawatan rutin",
    description:
      "Pembersihan karang dan plak gigi secara menyeluruh untuk menjaga kesehatan gusi, mengurangi risiko radang, serta menyegarkan napas.",
    consultationFocus: [
      "Pemeriksaan kondisi karang gigi dan tepi gusi secara menyeluruh",
      "Penjelasan estimasi biaya sesuai tingkat penumpukan karang sebelum tindakan",
      "Saran perawatan sikat gigi harian dan jadwal kontrol berkala",
    ],
    visualSrc: `${BASE_PATH}/images/marlina-unit-monitor.jpg`,
    visualAlt: "Dental unit bermonitor di ruang praktik Klinik Pratama Marlina Dental Care Pulo Gebang",
    visualWidth: 900,
    visualHeight: 1600,
    visualPosition: "center 42%",
    visualCaption: "Dental unit dengan layar monitor di Marlina Dental Care",
    keywords: "scaling karang gigi pembersihan rutin gusi plak",
  },
  {
    index: "02",
    title: "Restorasi dan Penambalan Gigi",
    shortTitle: "Restorasi & Tambal",
    bookingValue: "Restorasi / Penambalan Gigi",
    category: "tindakan",
    categoryLabel: "Tindakan",
    description:
      "Penambalan gigi berlubang atau rusak dengan prosedur yang nyaman untuk mengembalikan fungsi kunyah dan melindungi jaringan gigi dari kerusakan lanjutan.",
    consultationFocus: [
      "Pemeriksaan kedalaman lubang serta sensitivitas gigi yang dikeluhkan",
      "Pemilihan bahan tambalan yang sesuai dengan posisi dan warna gigi",
      "Penjelasan langkah perawatan lanjutan bila diperlukan",
    ],
    visualSrc: `${BASE_PATH}/images/marlina-ruang-praktik.jpg`,
    visualAlt: "Ruang praktik Klinik Pratama Marlina Dental Care Pulo Gebang dengan dua dental unit dan sekat kaca buram",
    visualWidth: 1024,
    visualHeight: 575,
    visualPosition: "center center",
    visualCaption: "Ruang tindakan dengan 2 dental unit bersekat kaca privasi",
    keywords: "restorasi tambal gigi berlubang nyeri perbaikan",
  },
  {
    index: "03",
    title: "Pemasangan dan Perawatan Behel",
    shortTitle: "Behel & Ortodonti",
    bookingValue: "Pemasangan & Perawatan Behel",
    category: "estetik",
    categoryLabel: "Ortodonti",
    description:
      "Pemasangan kawat gigi dan kontrol rutin untuk merapikan susunan gigi serta membantu memperbaiki keseimbangan gigitan secara bertahap.",
    consultationFocus: [
      "Evaluasi susunan rahang, ruang gigi, dan tujuan perawatan ortodonti pasien",
      "Rencana tahapan pemasangan serta jadwal kontrol berkala",
      "Penjelasan rincian biaya awal dan jadwal kontrol berkala bersama tim klinik",
    ],
    visualSrc: `${BASE_PATH}/images/marlina-resepsionis.jpg`,
    visualAlt: "Area resepsionis dan ruang tunggu Klinik Pratama Marlina Dental Care",
    visualWidth: 1200,
    visualHeight: 1600,
    visualPosition: "center 46%",
    visualCaption: "Area resepsionis dan ruang tunggu Klinik Pratama Marlina Dental Care",
    keywords: "behel kawat gigi ortodonti orthodontic kontrol rapikan",
  },
  {
    index: "04",
    title: "Perawatan Estetik Gigi",
    shortTitle: "Estetik Gigi",
    bookingValue: "Perawatan Estetik Gigi",
    category: "estetik",
    categoryLabel: "Estetik",
    description:
      "Perawatan untuk memperbaiki tampilan warna maupun bentuk gigi agar terlihat lebih rapi dan selaras secara alami berdasarkan konsultasi dokter.",
    consultationFocus: [
      "Diskusi hasil tampilan gigi yang diinginkan pasien secara realistis",
      "Penyesuaian pilihan perawatan dengan kondisi email gigi dan jaringan gusi saat ini",
      "Panduan menjaga hasil perawatan estetik agar bertahan lebih lama",
    ],
    visualSrc: `${BASE_PATH}/images/marlina-konsultasi.jpg`,
    visualAlt: "Meja konsultasi dokter dan ruang perawatan berpendingin ruangan di Klinik Pratama Marlina Dental Care",
    visualWidth: 768,
    visualHeight: 1024,
    visualPosition: "center 58%",
    visualCaption: "Meja konsultasi dokter dan ruang perawatan berpendingin ruangan",
    keywords: "estetik gigi aesthetic senyum tampilan veneer whitening",
  },
  {
    index: "05",
    title: "Pencabutan dan Pemeriksaan Gigi Umum",
    shortTitle: "Cabut & Pemeriksaan",
    bookingValue: "Pencabutan / Pemeriksaan Gigi Umum",
    category: "tindakan",
    categoryLabel: "Tindakan",
    description:
      "Pemeriksaan menyeluruh untuk keluhan sakit gigi, konsultasi perawatan gigi anak maupun dewasa, hingga tindakan pencabutan apabila diperlukan secara medis.",
    consultationFocus: [
      "Pemeriksaan sumber nyeri atau keluhan sebelum menentukan tindakan",
      "Penjelasan opsi mempertahankan gigi atau pencabutan sesuai kondisi medis",
      "Panduan pemulihan pascatindakan untuk menjaga kenyamanan pasien di rumah",
    ],
    visualSrc: `${BASE_PATH}/images/marlina-ruang-praktik.jpg`,
    visualAlt: "Ruang pemeriksaan dan tindakan Klinik Pratama Marlina Dental Care Pulo Gebang",
    visualWidth: 1024,
    visualHeight: 575,
    visualPosition: "center center",
    visualCaption: "Ruang pemeriksaan dan tindakan Marlina Dental Care Pulo Gebang",
    keywords: "cabut pencabutan pemeriksaan gigi umum sakit keluhan",
  },
];

export interface ClinicPillar {
  index: string;
  title: string;
  description: string;
}

export const CLINIC_BRAND_VOICE = {
  headline: "Harga boleh berbeda, kualitas tetap jadi prioritas.",
  subheadline:
    "Kami menjaga keseimbangan antara kualitas perawatan, keamanan tindakan, dan harga yang wajar.",
  quote:
    "Kami percaya, senyum sehat dimulai dari kualitas layanan dan kepercayaan.",
  ctaLabel: "Konsultasi untuk tahu lebih lanjut",
} as const;

export const CLINIC_PILLARS: readonly ClinicPillar[] = [
  {
    index: "01",
    title: "Bahan Berkualitas",
    description:
      "Menggunakan material berkualitas tinggi yang aman, nyaman, dan tahan lama untuk hasil perawatan terbaik.",
  },
  {
    index: "02",
    title: "Dokter Berlisensi",
    description:
      "Ditangani oleh dokter gigi berlisensi dan berpengalaman dengan standar perawatan profesional.",
  },
  {
    index: "03",
    title: "Klinik Terakreditasi",
    description:
      "Klinik Pratama terakreditasi yang memenuhi standar pelayanan serta keamanan tindakan secara ketat.",
  },
];

export const CLINIC_HOURS: readonly ClinicHourRow[] = [
  {
    dayIndex: 1,
    label: "Senin",
    hours: "11.00 - 15.00 & 16.00 - 20.00 WIB",
    sessions: [
      { startMin: 660, endMin: 900, timeLabel: "11.00 - 15.00", doctor: "drg. Dannyar Ysmu" },
      { startMin: 960, endMin: 1200, timeLabel: "16.00 - 20.00", doctor: "drg. Lucy Marlina" },
    ],
  },
  {
    dayIndex: 2,
    label: "Selasa",
    hours: "11.00 - 15.30 & 16.00 - 20.00 WIB",
    sessions: [
      { startMin: 660, endMin: 930, timeLabel: "11.00 - 15.30", doctor: "drg. Aries Mendy" },
      { startMin: 960, endMin: 1200, timeLabel: "16.00 - 20.00", doctor: "drg. Mega Nur Fitasari" },
    ],
  },
  {
    dayIndex: 3,
    label: "Rabu",
    hours: "10.00 - 14.00 & 16.00 - 20.00 WIB",
    sessions: [
      { startMin: 600, endMin: 840, timeLabel: "10.00 - 14.00", doctor: "drg. Lucy Marlina" },
      { startMin: 960, endMin: 1200, timeLabel: "16.00 - 20.00", doctor: "drg. Dannyar Ysmu" },
    ],
  },
  {
    dayIndex: 4,
    label: "Kamis",
    hours: "11.00 - 15.00 & 16.00 - 20.00 WIB",
    sessions: [
      { startMin: 660, endMin: 900, timeLabel: "11.00 - 15.00", doctor: "drg. Mega Nur Fitasari" },
      { startMin: 960, endMin: 1200, timeLabel: "16.00 - 20.00", doctor: "drg. Dannyar Ysmu" },
    ],
  },
  {
    dayIndex: 5,
    label: "Jumat",
    hours: "11.00 - 15.00 & 16.00 - 20.00 WIB",
    sessions: [
      { startMin: 660, endMin: 900, timeLabel: "11.00 - 15.00", doctor: "drg. Dannyar Ysmu" },
      { startMin: 960, endMin: 1200, timeLabel: "16.00 - 20.00", doctor: "drg. Mega Nur Fitasari" },
    ],
  },
  {
    dayIndex: 6,
    label: "Sabtu",
    hours: "13.00 - 15.00 & 16.00 - 20.00 WIB",
    sessions: [
      { startMin: 780, endMin: 900, timeLabel: "13.00 - 15.00", doctor: "drg. Dannyar Ysmu" },
      { startMin: 960, endMin: 1200, timeLabel: "16.00 - 20.00", doctor: "drg. Lucy Marlina" },
    ],
  },
  {
    dayIndex: 0,
    label: "Minggu & Hari Libur Nasional",
    hours: "Tutup",
    sessions: [],
    closed: true,
  },
];

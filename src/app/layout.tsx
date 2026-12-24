import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { CLINIC, SITE_URL } from "@/data/clinic";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const seoTitle =
  "Klinik Gigi Pulo Gebang | Marlina Dental Care Jakarta Timur";
const seoDescription =
  "Klinik Pratama terakreditasi Marlina Dental Care, Pulo Gebang Permai, Cakung. Dokter berlisensi, layanan scaling, tambal, behel, estetik. Buka 11.00-20.00.";

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: {
    default: seoTitle,
    template: `%s | ${CLINIC.name}`,
  },
  description: seoDescription,
  applicationName: CLINIC.name,
  category: "health",
  keywords: [
    "Marlina Dental Care",
    "Klinik Pratama Marlina Dental Care",
    "klinik gigi Pulo Gebang",
    "dokter gigi Pulo Gebang",
    "klinik gigi Cakung",
    "dokter gigi Jakarta Timur",
    "scaling gigi Pulo Gebang",
    "pasang behel Pulo Gebang",
    "tambal gigi Jakarta Timur",
    "perawatan gigi keluarga Cakung",
  ],
  alternates: {
    canonical: "./",
  },
  icons: {
    icon: [{ url: CLINIC.logoSrc, type: "image/jpeg" }],
    apple: [{ url: CLINIC.logoSrc, type: "image/jpeg" }],
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "./",
    siteName: CLINIC.officialFullName,
    title: seoTitle,
    description: seoDescription,
    images: [
      {
        url: CLINIC.heroImage,
        width: 1024,
        height: 575,
        alt: "Ruang praktik Klinik Pratama Marlina Dental Care Pulo Gebang dengan dua dental unit",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seoTitle,
    description: seoDescription,
    images: [CLINIC.heroImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  other: {
    "geo.region": "ID-JK",
    "geo.placename": "Pulo Gebang, Cakung, Jakarta Timur",
    "geo.position": `${CLINIC.geo.latitude};${CLINIC.geo.longitude}`,
    ICBM: `${CLINIC.geo.latitude}, ${CLINIC.geo.longitude}`,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#551A80",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${fraunces.variable} ${plusJakartaSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}

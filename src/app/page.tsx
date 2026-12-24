import { ClinicLanding } from "@/components/ClinicLanding";
import {
  CLINIC,
  CLINIC_BRAND_VOICE,
  CLINIC_DOCTORS,
  CLINIC_SERVICES,
  SITE_URL,
} from "@/data/clinic";

function buildDentistJsonLd() {
  const origin = new URL(SITE_URL).origin;
  const toAbsolute = (path: string) =>
    path.startsWith("http") ? path : `${origin}${path}`;

  return {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "@id": `${SITE_URL}/#dentist`,
    name: CLINIC.officialFullName,
    alternateName: "Marlina Dental Care Pulogebang",
    slogan: `${CLINIC_BRAND_VOICE.headline} ${CLINIC_BRAND_VOICE.quote}`,
    description:
      "Klinik Pratama terakreditasi di Perumahan Pulo Gebang Permai, Cakung, Jakarta Timur. Ditangani dokter gigi berlisensi dengan material berkualitas untuk scaling, tambal, pasang behel, estetik, dan cabut gigi.",
    url: `${SITE_URL}/`,
    telephone: CLINIC.phoneIntl,
    logo: toAbsolute(CLINIC.logoSrc),
    image: [
      toAbsolute(CLINIC.heroImage),
      toAbsolute(CLINIC.receptionImage),
      toAbsolute(CLINIC.consultationImage),
      toAbsolute(CLINIC.unitMonitorImage),
    ],
    address: {
      "@type": "PostalAddress",
      ...CLINIC.addressParts,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: CLINIC.geo.latitude,
      longitude: CLINIC.geo.longitude,
    },
    hasMap: CLINIC.mapsUrl,
    sameAs: [CLINIC.linktreeUrl],
    medicalSpecialty: "Dentistry",
    isAcceptingNewPatients: true,
    areaServed: [
      { "@type": "Place", name: "Pulo Gebang" },
      { "@type": "Place", name: "Cakung" },
      { "@type": "City", name: "Jakarta Timur" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Thursday", "Friday"],
        opens: "11:00",
        closes: "15:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Tuesday"],
        opens: "11:00",
        closes: "15:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Wednesday"],
        opens: "10:00",
        closes: "14:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday"],
        opens: "13:00",
        closes: "15:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "16:00",
        closes: "20:00",
      },
    ],
    employee: CLINIC_DOCTORS.map((doc) => ({
      "@type": "Person",
      name: doc.name,
      jobTitle: "Dokter Gigi",
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Layanan Perawatan Gigi",
      itemListElement: CLINIC_SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "MedicalProcedure",
          name: service.title,
          description: service.description,
        },
      })),
    },
  };
}

export default function HomePage() {
  const jsonLd = buildDentistJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ClinicLanding />
    </>
  );
}

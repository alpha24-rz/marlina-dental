import type { MetadataRoute } from "next";
import { CLINIC } from "@/data/clinic";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: CLINIC.officialFullName,
    short_name: CLINIC.name,
    description:
      "Klinik gigi keluarga di Perumahan Pulo Gebang Permai, Cakung, Jakarta Timur.",
    start_url: "./",
    display: "browser",
    background_color: "#FAF8FC",
    theme_color: "#551A80",
    lang: "id",
    icons: [
      {
        src: CLINIC.logoSrc,
        sizes: "500x500",
        type: "image/jpeg",
      },
    ],
  };
}


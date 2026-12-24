# marlina-dental

Website Next.js untuk Klinik Pratama Marlina Dental Care (Pertokoan Blok FD 6, Perumahan Pulo Gebang Permai, Cakung, Jakarta Timur).

## Menjalankan Lokal

```bash
npm install
npm run dev
```

## Build Produksi & Konfigurasi SEO

Salin `.env.example` atau atur environment variable saat deploy agar canonical URL, OpenGraph (pratinjau link WhatsApp), `sitemap.xml`, `robots.txt`, dan JSON-LD `Dentist` sesuai dengan domain live:

- `NEXT_PUBLIC_SITE_URL`: URL domain deploy tanpa slash akhir (contoh `https://marlina-dental.vercel.app` atau `https://alpha24-rz.github.io`)
- `NEXT_PUBLIC_BASE_PATH`: kosongkan untuk root domain, atau isi `/marlina-dental` jika deploy di subpath GitHub Pages

```bash
npm run build
```

Hasil ekspor statis tersedia di folder `out/` (termasuk `robots.txt`, `sitemap.xml`, dan `manifest.webmanifest`).

"use client";

import { useEffect, useRef, useState } from "react";
import { CLINIC } from "@/data/clinic";

export function ClinicAtmosphere() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    let rafId: number | null = null;
    const update = () => {
      const node = frameRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom > 0 && rect.top < vh) {
        const progress = (vh - rect.top) / (vh + rect.height);
        setParallaxY((progress - 0.5) * 26);
      }
    };

    const onScroll = () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="suasana"
      className="atmosphere-section"
      aria-labelledby="atmosphere-heading"
    >
      <div className="container">
        <div className="atmosphere-head">
          <div>
            <div className="section-motif" aria-hidden="true">
              <span className="motif-diamond" />
              <span className="motif-rule" />
            </div>
            <h2 id="atmosphere-heading">Fasilitas &amp; ruang klinik</h2>
          </div>
          <p className="section-desc">
            Dokumentasi ruang tunggu, area resepsionis, meja konsultasi, dan ruang tindakan Klinik Pratama Marlina Dental Care di Pertokoan Blok FD 6, Pulo Gebang Permai.
          </p>
        </div>

        <div className="atmosphere-mosaic">
          <figure className="gallery-figure gallery-lead">
            <div ref={frameRef} className="parallax-frame parallax-frame-wide">
              <img
                src={CLINIC.heroImage}
                alt="Ruang praktik Klinik Pratama Marlina Dental Care Pulo Gebang dengan dua dental unit bersekat kaca privasi"
                width={1024}
                height={575}
                loading="lazy"
                className="parallax-img"
                style={{
                  transform: `scale(1.08) translate3d(0, ${parallaxY.toFixed(1)}px, 0)`,
                }}
              />
              <span className="gallery-caption-bar">
                Ruang tindakan utama dengan 2 dental unit bersekat kaca privasi
              </span>
            </div>
          </figure>

          <figure className="gallery-figure gallery-tall">
            <div className="parallax-frame parallax-frame-portrait">
              <img
                src={CLINIC.receptionImage}
                alt="Area resepsionis dan sofa ruang tunggu Klinik Pratama Marlina Dental Care"
                width={1200}
                height={1600}
                loading="lazy"
                className="parallax-img"
                style={{ objectPosition: "16% 46%" }}
              />
              <span className="gallery-caption-bar">
                Resepsionis &amp; ruang tunggu Klinik Pratama Marlina Dental Care
              </span>
            </div>
          </figure>

          <figure className="gallery-figure">
            <div className="parallax-frame parallax-frame-card">
              <img
                src={CLINIC.consultationImage}
                alt="Meja konsultasi dokter dan ruang perawatan berpendingin ruangan di Klinik Pratama Marlina Dental Care"
                width={768}
                height={1024}
                loading="lazy"
                className="parallax-img"
                style={{ objectPosition: "center 55%" }}
              />
              <span className="gallery-caption-bar">
                Area konsultasi dokter &amp; ruang perawatan berpendingin ruangan
              </span>
            </div>
          </figure>

          <figure className="gallery-figure">
            <div className="parallax-frame parallax-frame-card">
              <img
                src={CLINIC.unitMonitorImage}
                alt="Dental unit bermonitor di ruang praktik Klinik Pratama Marlina Dental Care"
                width={900}
                height={1600}
                loading="lazy"
                className="parallax-img"
                style={{ objectPosition: "center 40%" }}
              />
              <span className="gallery-caption-bar">
                Dental unit lengkap dengan monitor pemeriksaan
              </span>
            </div>
          </figure>

          <div className="concept-note-card gallery-note">
            <div>
              <h3>Dokumentasi ruang klinik</h3>
              <p>
                Seluruh foto ruangan pada halaman ini bersumber dari dokumentasi resmi Klinik Pratama Marlina Dental Care di Google Maps. Informasi daftar tarif, program perawatan, serta pembaruan jadwal dokter tersedia melalui kanal resmi klinik.
              </p>
            </div>
            <a
              href={CLINIC.linktreeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link gallery-note-link"
            >
              Kunjungi kanal resmi (@marlinadentalcare)
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

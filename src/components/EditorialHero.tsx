"use client";

import { useEffect, useState } from "react";
import { CLINIC } from "@/data/clinic";

interface EditorialHeroProps {
  statusState: "checking" | "open" | "closed";
  statusText: string;
  onFocusBooking: () => void;
}

export function EditorialHero({
  statusState,
  statusText,
  onFocusBooking,
}: EditorialHeroProps) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    let rafId: number | null = null;
    const update = () => {
      const next = Math.max(0, Math.min(1, window.scrollY / 460));
      setScrollProgress(next);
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

  const scale = 1 - scrollProgress * 0.055;
  const radius = Math.round(scrollProgress * 28);
  const watermarkShift = Math.round(scrollProgress * 44);

  return (
    <section id="top" className="hero-stage">
      <div
        className="hero-frame"
        style={{
          transform: `scale(${scale.toFixed(4)})`,
          borderRadius: `${radius}px`,
        }}
      >
        <img
          src={CLINIC.heroImage}
          alt="Ruang praktik Klinik Pratama Marlina Dental Care Pulo Gebang dengan dua dental unit berpartisi kaca buram"
          width={1024}
          height={575}
          fetchPriority="high"
          className="hero-bg-img"
        />
        <div className="hero-scrim" aria-hidden="true" />

        <div
          className="hero-watermark"
          aria-hidden="true"
          style={{ transform: `translateY(${watermarkShift}px)` }}
        >
          {CLINIC.shortName}
        </div>

        <div className="hero-content">
          <div className="hero-copy-col">
            <p className="hero-location">
              <span className="motif-diamond motif-diamond-light" aria-hidden="true" />
              {CLINIC.shortLocation}
            </p>

            <h1>Perawatan gigi keluarga yang tenang, rapi, dan terjadwal.</h1>

            <p className="hero-lead">
              Melayani pembersihan karang gigi, penambalan, pemasangan behel, perawatan estetik, hingga pencabutan gigi. Jadwalkan kunjungan Anda sebelumnya agar setiap sesi pemeriksaan berlangsung nyaman tanpa waktu tunggu yang lama.
            </p>

            <div className="hero-status" id="clinic-status" data-state={statusState}>
              <span className="status-dot" aria-hidden="true" />
              <span id="clinic-status-text">{statusText}</span>
            </div>

            <div className="hero-actions">
              <a
                href="#reservasi"
                id="hero-booking-cta"
                className="btn-kinetic btn-kinetic-light"
                onClick={onFocusBooking}
              >
                <span>Reservasi Kunjungan</span>
                <span className="btn-kinetic-disc" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M4.5 11.5L11.5 4.5M11.5 4.5H5.75M11.5 4.5V10.25"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </a>

              <a href="#layanan" className="btn btn-outline-light">
                Lihat Daftar Layanan
              </a>
            </div>

            <p className="hero-visual-credit">
              Dokumentasi ruang praktik Klinik Pratama Marlina Dental Care, Pulo Gebang.
            </p>
          </div>
        </div>
      </div>

      <div className="facts-strip" aria-label="Ringkasan operasional klinik">
        <div className="container">
          <dl className="facts-grid">
            <div className="fact-cell">
              <dt>Jam Praktik</dt>
              <dd className="fact-value">Senin - Sabtu</dd>
              <dd className="fact-sub">Dua sesi harian, tutup hari Minggu</dd>
            </div>
            <div className="fact-cell">
              <dt>Tim Dokter</dt>
              <dd className="fact-value">4 Dokter Gigi</dd>
              <dd className="fact-sub">Berlisensi dan berpengalaman</dd>
            </div>
            <div className="fact-cell">
              <dt>Lokasi Klinik</dt>
              <dd className="fact-value">Blok FD 6</dd>
              <dd className="fact-sub">Perumahan Pulo Gebang Permai</dd>
            </div>
            <div className="fact-cell">
              <dt>Reservasi &amp; Informasi</dt>
              <dd className="fact-value fact-value-nowrap">
                <a
                  href={CLINIC.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {CLINIC.phoneDisplay}
                </a>
              </dd>
              <dd className="fact-sub">Konfirmasi jadwal &amp; estimasi biaya</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

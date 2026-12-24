"use client";

import { useEffect, useRef, useState } from "react";

const STATEMENT_WORDS =
  "Pemeriksaan gigi keluarga tidak seharusnya terasa terburu-buru. Mulai dari pembersihan karang gigi rutin hingga perawatan behel dan estetik, setiap kunjungan di Marlina Dental Care dijadwalkan agar pasien mendapat waktu konsultasi yang tenang.".split(
    " "
  );

export function PhilosophyReveal() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) {
      setProgress(1);
      return;
    }

    let rafId: number | null = null;
    const update = () => {
      const node = sectionRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.88;
      const end = vh * 0.25;
      const raw = (start - rect.top) / (start - end);
      setProgress(Math.max(0.2, Math.min(1, raw)));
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
      ref={sectionRef}
      className="philosophy-section"
      aria-label="Pendekatan perawatan Marlina Dental Care"
    >
      <div className="section-watermark" aria-hidden="true">
        MARLINA CARE
      </div>
      <div className="container philosophy-inner">
        <p className="philosophy-eyebrow">
          Klinik Gigi Keluarga, Pulo Gebang, Cakung
        </p>
        <p className="philosophy-statement">
          {STATEMENT_WORDS.map((word, idx) => {
            const threshold = idx / STATEMENT_WORDS.length;
            const visible = progress >= threshold;
            return (
              <span
                key={`${word}-${idx}`}
                className="reveal-word"
                style={{ opacity: visible ? 1 : 0.36 }}
              >
                {word}{" "}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}


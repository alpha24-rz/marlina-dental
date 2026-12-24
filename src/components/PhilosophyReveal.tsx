"use client";

import { useEffect, useRef, useState } from "react";
import { CLINIC_BRAND_VOICE, CLINIC_PILLARS } from "@/data/clinic";

const STATEMENT_WORDS = `${CLINIC_BRAND_VOICE.headline} ${CLINIC_BRAND_VOICE.quote}`.split(" ");

interface PhilosophyRevealProps {
  onFocusBooking?: () => void;
}

export function PhilosophyReveal({ onFocusBooking }: PhilosophyRevealProps) {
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
      setProgress(Math.max(0.24, Math.min(1, raw)));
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
      aria-labelledby="philosophy-heading"
    >
      <div className="section-watermark" aria-hidden="true">
        MARLINA CARE
      </div>
      <div className="container philosophy-inner">
        <h2 id="philosophy-heading" className="philosophy-eyebrow">
          Prinsip Klinik Pratama Marlina Dental Care
        </h2>

        <blockquote className="philosophy-statement">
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
        </blockquote>

        <p className="philosophy-sub">{CLINIC_BRAND_VOICE.subheadline}</p>

        <ol className="pillars-strip">
          {CLINIC_PILLARS.map((pillar) => (
            <li key={pillar.index} className="pillar-item">
              <span className="pillar-index" aria-hidden="true">
                {pillar.index}
              </span>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </li>
          ))}
        </ol>

        <div className="philosophy-cta-row">
          <a
            href="#reservasi"
            className="text-link"
            onClick={() => onFocusBooking?.()}
          >
            {CLINIC_BRAND_VOICE.ctaLabel}
          </a>
        </div>
      </div>
    </section>
  );
}

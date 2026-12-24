"use client";

import { KeyboardEvent, useMemo, useRef, useState } from "react";
import {
  CLINIC_SERVICES,
  SERVICE_TABS,
  type ServiceCategory,
} from "@/data/clinic";

interface TreatmentShowcaseProps {
  onPickService: (bookingValue: string) => void;
  onAnnounce: (message: string) => void;
}

export function TreatmentShowcase({
  onPickService,
  onAnnounce,
}: TreatmentShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<"semua" | ServiceCategory>("semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState<string>(CLINIC_SERVICES[0].index);

  const searchRef = useRef<HTMLInputElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CLINIC_SERVICES.filter((item) => {
      const matchesCat = activeCategory === "semua" || item.category === activeCategory;
      const haystack = `${item.title} ${item.description} ${item.keywords}`.toLowerCase();
      return matchesCat && (!q || haystack.includes(q));
    });
  }, [activeCategory, searchQuery]);

  const activeService =
    filteredServices.find((item) => item.index === selectedIndex) ??
    filteredServices[0] ??
    null;

  const activeTabObj =
    SERVICE_TABS.find((t) => t.key === activeCategory) ?? SERVICE_TABS[0];

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx: number | null = null;
    if (event.key === "ArrowRight") nextIdx = (idx + 1) % SERVICE_TABS.length;
    if (event.key === "ArrowLeft")
      nextIdx = (idx - 1 + SERVICE_TABS.length) % SERVICE_TABS.length;
    if (event.key === "Home") nextIdx = 0;
    if (event.key === "End") nextIdx = SERVICE_TABS.length - 1;

    if (nextIdx !== null) {
      event.preventDefault();
      const target = SERVICE_TABS[nextIdx];
      setActiveCategory(target.key);
      tabRefs.current[nextIdx]?.focus();
    }
  }

  return (
    <section id="layanan" className="services-section">
      <div className="container">
        <div className="services-header">
          <div>
            <div className="section-motif" aria-hidden="true">
              <span className="motif-diamond" />
              <span className="motif-rule" />
            </div>
            <h2>Perawatan yang tersedia</h2>
            <p className="section-desc">
              Pilih salah satu layanan di bawah ini untuk melihat cakupan konsultasi. Biaya tindakan disesuaikan dengan kondisi klinis pasien dan estimasinya dapat dikonfirmasi terlebih dahulu sebelum berkunjung.
            </p>
          </div>

          <div className="services-toolbar">
            <div className="field-group">
              <label htmlFor="service-search">Cari perawatan</label>
              <input
                ref={searchRef}
                type="search"
                id="service-search"
                placeholder="Cari layanan, misalnya: scaling, behel, atau tambal"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-describedby="service-count"
              />
            </div>

            <div
              className="category-tabs"
              role="tablist"
              aria-label="Filter kategori layanan"
            >
              {SERVICE_TABS.map((tab, idx) => {
                const isSelected = activeCategory === tab.key;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    id={tab.id}
                    className="tab-btn"
                    aria-selected={isSelected}
                    aria-controls="service-ledger-panel"
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveCategory(tab.key)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <p id="service-count" className="filter-count" aria-live="polite">
              {filteredServices.length === 0
                ? "Tidak ada layanan yang cocok."
                : `Menampilkan ${filteredServices.length} layanan klinik.`}
            </p>
          </div>
        </div>

        <div
          id="service-ledger-panel"
          role="tabpanel"
          aria-labelledby={activeTabObj.id}
        >
          {filteredServices.length > 0 && activeService ? (
            <div className="services-split">
              <ol className="ledger-list" id="service-list">
                {filteredServices.map((item) => {
                  const isCurrent = item.index === activeService.index;
                  return (
                    <li
                      key={item.index}
                      className={`ledger-row${isCurrent ? " is-active" : ""}`}
                    >
                      <button
                        type="button"
                        className="ledger-select-btn"
                        aria-pressed={isCurrent}
                        onClick={() => setSelectedIndex(item.index)}
                      >
                        <span className="ledger-index" aria-hidden="true">
                          {item.index}
                        </span>
                        <span>
                          <span className="ledger-row-title">{item.title}</span>
                          <span className="ledger-row-sub">
                            {item.description}
                          </span>
                        </span>
                        <span className="ledger-tag">{item.categoryLabel}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>

              <article className="treatment-stage" aria-live="polite">
                <div className="treatment-visual-wrap">
                  <img
                    src={activeService.visualSrc}
                    alt={activeService.visualAlt}
                    width={activeService.visualWidth}
                    height={activeService.visualHeight}
                    loading="lazy"
                    className="treatment-visual-img"
                    style={{ objectPosition: activeService.visualPosition }}
                  />
                  <span className="treatment-visual-tag">
                    {activeService.visualCaption}
                  </span>
                </div>

                <div className="treatment-stage-body">
                  <div className="stage-index-line">
                    <span className="stage-number">
                      Perawatan {activeService.index}
                    </span>
                    <span className="ledger-tag">
                      {activeService.categoryLabel}
                    </span>
                  </div>

                  <h3>{activeService.title}</h3>
                  <p className="stage-desc">{activeService.description}</p>

                  <p className="stage-focus-heading">
                    Cakupan konsultasi awal
                  </p>
                  <ul className="stage-focus-list">
                    {activeService.consultationFocus.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    className="btn-kinetic btn-kinetic-plum btn-full"
                    onClick={() => onPickService(activeService.bookingValue)}
                  >
                    <span>Reservasi {activeService.shortTitle}</span>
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
                  </button>
                </div>
              </article>
            </div>
          ) : (
            <div id="service-empty-state" className="empty-state">
              <p className="state-title">
                Layanan yang Anda cari belum ditemukan pada daftar ini.
              </p>
              <p className="state-desc">
                Anda dapat menampilkan kembali seluruh layanan atau menghubungi resepsionis klinik untuk berkonsultasi mengenai keluhan gigi Anda.
              </p>
              <div className="empty-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  id="reset-service-filter"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveCategory("semua");
                    searchRef.current?.focus();
                    onAnnounce("Filter layanan diatur ulang. Menampilkan seluruh 5 layanan.");
                  }}
                >
                  Tampilkan Semua Layanan
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() =>
                    onPickService("Konsultasi & Informasi Estimasi Biaya")
                  }
                >
                  Konsultasi dengan Klinik
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}


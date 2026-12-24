"use client";

import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import {
  BOOKING_DAYS,
  BOOKING_SERVICES,
  BOOKING_SLOTS,
  CLINIC,
  CLINIC_DOCTORS,
  CLINIC_HOURS,
  type ClinicDoctor,
} from "@/data/clinic";
import { ClinicAtmosphere } from "./ClinicAtmosphere";
import { EditorialHero } from "./EditorialHero";
import { PhilosophyReveal } from "./PhilosophyReveal";
import { SiteHeader } from "./SiteHeader";
import { TreatmentShowcase } from "./TreatmentShowcase";

interface ClinicStatusState {
  state: "checking" | "open" | "closed";
  text: string;
  todayIndex: number | null;
}

interface BookingErrors {
  service?: string;
  day?: string;
  slot?: string;
  name?: string;
}

// Compute Jakarta (WIB / UTC+7) clock independently of visitor device timezone.
function getJakartaNow(): Date {
  const now = new Date();
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  return new Date(utcMs + 7 * 3600000);
}

async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  }
  try {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.left = "-9999px";
    document.body.appendChild(temp);
    temp.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(temp);
    return Boolean(ok);
  } catch {
    return false;
  }
}

export function ClinicLanding() {
  const [status, setStatus] = useState<ClinicStatusState>({
    state: "checking",
    text: "Jadwal praktik: Senin hingga Sabtu sesuai sesi dokter. Tutup pada hari Minggu.",
    todayIndex: null,
  });

  const [scheduleTab, setScheduleTab] = useState<"hari" | "dokter">("hari");
  const [service, setService] = useState<string>(BOOKING_SERVICES[0]);
  const [doctor, setDoctor] = useState<string>("");
  const [day, setDay] = useState<string>("");
  const [slot, setSlot] = useState<string>("");
  const [patientName, setPatientName] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [errors, setErrors] = useState<BookingErrors>({});
  const [formPhase, setFormPhase] = useState<"idle" | "loading" | "ready">("idle");
  const [composedMessage, setComposedMessage] = useState<string>("");
  const [copyBookingFeedback, setCopyBookingFeedback] = useState<string>("");
  const [copyAddressFeedback, setCopyAddressFeedback] = useState<string>("");
  const [announcement, setAnnouncement] = useState<string>("");

  const bookingSectionRef = useRef<HTMLElement>(null);
  const serviceRef = useRef<HTMLSelectElement>(null);
  const dayRef = useRef<HTMLSelectElement>(null);
  const slotRef = useRef<HTMLSelectElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const waLinkRef = useRef<HTMLAnchorElement>(null);
  const hariTabRef = useRef<HTMLButtonElement>(null);
  const dokterTabRef = useRef<HTMLButtonElement>(null);
  const submitTimerRef = useRef<number | null>(null);

  function announce(message: string) {
    setAnnouncement("");
    window.requestAnimationFrame(() => setAnnouncement(message));
  }

  useEffect(() => {
    const wib = getJakartaNow();
    const dayIdx = wib.getDay();
    const nowMin = wib.getHours() * 60 + wib.getMinutes();
    const todayRow = CLINIC_HOURS.find((r) => r.dayIndex === dayIdx);
    const activeSession = todayRow?.sessions.find(
      (s) => nowMin >= s.startMin && nowMin < s.endMin
    );
    const upcomingSession = todayRow?.sessions.find((s) => nowMin < s.startMin);

    let text = "Klinik sedang tutup. Praktik kembali besok sesuai jadwal sesi dokter.";
    if (activeSession) {
      text = `Sedang melayani: ${activeSession.doctor} (${activeSession.timeLabel} WIB).`;
    } else if (upcomingSession) {
      const prefix =
        todayRow && todayRow.sessions[0] === upcomingSession
          ? "Praktik hari ini dimulai"
          : "Jeda antar sesi, sesi berikutnya";
      text = `${prefix} pukul ${upcomingSession.timeLabel} WIB (${upcomingSession.doctor}).`;
    } else if (dayIdx === 0) {
      text = "Klinik tutup pada hari Minggu. Praktik kembali Senin pukul 11.00 WIB.";
    } else if (dayIdx === 6) {
      text = "Sesi praktik hari Sabtu telah berakhir. Praktik kembali Senin pukul 11.00 WIB.";
    }

    setStatus({
      state: activeSession ? "open" : "closed",
      text,
      todayIndex: dayIdx,
    });

    if (dayIdx >= 1 && dayIdx <= 6) {
      const dayNames = ["", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
      setDay((prev) => prev || dayNames[dayIdx]);
    }

    return () => {
      if (submitTimerRef.current !== null) {
        window.clearTimeout(submitTimerRef.current);
      }
    };
  }, []);

  const errorCount = Object.values(errors).filter(Boolean).length;
  const selectedDayInfo = CLINIC_HOURS.find((r) => r.label === day);

  function focusBookingField() {
    if (formPhase === "ready") {
      setFormPhase("idle");
    }
    window.setTimeout(() => {
      if (!day) {
        dayRef.current?.focus({ preventScroll: true });
      } else if (!slot) {
        slotRef.current?.focus({ preventScroll: true });
      } else {
        nameRef.current?.focus({ preventScroll: true });
      }
    }, 150);
  }

  function handlePickService(chosenService: string) {
    setService(chosenService);
    setFormPhase("idle");
    setErrors((prev) => ({ ...prev, service: undefined }));
    bookingSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => {
      dayRef.current?.focus({ preventScroll: true });
    }, 150);
    announce(`Layanan ${chosenService} telah dipilih pada formulir reservasi.`);
  }

  function handlePickDoctor(chosenDoctor: ClinicDoctor) {
    setDoctor(chosenDoctor.name);
    setDay(chosenDoctor.defaultDay);
    setSlot(chosenDoctor.defaultSlot);
    setFormPhase("idle");
    setErrors((prev) => ({ ...prev, day: undefined, slot: undefined }));
    bookingSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => {
      nameRef.current?.focus({ preventScroll: true });
    }, 150);
    announce(`${chosenDoctor.name} telah dipilih pada formulir reservasi.`);
  }

  function handleScheduleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (
      event.key === "ArrowRight" ||
      event.key === "ArrowLeft" ||
      event.key === "Home" ||
      event.key === "End"
    ) {
      event.preventDefault();
      const next =
        event.key === "Home"
          ? "hari"
          : event.key === "End"
            ? "dokter"
            : scheduleTab === "hari"
              ? "dokter"
              : "hari";
      setScheduleTab(next);
      (next === "hari" ? hariTabRef : dokterTabRef).current?.focus();
    }
  }

  function handleBookingSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: BookingErrors = {};
    if (!service.trim()) nextErrors.service = "Pilih jenis perawatan terlebih dahulu.";
    if (!day.trim()) nextErrors.day = "Pilih hari kunjungan (Senin hingga Sabtu).";
    if (!slot.trim()) nextErrors.slot = "Pilih sesi kunjungan.";
    if (patientName.trim().length < 2) {
      nextErrors.name = "Masukkan nama lengkap pasien (minimal 2 karakter).";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.service) serviceRef.current?.focus();
      else if (nextErrors.day) dayRef.current?.focus();
      else if (nextErrors.slot) slotRef.current?.focus();
      else if (nextErrors.name) nameRef.current?.focus();
      return;
    }

    const lines = [
      `Yth. Resepsionis ${CLINIC.officialFullName},`,
      `Saya ${patientName.trim()} bermaksud melakukan reservasi jadwal perawatan gigi dengan rincian berikut:`,
      `- Layanan: ${service}`,
      `- Rencana kunjungan: ${day}, ${slot}`,
    ];
    if (doctor.trim()) {
      lines.push(`- Preferensi dokter: ${doctor}`);
    }
    if (notes.trim()) {
      lines.push(`- Catatan: ${notes.trim()}`);
    }
    lines.push("Mohon informasi ketersediaan jadwal tersebut. Terima kasih.");

    const finalMessage = lines.join("\n");
    setComposedMessage(finalMessage);
    setCopyBookingFeedback("");
    setFormPhase("loading");

    submitTimerRef.current = window.setTimeout(() => {
      setFormPhase("ready");
      announce("Permintaan reservasi siap dikirim ke resepsionis klinik.");
      window.setTimeout(() => waLinkRef.current?.focus(), 20);
    }, 180);
  }

  async function handleCopyBooking() {
    const ok = await copyToClipboard(composedMessage);
    setCopyBookingFeedback(
      ok
        ? "Teks pesan berhasil disalin. Silakan tempelkan pada aplikasi WhatsApp."
        : "Peramban tidak mendukung salin otomatis. Silakan pilih dan salin teks pesan di atas secara manual."
    );
  }

  async function handleCopyAddress() {
    const ok = await copyToClipboard(CLINIC.fullAddress);
    const msg = ok
      ? "Alamat lengkap klinik berhasil disalin."
      : "Salin otomatis tidak tersedia. Silakan salin alamat klinik langsung dari teks di atas.";
    setCopyAddressFeedback(msg);
    announce(msg);
  }

  const whatsappUrl = `${CLINIC.whatsappBaseUrl}?text=${encodeURIComponent(composedMessage)}`;

  return (
    <>
      <SiteHeader onFocusBooking={focusBookingField} />

      <div id="polite-announcer" className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      <main id="main-content" tabIndex={-1}>
        <EditorialHero
          statusState={status.state}
          statusText={status.text}
          onFocusBooking={focusBookingField}
        />

        <PhilosophyReveal onFocusBooking={focusBookingField} />

        <TreatmentShowcase
          onPickService={handlePickService}
          onAnnounce={announce}
        />

        <ClinicAtmosphere />

        <section id="jadwal" className="booking-studio-section">
          <div className="section-watermark" aria-hidden="true">
            RESERVASI
          </div>

          <div className="container studio-grid">
            <div className="schedule-panel">
              <div className="section-motif" aria-hidden="true">
                <span className="motif-diamond" />
                <span className="motif-rule" />
              </div>
              <h2>Jadwal praktik &amp; tim dokter</h2>
              <p className="section-desc">
                Klinik Pratama Marlina Dental Care melayani pasien setiap Senin hingga Sabtu dalam dua sesi harian. Silakan pilih tampilan jadwal per hari atau per dokter.
              </p>

              <div
                className="schedule-tabs"
                role="tablist"
                aria-label="Tampilan jadwal praktik"
              >
                <button
                  ref={hariTabRef}
                  type="button"
                  role="tab"
                  id="sched-tab-hari"
                  className="tab-btn"
                  aria-selected={scheduleTab === "hari"}
                  aria-controls="sched-panel-hari"
                  tabIndex={scheduleTab === "hari" ? 0 : -1}
                  onClick={() => setScheduleTab("hari")}
                  onKeyDown={handleScheduleTabKeyDown}
                >
                  Per Hari
                </button>
                <button
                  ref={dokterTabRef}
                  type="button"
                  role="tab"
                  id="sched-tab-dokter"
                  className="tab-btn"
                  aria-selected={scheduleTab === "dokter"}
                  aria-controls="sched-panel-dokter"
                  tabIndex={scheduleTab === "dokter" ? 0 : -1}
                  onClick={() => setScheduleTab("dokter")}
                  onKeyDown={handleScheduleTabKeyDown}
                >
                  Jadwal Dokter (4)
                </button>
              </div>

              {scheduleTab === "hari" ? (
                <div
                  id="sched-panel-hari"
                  role="tabpanel"
                  aria-labelledby="sched-tab-hari"
                >
                  <table
                    className="hours-table"
                    aria-label="Jam operasional harian Marlina Dental Care"
                  >
                    <thead>
                      <tr>
                        <th scope="col">Hari</th>
                        <th scope="col">Sesi Praktik (WIB)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {CLINIC_HOURS.map((row) => {
                        const isToday = status.todayIndex === row.dayIndex;
                        const rowClass = [
                          isToday ? "is-today" : "",
                          row.closed ? "row-closed" : "",
                        ]
                          .filter(Boolean)
                          .join(" ");

                        return (
                          <tr key={row.dayIndex} className={rowClass || undefined}>
                            <th scope="row">
                              {row.label}
                              {isToday && <span className="today-label">Hari ini</span>}
                            </th>
                            <td className="hours-cell-multi">
                              {row.closed ? (
                                "Tutup"
                              ) : (
                                row.sessions.map((s) => (
                                  <span key={s.timeLabel} className="session-line">
                                    {s.timeLabel} WIB
                                  </span>
                                ))
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div
                  id="sched-panel-dokter"
                  role="tabpanel"
                  aria-labelledby="sched-tab-dokter"
                >
                  <ul className="doctor-schedule-list">
                    {CLINIC_DOCTORS.map((doc) => (
                      <li key={doc.name} className="doctor-row">
                        <div className="doctor-info">
                          <h3>{doc.name}</h3>
                          <ul className="doctor-shifts">
                            {doc.shifts.map((shift) => (
                              <li key={`${doc.name}-${shift.days}`}>
                                <strong>{shift.days}:</strong> {shift.hours}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <button
                          type="button"
                          className="btn btn-secondary btn-doctor-pick"
                          onClick={() => handlePickDoctor(doc)}
                        >
                          Pilih
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <ol className="flow-steps">
                <li>
                  <span className="flow-num" aria-hidden="true">
                    01
                  </span>
                  <div>
                    <h3>Konfirmasi jadwal kunjungan</h3>
                    <p>
                      Sampaikan rencana perawatan dan sesi kunjungan yang diinginkan ke resepsionis di {CLINIC.phoneDisplay} untuk memastikan ketersediaan dokter serta informasi estimasi biaya.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="flow-num" aria-hidden="true">
                    02
                  </span>
                  <div>
                    <h3>Kunjungan ke klinik sesuai jadwal</h3>
                    <p>
                      Hadir di Pertokoan Blok FD 6, Jl. Flamboyan, Perumahan Pulo Gebang Permai sesuai jadwal yang telah dikonfirmasi oleh tim resepsionis.
                    </p>
                  </div>
                </li>
              </ol>
            </div>

            <aside
              ref={bookingSectionRef}
              id="reservasi"
              className="booking-card"
              aria-labelledby="booking-heading"
            >
              <div className="booking-card-head">
                <h2 id="booking-heading">Formulir reservasi kunjungan</h2>
                <p>
                  Lengkapi rencana kunjungan Anda berikut ini untuk mengirim permintaan jadwal langsung ke resepsionis {CLINIC.officialFullName} ({CLINIC.phoneDisplay}).
                </p>
              </div>

              {formPhase === "idle" && (
                <form id="booking-form" noValidate onSubmit={handleBookingSubmit}>
                  {errorCount > 0 && (
                    <div
                      id="booking-error-summary"
                      className="form-alert form-alert-error"
                      role="alert"
                    >
                      Mohon lengkapi {errorCount} kolom wajib berikut sebelum melanjutkan reservasi.
                    </div>
                  )}

                  <div className="field-group">
                    <label htmlFor="booking-service">Jenis perawatan</label>
                    <select
                      ref={serviceRef}
                      id="booking-service"
                      name="service"
                      value={service}
                      onChange={(e) => {
                        setService(e.target.value);
                        setErrors((prev) => ({ ...prev, service: undefined }));
                      }}
                      aria-invalid={errors.service ? "true" : undefined}
                      aria-describedby="booking-service-error"
                      required
                    >
                      {BOOKING_SERVICES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p id="booking-service-error" className="field-error" role="alert">
                        {errors.service}
                      </p>
                    )}
                  </div>

                  <div className="field-group">
                    <label htmlFor="booking-doctor">Preferensi dokter (opsional)</label>
                    <select
                      id="booking-doctor"
                      name="doctor"
                      value={doctor}
                      onChange={(e) => setDoctor(e.target.value)}
                    >
                      <option value="">Sesuai ketersediaan dokter</option>
                      {CLINIC_DOCTORS.map((doc) => (
                        <option key={doc.name} value={doc.name}>
                          {doc.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="field-row">
                    <div className="field-group">
                      <label htmlFor="booking-day">Hari kunjungan</label>
                      <select
                        ref={dayRef}
                        id="booking-day"
                        name="day"
                        value={day}
                        onChange={(e) => {
                          setDay(e.target.value);
                          setErrors((prev) => ({ ...prev, day: undefined }));
                        }}
                        aria-invalid={errors.day ? "true" : undefined}
                        aria-describedby="booking-day-error"
                        required
                      >
                        <option value="">Pilih hari</option>
                        {BOOKING_DAYS.map((dayName) => (
                          <option key={dayName} value={dayName}>
                            {dayName}
                          </option>
                        ))}
                      </select>
                      {errors.day && (
                        <p id="booking-day-error" className="field-error" role="alert">
                          {errors.day}
                        </p>
                      )}
                    </div>

                    <div className="field-group">
                      <label htmlFor="booking-slot">Sesi kunjungan (WIB)</label>
                      <select
                        ref={slotRef}
                        id="booking-slot"
                        name="slot"
                        value={slot}
                        onChange={(e) => {
                          setSlot(e.target.value);
                          setErrors((prev) => ({ ...prev, slot: undefined }));
                        }}
                        aria-invalid={errors.slot ? "true" : undefined}
                        aria-describedby="booking-slot-error"
                        required
                      >
                        <option value="">Pilih sesi</option>
                        {BOOKING_SLOTS.map((slotItem) => (
                          <option key={slotItem.value} value={slotItem.value}>
                            {slotItem.label}
                          </option>
                        ))}
                      </select>
                      {errors.slot && (
                        <p id="booking-slot-error" className="field-error" role="alert">
                          {errors.slot}
                        </p>
                      )}
                    </div>
                  </div>

                  {selectedDayInfo && selectedDayInfo.sessions.length > 0 && (
                    <p className="day-duty-hint">
                      Dokter bertugas hari {selectedDayInfo.label}:{" "}
                      {selectedDayInfo.sessions
                        .map((s) => `${s.doctor} (${s.timeLabel})`)
                        .join(" · ")}
                    </p>
                  )}

                  <div className="field-group">
                    <label htmlFor="booking-name">Nama pasien</label>
                    <input
                      ref={nameRef}
                      type="text"
                      id="booking-name"
                      name="name"
                      autoComplete="name"
                      placeholder="Nama lengkap Anda"
                      value={patientName}
                      onChange={(e) => {
                        setPatientName(e.target.value);
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      aria-invalid={errors.name ? "true" : undefined}
                      aria-describedby="booking-name-error"
                      required
                    />
                    {errors.name && (
                      <p id="booking-name-error" className="field-error" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="field-group">
                    <label htmlFor="booking-notes">Catatan singkat (opsional)</label>
                    <textarea
                      id="booking-notes"
                      name="notes"
                      rows={2}
                      placeholder="Keluhan singkat atau pertanyaan mengenai perawatan"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary btn-full" id="booking-submit">
                    Lanjutkan Reservasi
                  </button>
                </form>
              )}

              {formPhase === "loading" && (
                <div
                  id="booking-loading"
                  className="booking-state"
                  aria-live="polite"
                  aria-busy="true"
                >
                  <p className="state-title">
                    Menyusun permintaan reservasi Anda...
                  </p>
                  <p className="state-desc">
                    Tautan pengiriman ke resepsionis klinik ({CLINIC.phoneDisplay}) sedang disiapkan.
                  </p>
                </div>
              )}

              {formPhase === "ready" && (
                <div id="booking-result" className="booking-result" aria-live="polite">
                  <p className="result-label">
                    Permintaan reservasi siap dikirim ke resepsionis klinik ({CLINIC.phoneDisplay}):
                  </p>
                  <pre id="booking-preview-text" className="message-preview">
                    {composedMessage}
                  </pre>
                  <div className="result-actions">
                    <a
                      ref={waLinkRef}
                      id="booking-wa-link"
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-full"
                    >
                      Kirim Permintaan via WhatsApp
                    </a>
                    <div className="result-secondary-row">
                      <button
                        type="button"
                        className="btn btn-secondary"
                        id="copy-booking-btn"
                        onClick={handleCopyBooking}
                      >
                        Salin Pesan
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost"
                        id="edit-booking-btn"
                        onClick={() => {
                          setFormPhase("idle");
                          window.setTimeout(() => nameRef.current?.focus(), 20);
                        }}
                      >
                        Ubah Data
                      </button>
                    </div>
                  </div>
                  <p
                    id="copy-booking-feedback"
                    className="inline-feedback"
                    aria-live="polite"
                  >
                    {copyBookingFeedback}
                  </p>
                </div>
              )}
            </aside>
          </div>
        </section>

        <section
          id="lokasi"
          className="location-stage"
          aria-labelledby="location-heading"
        >
          <img
            src={CLINIC.receptionImage}
            alt=""
            width={1200}
            height={1600}
            loading="lazy"
            aria-hidden="true"
            className="location-bg-img"
            style={{ objectPosition: "center 45%" }}
          />
          <div className="location-scrim" aria-hidden="true" />
          <div className="location-watermark" aria-hidden="true">
            {CLINIC.shortName}
          </div>

          <div className="container location-grid">
            <div className="location-main">
              <p className="location-eyebrow">Lokasi Klinik &amp; Kontak Langsung</p>
              <h2 id="location-heading">
                Pertokoan Blok FD 6, Perumahan Pulo Gebang Permai
              </h2>
              <address className="full-address" id="clinic-address-text">
                {CLINIC.fullAddress}
              </address>

              <div className="location-actions">
                <a
                  href={CLINIC.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-light"
                >
                  Buka Rute di Google Maps
                </a>
                <button
                  type="button"
                  className="btn btn-outline-light"
                  id="copy-address-btn"
                  onClick={handleCopyAddress}
                >
                  Salin Alamat Lengkap
                </button>
              </div>
              <p
                id="copy-address-feedback"
                className="inline-feedback inline-feedback-light"
                aria-live="polite"
              >
                {copyAddressFeedback}
              </p>
            </div>

            <div className="contact-card-dark">
              <h3>Hubungi Klinik</h3>
              <dl className="contact-list">
                <div>
                  <dt>Reservasi &amp; Telepon</dt>
                  <dd>
                    <a
                      href={CLINIC.whatsappBaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {CLINIC.phoneDisplay} (WhatsApp Resmi)
                    </a>
                    <a href={CLINIC.phoneHref} className="contact-sub-link">
                      Panggilan telepon: {CLINIC.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Media Sosial &amp; Tautan Resmi</dt>
                  <dd>
                    <a
                      href={CLINIC.linktreeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      linktr.ee/marlinadentalcare (Instagram, TikTok &amp; Reservasi)
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Ulasan Pasien</dt>
                  <dd>
                    <a
                      href={CLINIC.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Lihat ulasan pasien langsung di Google Maps
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <div className="footer-brand-row">
              <img
                src={CLINIC.logoSrc}
                alt="Logo Marlina Dental Care"
                width={42}
                height={42}
                loading="lazy"
                className="brand-logo"
              />
              <div>
                <p className="brand-name">{CLINIC.name}</p>
                <p className="footer-meta">
                  Klinik Gigi Keluarga, Pulo Gebang, Cakung, Jakarta Timur.
                </p>
              </div>
            </div>
            <p className="footer-disclaimer">
              Pratinjau halaman web ini disusun khusus untuk {CLINIC.officialType} {CLINIC.name} menggunakan dokumentasi ruang, jadwal dokter, serta informasi resmi klinik.
            </p>
          </div>

          <nav className="footer-nav" aria-label="Navigasi footer">
            <a href="#layanan">Layanan</a>
            <a href="#suasana">Suasana</a>
            <a href="#jadwal">Jadwal</a>
            <a href="#lokasi">Lokasi</a>
            <a href="#reservasi" onClick={focusBookingField}>
              Reservasi
            </a>
            <a
              href={CLINIC.linktreeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Kanal Resmi
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}

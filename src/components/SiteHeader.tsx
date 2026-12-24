"use client";

import { useEffect, useRef, useState } from "react";
import { CLINIC } from "@/data/clinic";

interface SiteHeaderProps {
  onFocusBooking?: () => void;
}

export function SiteHeader({ onFocusBooking }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function openMenu() {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
    setMenuOpen(true);
    closeBtnRef.current?.focus();
  }

  function closeMenu(returnFocus: boolean) {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setMenuOpen(false);
    if (returnFocus) {
      openBtnRef.current?.focus();
    }
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        Langsung ke isi utama
      </a>

      <header className="floating-header">
        <div className={`header-shell${scrolled ? " is-scrolled" : ""}`}>
          <a
            href="#top"
            className="brand"
            aria-label="Marlina Dental Care, kembali ke atas"
          >
            <img
              src={CLINIC.logoSrc}
              alt="Logo Marlina Dental Care"
              width={40}
              height={40}
              className="brand-logo"
            />
            <span className="brand-text">
              <span className="brand-name">{CLINIC.name}</span>
              <span className="brand-area">{CLINIC.shortArea}</span>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Navigasi utama">
            <a href="#layanan" className="nav-link">
              Layanan
            </a>
            <a href="#suasana" className="nav-link">
              Suasana
            </a>
            <a href="#jadwal" className="nav-link">
              Jadwal
            </a>
            <a href="#lokasi" className="nav-link">
              Lokasi
            </a>
          </nav>

          <a
            href="#booking"
            className="btn-kinetic btn-kinetic-plum btn-kinetic-compact header-cta"
            onClick={() => onFocusBooking?.()}
          >
            <span>Booking WA</span>
            <span className="btn-kinetic-disc" aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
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

          <button
            ref={openBtnRef}
            type="button"
            className="menu-trigger"
            id="mobile-menu-open"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu-dialog"
            onClick={openMenu}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 5.5H17M3 10H17M3 14.5H17"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
            <span>Menu</span>
          </button>
        </div>
      </header>

      <dialog
        ref={dialogRef}
        id="mobile-menu-dialog"
        className="mobile-dialog"
        aria-labelledby="mobile-menu-title"
        onCancel={(event) => {
          event.preventDefault();
          closeMenu(true);
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            closeMenu(true);
          }
        }}
      >
        <div className="mobile-dialog-panel">
          <div className="mobile-dialog-head">
            <div className="mobile-dialog-brand">
              <img
                src={CLINIC.logoSrc}
                alt=""
                width={36}
                height={36}
                className="brand-logo"
              />
              <span id="mobile-menu-title" className="brand-name">
                {CLINIC.name}
              </span>
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              className="dialog-close"
              id="mobile-menu-close"
              aria-label="Tutup menu navigasi"
              onClick={() => closeMenu(true)}
            >
              Tutup
            </button>
          </div>

          <nav className="mobile-nav-list" aria-label="Navigasi mobile">
            <a
              href="#layanan"
              className="mobile-nav-link"
              onClick={() => closeMenu(false)}
            >
              Layanan Klinik
            </a>
            <a
              href="#suasana"
              className="mobile-nav-link"
              onClick={() => closeMenu(false)}
            >
              Suasana Ruang Konsep
            </a>
            <a
              href="#jadwal"
              className="mobile-nav-link"
              onClick={() => closeMenu(false)}
            >
              Jadwal Praktik
            </a>
            <a
              href="#lokasi"
              className="mobile-nav-link"
              onClick={() => closeMenu(false)}
            >
              Lokasi &amp; Kontak
            </a>
            <a
              href="#booking"
              className="btn btn-primary btn-full"
              onClick={() => {
                closeMenu(false);
                onFocusBooking?.();
              }}
            >
              Booking Jadwal via WhatsApp
            </a>
          </nav>

          <p className="mobile-dialog-note">
            Senin sampai Sabtu, 11.00 - 20.00 WIB. Minggu dan Hari Libur Nasional tutup.
          </p>
        </div>
      </dialog>
    </>
  );
}

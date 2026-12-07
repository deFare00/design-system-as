"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";

interface ShowcaseProduct {
  id: string;
  href: string;
  pill: string;
  badge: string;
  title: string;
  desc: string;
  builder: string;
  components: string;
  thumb: string;
  full: string;
  alt: string;
}

const SHOWCASE_PRODUCTS: ShowcaseProduct[] = [
  {
    id: "01",
    href: "/dashboard-internal/sertifikat-elektronik",
    pill: "Monitoring Profil Sertifikat Elektronik",
    badge: "Dashboard Internal",
    title: "Monitoring Profil Sertifikat Elektronik",
    desc: "Memantau tanda tangan elektronik praktisi per faskes: SatuKTP, submit sandbox dan Grafis/Tabel memakai token & komponen semantik yang sama.",
    builder: "Tim Sistem Informasi Kesehatan Nasional",
    components: "Card, Badge, Table, Modal",
    thumb: "/design-system/images/ssds/01-bsre.webp",
    full: "/design-system/images/ssds/01-bsre-full.webp",
    alt: "Pratinjau Monitoring Profil Sertifikat Elektronik",
  },
  {
    id: "02",
    href: "/dashboard-internal/unit-pengelola-darah",
    pill: "Monitoring Unit Pengelola Darah",
    badge: "Dashboard Internal",
    title: "Monitoring Unit Pengelola Darah",
    desc: "Satu layanan untuk production dan sandbox. Pengalih lingkungan, tab bar penghitung, alert peringatan, dan tabel kelengkapan memakai komponen yang sama.",
    builder: "Tim Sistem Informasi Kesehatan Nasional",
    components: "Tabs, Alert, Table",
    thumb: "/design-system/images/ssds/02-upd.webp",
    full: "/design-system/images/ssds/02-upd-full.webp",
    alt: "Pratinjau Monitoring Unit Pengelola Darah",
  },
  {
    id: "03",
    href: "/dashboard-internal/metadata-dataset",
    pill: "Detail Dataset",
    badge: "Katalog & Analitik",
    title: "Detail Metadata Dataset",
    desc: "Halaman katalog dataset publik dengan navigasi metadata berjenjang. Tab, breadcrumb, badge status, dan panel definisi dibangun dari komponen standar.",
    builder: "Tim Sistem Informasi Kesehatan Nasional",
    components: "Tabs, Badge, Table, Breadcrumb",
    thumb: "/design-system/images/ssds/03-meta.webp",
    full: "/design-system/images/ssds/03-meta-full.webp",
    alt: "Pratinjau Detail Metadata Dataset",
  },
  {
    id: "04",
    href: "/dashboard-internal/ruang-kerja-analitik",
    pill: "Ruang Kerja Analitik",
    badge: "Data & Analitik",
    title: "Ruang Kerja Analitik",
    desc: "Pengguna memuat dataset lalu langsung membuat grafik. Panel konfigurasi, selectbox sensus, dan tabel data tersusun berdampingan dalam satu layar.",
    builder: "Tim Sistem Informasi Kesehatan Nasional",
    components: "Selectbox, Button, Table",
    thumb: "/design-system/images/ssds/04-ws.webp",
    full: "/design-system/images/ssds/04-ws-full.webp",
    alt: "Pratinjau Ruang Kerja Analitik",
  },
  {
    id: "05",
    href: "/dashboard-internal/papan-peringkat-hkn",
    pill: "Papan Peringkat Kebugaran HKN",
    badge: "Kampanye HKN 2026",
    title: "Papan Peringkat Kebugaran HKN",
    desc: "Halaman leaderboard interaktif untuk kompetisi kebugaran kementerian/lembaga. Kartu statistik dan bentuk perorangan memakai token warna semantik SATUSEHAT.",
    builder: "Tim Sistem Informasi Kesehatan Nasional",
    components: "Badge, Card, Progress, Button",
    thumb: "/design-system/images/ssds/05-hkn-papan.webp",
    full: "/design-system/images/ssds/05-hkn-papan-full.webp",
    alt: "Pratinjau Papan Peringkat Kebugaran HKN",
  },
  {
    id: "06",
    href: "/dashboard-internal/satu-juta-langkah",
    pill: "Satu Juta Langkah",
    badge: "Kampanye HKN 2026",
    title: "Satu Juta Langkah",
    desc: "Pemantauan check-in jalan bersama di 1.176 titik lokasi. Pemilih program, kartu ringkasan, dan tombol mode gelap memakai token semantik yang sama.",
    builder: "Tim Sistem Informasi Kesehatan Nasional",
    components: "Card, Breadcrumb, Button",
    thumb: "/design-system/images/ssds/06-hkn-langkah.webp",
    full: "/design-system/images/ssds/06-hkn-langkah-full.webp",
    alt: "Pratinjau Satu Juta Langkah",
  },
];

export function LandingProductCarousel({ dict }: { dict: Record<string, string> }) {
  const [active, setActive] = useState(0);
  const [modalItem, setModalItem] = useState<ShowcaseProduct | null>(null);
  const [hovered, setHovered] = useState(false);
  const [mounted, setMounted] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = SHOWCASE_PRODUCTS.length;

  useEffect(() => {
    setMounted(true);
  }, []);

  const prev = useCallback(() => {
    setActive((i) => (i - 1 + count) % count);
    setHovered(false);
  }, [count]);

  const next = useCallback(() => {
    setActive((i) => (i + 1) % count);
    setHovered(false);
  }, [count]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (modalItem) {
        if (e.key === "Escape") setModalItem(null);
        return;
      }
      if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalItem, prev, next]);

  useEffect(() => {
    document.body.style.overflow = modalItem ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [modalItem]);

  return (
    <section className="closing showcase-section" aria-label="Showcase Produk SATUSEHAT">
      <div className="wrap showcase__header-wrap">
        <div className="showcase__header-left">
          <h2 className="h2 closing__title" data-reveal="true">
            {dict["cl.title"]}
          </h2>
          <div
            className="closing__ctas"
            data-reveal="true"
            style={{ "--d": "80ms" } as React.CSSProperties}
          >
            <Link href="/overview" className="btn btn--primary">
              {dict["cta.use"]}
            </Link>
          </div>
        </div>

        <div
          className="showcase__counter-block"
          data-reveal="true"
          style={{ "--d": "80ms" } as React.CSSProperties}
        >
          <div className="showcase__counter-number" aria-hidden="true">
            <span className="showcase__counter-current">
              {String(active + 1).padStart(2, "0")}
            </span>
            <span className="showcase__counter-sep">/</span>
            <span className="showcase__counter-total">
              {String(count).padStart(2, "0")}
            </span>
          </div>
          <div
            className="showcase__bars"
            role="tablist"
            aria-label="Pilih item showcase produk SATUSEHAT"
          >
            {SHOWCASE_PRODUCTS.map((item, i) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Slide ${i + 1} dari ${count}: ${item.title}`}
                onClick={() => {
                  setActive(i);
                  setHovered(false);
                }}
                className={`showcase__bar-segment ${i === active ? "is-active" : ""}`}
              />
            ))}
          </div>
        </div>
      </div>

      <div
        className="showcase__stage-wrap"
        data-reveal="rise"
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) {
            if (dx > 0) prev();
            else next();
          }
          touchX.current = null;
        }}
      >
        <button
          type="button"
          onClick={prev}
          className="showcase__nav-btn showcase__nav-btn--prev"
          aria-label="Slide sebelumnya"
        >
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={next}
          className="showcase__nav-btn showcase__nav-btn--next"
          aria-label="Slide selanjutnya"
        >
          <ChevronRight size={22} aria-hidden="true" />
        </button>

        <div className="showcase__stage">
          {SHOWCASE_PRODUCTS.map((item, i) => {
            const diff = (i - active + count) % count;
            let pos = "hidden";
            let isCenter = false;
            if (diff === 0) {
              pos = "center";
              isCenter = true;
            } else if (diff === 1) {
              pos = "right";
            } else if (diff === count - 1) {
              pos = "left";
            } else if (diff === 2) {
              pos = "far-right";
            } else if (diff === count - 2) {
              pos = "far-left";
            }

            return (
              <div
                key={item.id}
                className={`showcase__slide showcase__slide--${pos} ${
                  isCenter && hovered ? "is-hovered" : ""
                }`}
                onClick={() => {
                  if (pos === "left") prev();
                  else if (pos === "right") next();
                  else if (isCenter) {
                    if (window.innerWidth <= 900) setModalItem(item);
                    else setHovered((h) => !h);
                  }
                }}
                onMouseEnter={() => {
                  if (isCenter) setHovered(true);
                }}
                onMouseLeave={() => {
                  if (isCenter) setHovered(false);
                }}
                role={isCenter ? "region" : "button"}
                aria-label={isCenter ? `Sedang aktif: ${item.title}` : `Buka slide: ${item.title}`}
                tabIndex={isCenter ? 0 : -1}
              >
                <div className="showcase__window">
                  <div className="showcase__window-bar">
                    <div className="showcase__window-dots" aria-hidden="true">
                      <span className="showcase__dot showcase__dot--red" />
                      <span className="showcase__dot showcase__dot--yellow" />
                      <span className="showcase__dot showcase__dot--green" />
                    </div>
                    <div className="showcase__window-pill">{item.pill}</div>
                    <div className="showcase__window-bar-right" aria-hidden="true" />
                  </div>
                  <div className="showcase__window-body">
                    <img
                      src={item.thumb}
                      alt={item.alt}
                      className="showcase__window-img"
                      loading={isCenter ? "eager" : "lazy"}
                      decoding="async"
                    />
                  </div>
                </div>

                {isCenter && (
                  <div className="showcase__info-card" onClick={(e) => e.stopPropagation()}>
                    <div className="showcase__info-header">
                      <span className="showcase__info-badge">{item.badge}</span>
                      <span className="showcase__info-index" aria-hidden="true">
                        {String(i + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="showcase__info-title">{item.title}</h3>
                    <p className="showcase__info-desc">{item.desc}</p>
                    <div className="showcase__info-builder">
                      <span className="showcase__info-builder-label">Dibangun oleh</span>
                      <div className="showcase__info-builder-row">
                        <img
                          src="/design-system/icons/logo-only.svg"
                          alt=""
                          className="showcase__info-builder-logo"
                          width={16}
                          height={16}
                          aria-hidden="true"
                        />
                        <span className="showcase__info-builder-name">{item.builder}</span>
                      </div>
                    </div>
                    <div className="showcase__info-footer">
                      <span className="showcase__info-components">
                        Komponen: {item.components}
                      </span>
                      <button
                        type="button"
                        onClick={() => setModalItem(item)}
                        className="btn btn--primary btn--sm"
                        aria-label={`Buka pratinjau layar penuh ${item.title}`}
                      >
                        Lihat Detail
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}

                {isCenter && (
                  <div className="showcase__mobile-action">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setModalItem(item);
                      }}
                      className="btn btn--primary btn--sm"
                      aria-label={`Buka pratinjau layar penuh ${item.title}`}
                    >
                      <span>Lihat Detail</span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <span className="closing__fade" aria-hidden="true" />
      </div>

      {mounted &&
        modalItem &&
        createPortal(
          <div
            className="showcase__fullscreen-overlay"
            role="dialog"
            aria-modal="true"
            aria-label={`Pratinjau Layar Penuh ${modalItem.title}`}
          >
            <div className="showcase__fullscreen-header">
              <div className="showcase__fullscreen-left">
                <div className="showcase__window-dots" aria-hidden="true">
                  <span className="showcase__dot showcase__dot--yellow" />
                  <span className="showcase__dot showcase__dot--green" />
                </div>
                <span className="showcase__fullscreen-badge">{modalItem.badge}</span>
              </div>
              <div className="showcase__fullscreen-title-pill">{modalItem.title}</div>
              <div className="showcase__fullscreen-actions" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Link
                  href={modalItem.href}
                  onClick={() => setModalItem(null)}
                  className="btn btn--primary btn--sm"
                >
                  <span>Buka Halaman</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => setModalItem(null)}
                  className="showcase__modal-close-btn"
                  aria-label="Tutup jendela pratinjau"
                  title="Tutup (Esc)"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="showcase__fullscreen-body">
              <div className="showcase__fullscreen-img-wrap">
                <img
                  src={modalItem.full}
                  alt={`Pratinjau lengkap ${modalItem.title}`}
                  className="showcase__fullscreen-img"
                />
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}

"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { LandingLang } from "@/lib/i18n/landing-dict";

interface LandingNavProps {
  dict: Record<string, string>;
  lang: LandingLang;
  onLangChange: (lang: LandingLang) => void;
  theme: "light" | "dark";
  onThemeChange: (theme: "light" | "dark") => void;
  isScrolled: boolean;
  isTucked: boolean;
  showMobileCta: boolean;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
  navRef: React.RefObject<HTMLElement | null>;
  navTogglesRef: React.RefObject<HTMLDivElement | null>;
  navCtaRef: React.RefObject<HTMLDivElement | null>;
}

export function LandingNav({
  dict,
  lang,
  onLangChange,
  theme,
  onThemeChange,
  isScrolled,
  isTucked,
  showMobileCta,
  isMobileMenuOpen,
  setIsMobileMenuOpen,
  navRef,
  navTogglesRef,
  navCtaRef,
}: LandingNavProps) {
  const [rendered, setRendered] = useState(isMobileMenuOpen);
  const [openAnim, setOpenAnim] = useState(isMobileMenuOpen);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const openBtnRef = useRef<HTMLButtonElement>(null);
  const prevOpenRef = useRef(isMobileMenuOpen);

  useEffect(() => {
    let raf1: number;
    let raf2: number;
    let timer: ReturnType<typeof setTimeout>;
    if (isMobileMenuOpen) {
      setRendered(true);
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          setOpenAnim(true);
          closeBtnRef.current?.focus();
        });
      });
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") setIsMobileMenuOpen(false);
      };
      window.addEventListener("keydown", onKey);
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        if (raf1) cancelAnimationFrame(raf1);
        if (raf2) cancelAnimationFrame(raf2);
        window.removeEventListener("keydown", onKey);
        document.body.style.overflow = prevOverflow;
      };
    } else {
      setOpenAnim(false);
      timer = setTimeout(() => setRendered(false), 200);
      if (prevOpenRef.current) {
        openBtnRef.current?.focus({ preventScroll: true });
      }
      prevOpenRef.current = isMobileMenuOpen;
      return () => clearTimeout(timer);
    }
  }, [isMobileMenuOpen, setIsMobileMenuOpen]);

  return (
    <header
      className={`nav ${isScrolled ? "is-scrolled" : ""} ${
        isTucked && !isMobileMenuOpen ? "is-tucked" : ""
      } ${showMobileCta ? "show-cta" : ""}`}
      id="nav"
      ref={navRef}
      data-lang={lang}
    >
      <div className="nav__inner">
        <a className="nav__logo" href="#top" aria-label="SATUSEHAT Design System — beranda">
          <Image
            src="/design-system/icons/logo.svg"
            alt="SatuSehat Design System Logo"
            width={100}
            height={20}
            className="logo logo--light h-8 sm:h-10 w-auto object-contain dark:hidden"
            style={{ width: "auto" }}
            priority
          />
          <Image
            src="/design-system/icons/logo-light.svg"
            alt="SatuSehat Design System Logo"
            width={100}
            height={32}
            className="logo logo--dark h-8 sm:h-10 w-auto object-contain hidden dark:block"
            style={{ width: "auto" }}
          />
        </a>

        <nav className="nav__links" aria-label="Utama">
          <a href="#fondasi">{dict["nav.foundations"]}</a>
          <Link href="/components/accordion">{dict["nav.components"]}</Link>
        </nav>

        <div className="nav__actions">
          <div
            className="nav__toggles"
            id="navToggles"
            ref={navTogglesRef}
            style={
              {
                "--tx": isScrolled ? "0px" : lang === "en" ? "211px" : "101px",
              } as React.CSSProperties
            }
          >
            <div className="seg" role="group" aria-label={dict["aria.language"]}>
              <button
                type="button"
                className={`seg__btn ${lang === "id" ? "is-active" : ""}`}
                onClick={() => onLangChange("id")}
                aria-pressed={lang === "id"}
              >
                ID
              </button>
              <button
                type="button"
                className={`seg__btn ${lang === "en" ? "is-active" : ""}`}
                onClick={() => onLangChange("en")}
                aria-pressed={lang === "en"}
              >
                EN
              </button>
            </div>
            <div className="seg" role="group" aria-label={dict["aria.theme"]}>
              <button
                type="button"
                className={`seg__btn seg__btn--icon ${theme === "light" ? "is-active" : ""}`}
                onClick={() => onThemeChange("light")}
                aria-pressed={theme === "light"}
                aria-label={dict["aria.light"]}
              >
                <svg className="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              </button>
              <button
                type="button"
                className={`seg__btn seg__btn--icon ${theme === "dark" ? "is-active" : ""}`}
                onClick={() => onThemeChange("dark")}
                aria-pressed={theme === "dark"}
                aria-label={dict["aria.dark"]}
              >
                <svg className="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
                </svg>
              </button>
            </div>
          </div>

          <div className="nav__scrolled-only" id="navCta" ref={navCtaRef}>
            <span className="nav__divider" aria-hidden="true" />
            <Link href="/overview" className="btn btn--primary btn--sm">
              {dict["cta.start"]}
            </Link>
          </div>
        </div>

        <div className="nav__mobile-actions">
          <Link
            className="btn btn--primary btn--xs"
            href="/overview"
            style={{ display: showMobileCta ? "" : "none" }}
          >
            {dict["cta.start"]}
          </Link>
          <button
            ref={openBtnRef}
            type="button"
            className="icon-btn"
            id="menuOpen"
            aria-label={dict["aria.openMenu"]}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobileMenu"
            style={{ minWidth: 44, minHeight: 44 }}
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <svg className="ic" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 5h16M4 12h16M4 19h16" />
            </svg>
          </button>
        </div>
      </div>

      <div
        className={openAnim ? "backdrop--active" : ""}
        style={{ display: openAnim ? "block" : "none" }}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      <div
        className={`mmenu ${openAnim ? "is-open" : ""}`}
        id="mobileMenu"
        hidden={!rendered}
        aria-hidden={!isMobileMenuOpen}
      >
        <div className="mmenu__top">
          <Image
            src="/design-system/icons/logo.svg"
            alt="SatuSehat Design System Logo"
            width={100}
            height={20}
            className="logo logo--light h-8 sm:h-10 w-auto object-contain dark:hidden"
            style={{ width: "auto" }}
          />
          <Image
            src="/design-system/icons/logo-light.svg"
            alt="SatuSehat Design System Logo"
            width={100}
            height={32}
            className="logo logo--dark h-8 sm:h-10 w-auto object-contain hidden dark:block"
            style={{ width: "auto" }}
          />
          <button
            ref={closeBtnRef}
            type="button"
            className="icon-btn icon-btn--muted"
            id="menuClose"
            aria-label={dict["aria.closeMenu"]}
            style={{ minWidth: 44, minHeight: 44 }}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <svg className="ic" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="mmenu__links" aria-label="Utama (seluler)">
          <a href="#fondasi" className="is-active" onClick={() => setIsMobileMenuOpen(false)}>
            <span>{dict["nav.foundations"]}</span>
            <span className="sp" />
            <svg className="ic" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </a>
          <Link href="/components/accordion" onClick={() => setIsMobileMenuOpen(false)}>
            <span>{dict["nav.components"]}</span>
            <span className="sp" />
            <svg className="ic" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </Link>
        </nav>

        <div className="mmenu__prefs">
          <div className="seg seg--block" role="group" aria-label={dict["aria.theme"]}>
            <button
              type="button"
              className={`seg__btn ${theme === "light" ? "is-active" : ""}`}
              onClick={() => onThemeChange("light")}
              aria-pressed={theme === "light"}
            >
              <svg className="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
              <span>{dict["theme.light"]}</span>
            </button>
            <button
              type="button"
              className={`seg__btn ${theme === "dark" ? "is-active" : ""}`}
              onClick={() => onThemeChange("dark")}
              aria-pressed={theme === "dark"}
            >
              <svg className="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
              </svg>
              <span>{dict["theme.dark"]}</span>
            </button>
          </div>
          <div className="seg seg--block" role="group" aria-label={dict["aria.language"]}>
            <button
              type="button"
              className={`seg__btn ${lang === "id" ? "is-active" : ""}`}
              onClick={() => onLangChange("id")}
              aria-pressed={lang === "id"}
            >
              ID
            </button>
            <button
              type="button"
              className={`seg__btn ${lang === "en" ? "is-active" : ""}`}
              onClick={() => onLangChange("en")}
              aria-pressed={lang === "en"}
            >
              EN
            </button>
          </div>
        </div>

        <div className="mmenu__cta">
          <Link
            href="/overview"
            className="btn btn--primary btn--block"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            {dict["cta.start"]}
          </Link>
        </div>
      </div>
    </header>
  );
}

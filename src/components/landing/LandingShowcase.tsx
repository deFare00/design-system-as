"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { LandingLang } from "@/lib/i18n/landing-dict";

export function LandingHero({
  dict,
  lang,
  heroCtasRef,
}: {
  dict: Record<string, string>;
  lang: LandingLang;
  heroCtasRef: React.RefObject<HTMLDivElement | null>;
}) {
  const words = dict["hero.title"].split(" ");
  return (
    <section className="hero" id="top">
      <div
        className="dots"
        style={
          {
            "--cx": "100%",
            "--cy": "20%",
            "--sx": "150%",
            "--sy": "220%",
            "--a": 0.25,
          } as React.CSSProperties
        }
        aria-hidden="true"
      />
      <div className="wrap hero__inner">
        <h1 className="hero__title" aria-label={dict["hero.title"]}>
          {words.map((word, i) => (
            <React.Fragment key={`${lang}-${i}-${word}`}>
              <span className="w" aria-hidden="true">
                <span style={{ "--i": i } as React.CSSProperties}>{word}</span>
              </span>
              {i < words.length - 1 && " "}
            </React.Fragment>
          ))}
        </h1>
        <div className="hero__bottom">
          <p className="hero__sub enter" style={{ "--d": "520ms" } as React.CSSProperties}>
            {dict["hero.sub"]}
          </p>
          <div
            className="hero__ctas enter"
            style={{ "--d": "600ms" } as React.CSSProperties}
            ref={heroCtasRef}
          >
            <Link href="/overview" className="btn btn--primary">
              {dict["cta.use"]}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LandingShowcase({
  dict,
  showcaseStageRef,
}: {
  dict: Record<string, string>;
  showcaseStageRef: React.RefObject<HTMLDivElement | null>;
}) {
  const floorSteps = [
    ["100", "900"],
    ["200", "800"],
    ["300", "700"],
    ["400", "600"],
    ["500", "500"],
    ["600", "400"],
    ["700", "300"],
    ["800", "200"],
    ["900", "100"],
  ];

  const greenRow1 = [
    { step: "100", hex: "#E1FBFA", dark: false },
    { step: "200", hex: "#B8EDEA", dark: false },
    { step: "300", hex: "#80DCD8", dark: false },
    { step: "400", hex: "#20D6CD", dark: false },
    { step: "500", hex: "#16B3AC", dark: true },
  ];
  const greenRow2 = [
    { step: "600", hex: "#128F8A", dark: true },
    { step: "700", hex: "#0D6B67", dark: true },
    { step: "800", hex: "#094845", dark: true },
    { step: "900", hex: "#062F2D", dark: true },
  ];
  const blueRow1 = [
    { step: "100", hex: "#EBF3FF", dark: false },
    { step: "200", hex: "#CEE6FE", dark: false },
    { step: "300", hex: "#98CAFE", dark: false },
    { step: "400", hex: "#60ADFE", dark: false },
    { step: "500", hex: "#3899FE", dark: true },
  ];
  const blueRow2 = [
    { step: "600", hex: "#1E81E8", dark: true },
    { step: "700", hex: "#1968BD", dark: true },
    { step: "800", hex: "#144E8C", dark: true },
    { step: "900", hex: "#0D3255", dark: true },
  ];

  return (
    <section className="showcase" aria-label={dict["aria.preview"]}>
      <div
        className="stage"
        ref={showcaseStageRef}
        data-stage="true"
        data-w="1440"
        data-h="878"
      >
        <div className="floor" data-reveal-group="true">
          {floorSteps.map(([l, d], idx) => (
            <div
              key={idx}
              className="floor__sw"
              style={{ "--i": idx } as React.CSSProperties}
              data-l={l}
              data-d={d}
            >
              <span className="floor__l">{`green-${l}`}</span>
              <span className="floor__d">{`green-${d}`}</span>
            </div>
          ))}
        </div>

        <div className="stage__inner">
          <div
            className="dots"
            style={
              {
                "--cx": "50%",
                "--cy": "54%",
                "--sx": "148%",
                "--sy": "148%",
                "--a": 0.22,
              } as React.CSSProperties
            }
            aria-hidden="true"
          />

          <div className="docs" data-reveal="rise" aria-hidden="true">
            <aside className="docs__side">
              <Image
                src="/design-system/icons/logo.svg"
                alt="SatuSehat Design System Logo"
                width={80}
                height={20}
                className="logo logo--light h-8 w-50 object-contain dark:hidden"
              />
              <Image
                src="/design-system/icons/logo-light.svg"
                alt="SatuSehat Design System Logo"
                width={80}
                height={32}
                className="logo logo--dark h-8 w-50 object-contain hidden dark:block"
              />
              <div className="docs__search">
                <svg className="ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" />
                  <path d="M21 21l-6 -6" />
                </svg>
                <span>{dict["docs.search"]}</span>
              </div>

              <div className="docs__group">
                <p className="docs__eyebrow">{dict["docs.start"]}</p>
                <div className="docs__item">
                  <svg className="ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 5v16" />
                    <path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z" />
                  </svg>
                  <span>{dict["docs.overview"]}</span>
                </div>
              </div>

              <div className="docs__group">
                <p className="docs__eyebrow">{dict["docs.foundations"]}</p>
                <div className="docs__item is-active">
                  <svg className="ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" />
                    <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
                    <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
                    <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
                    <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
                  </svg>
                  <span>{dict["docs.color"]}</span>
                </div>
                <div className="docs__item">
                  <svg className="ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 4v16" />
                    <path d="M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2" />
                    <path d="M9 20h6" />
                  </svg>
                  <span>{dict["docs.typography"]}</span>
                </div>
                <div className="docs__item">
                  <svg className="ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="18" height="18" x="3" y="3" rx="2" />
                    <path d="M3 9h18" />
                    <path d="M3 15h18" />
                    <path d="M9 3v18" />
                    <path d="M15 3v18" />
                  </svg>
                  <span>Spacing &amp; Grid</span>
                </div>
                <div className="docs__item">
                  <svg className="ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z" />
                    <rect x="3" y="14" width="7" height="7" rx="1" />
                    <circle cx="17.5" cy="17.5" r="3.5" />
                  </svg>
                  <span>{dict["docs.iconography"]}</span>
                </div>
              </div>

              <div className="docs__group">
                <p className="docs__eyebrow">{dict["docs.components"]}</p>
                <div className="docs__item">
                  <svg className="ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 4.1 12 6" />
                    <path d="m5.1 8-2.9-.8" />
                    <path d="m6 12-1.9 2" />
                    <path d="M7.2 2.2 8 5.1" />
                    <path d="M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z" />
                  </svg>
                  <span>Button</span>
                </div>
                <div className="docs__item">
                  <svg className="ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 20h-1a2 2 0 0 1-2-2 2 2 0 0 1-2 2H6" />
                    <path d="M13 8h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7" />
                    <path d="M5 16H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1" />
                    <path d="M6 4h1a2 2 0 0 1 2 2 2 2 0 0 1 2-2h1" />
                    <path d="M9 6v12" />
                  </svg>
                  <span>Input Field</span>
                </div>
                <div className="docs__item">
                  <svg className="ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="18" height="18" x="3" y="3" rx="2" />
                  </svg>
                  <span>Card</span>
                </div>
              </div>
            </aside>

            <div className="docs__content">
              <p className="docs__crumb">{dict["docs.crumb"]}</p>
              <p className="docs__title">{dict["docs.title"]}</p>
              <p className="docs__desc">{dict["docs.desc"]}</p>

              <p className="docs__label">Teal Green — Primary Green</p>
              <div className="sw-row">
                {greenRow1.map((c) => (
                  <span
                    key={c.step}
                    className={`sw ${c.dark ? "sw--dark" : ""}`}
                    style={{ "--c": `var(--green-${c.step})` } as React.CSSProperties}
                  >
                    <b>{c.step}</b>
                    <small>{c.hex}</small>
                  </span>
                ))}
              </div>
              <div className="sw-row">
                {greenRow2.map((c) => (
                  <span
                    key={c.step}
                    className={`sw ${c.dark ? "sw--dark" : ""}`}
                    style={{ "--c": `var(--green-${c.step})` } as React.CSSProperties}
                  >
                    <b>{c.step}</b>
                    <small>{c.hex}</small>
                  </span>
                ))}
                <span className="sw sw--empty" />
              </div>

              <p className="docs__label">Clear Blue — Primary Blue</p>
              <div className="sw-row">
                {blueRow1.map((c) => (
                  <span
                    key={c.step}
                    className={`sw ${c.dark ? "sw--dark" : ""}`}
                    style={{ "--c": `var(--blue-${c.step})` } as React.CSSProperties}
                  >
                    <b>{c.step}</b>
                    <small>{c.hex}</small>
                  </span>
                ))}
              </div>
              <div className="sw-row">
                {blueRow2.map((c) => (
                  <span
                    key={c.step}
                    className={`sw ${c.dark ? "sw--dark" : ""}`}
                    style={{ "--c": `var(--blue-${c.step})` } as React.CSSProperties}
                  >
                    <b>{c.step}</b>
                    <small>{c.hex}</small>
                  </span>
                ))}
                <span className="sw sw--empty" />
              </div>
            </div>
          </div>

          <div
            className="float float--type-light"
            data-reveal="pop"
            style={{ "--d": "420ms", "--r": "3deg" } as React.CSSProperties}
            aria-hidden="true"
          >
            <span>Aa</span>
          </div>
          <div
            className="float float--type-dark"
            data-reveal="pop"
            style={{ "--d": "500ms", "--r": "-5deg" } as React.CSSProperties}
            aria-hidden="true"
          >
            <span>Aa</span>
          </div>
          <div
            className="float float--bubble b1"
            data-reveal="pop"
            style={{ "--d": "300ms" } as React.CSSProperties}
            aria-hidden="true"
          >
            <svg className="ic" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5" />
              <path d="M15 12h.01" />
              <path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1" />
              <path d="M9 12h.01" />
            </svg>
          </div>
          <div
            className="float float--bubble b2"
            data-reveal="pop"
            style={{ "--d": "380ms" } as React.CSSProperties}
            aria-hidden="true"
          >
            <svg className="ic" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 22h5a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v7" />
              <path d="M14 2v5a1 1 0 0 0 1 1h5" />
              <path d="M3.62 18.8A2.25 2.25 0 1 1 7 15.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a1 1 0 0 1-1.507 0z" />
            </svg>
          </div>
          <div
            className="float float--bubble b3"
            data-reveal="pop"
            style={{ "--d": "460ms" } as React.CSSProperties}
            aria-hidden="true"
          >
            <svg className="ic" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 2v2" />
              <path d="M5 2v2" />
              <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
              <path d="M8 15a6 6 0 0 0 12 0v-3" />
              <circle cx="20" cy="10" r="2" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LandingColorBand() {
  const swatches = [
    { step: "100", hex: "#E1FBFA", dark: "" },
    { step: "200", hex: "#B8EDEA", dark: "" },
    { step: "300", hex: "#80DCD8", dark: "" },
    { step: "400", hex: "#20D6CD", dark: "" },
    { step: "500", hex: "#16B3AC", dark: "" },
    { step: "600", hex: "#128F8A", dark: "band__sw--dark1" },
    { step: "700", hex: "#0D6B67", dark: "band__sw--dark" },
    { step: "800", hex: "#094845", dark: "band__sw--dark" },
    { step: "900", hex: "#062F2D", dark: "band__sw--dark" },
  ];

  return (
    <section className="band" aria-label="Palet hijau" data-reveal-group="true">
      {swatches.map((sw, i) => (
        <div
          key={sw.step}
          className={`band__sw ${sw.dark}`}
          style={{ "--c": `var(--green-${sw.step})`, "--i": i } as React.CSSProperties}
        >
          <span>{`green-${sw.step}`}</span>
          <small>{sw.hex}</small>
        </div>
      ))}
    </section>
  );
}

export function LandingFoundations({ dict }: { dict: Record<string, string> }) {
  return (
    <section className="found" id="fondasi">
      <div
        className="dots"
        style={
          {
            "--cx": "10%",
            "--cy": "90%",
            "--sx": "90%",
            "--sy": "160%",
            "--a": 0.27,
          } as React.CSSProperties
        }
        aria-hidden="true"
      />
      <div className="wrap found__inner">
        <h2 className="h2" data-reveal="true">
          {dict["found.title"]}
        </h2>
        <div className="index" data-reveal-group="true">
          <Link
            className="index__row"
            href="/tokens/colors"
            style={{ "--i": 0 } as React.CSSProperties}
          >
            <span className="index__text">
              <span className="index__name">{dict["found.color"]}</span>
              <span className="index__desc">{dict["found.colorDesc"]}</span>
            </span>
            <span className="index__spec spec-color" aria-hidden="true">
              <span className="chips">
                <i style={{ "--c": "var(--green-200)", "--j": 0 } as React.CSSProperties} />
                <i style={{ "--c": "var(--green-400)", "--j": 1 } as React.CSSProperties} />
                <i style={{ "--c": "var(--green-500)", "--j": 2 } as React.CSSProperties} />
                <i style={{ "--c": "var(--green-700)", "--j": 3 } as React.CSSProperties} />
                <i style={{ "--c": "var(--green-900)", "--j": 4 } as React.CSSProperties} />
              </span>
              <span className="chips">
                <i style={{ "--c": "var(--blue-200)", "--j": 5 } as React.CSSProperties} />
                <i style={{ "--c": "var(--blue-400)", "--j": 6 } as React.CSSProperties} />
                <i style={{ "--c": "var(--blue-500)", "--j": 7 } as React.CSSProperties} />
                <i style={{ "--c": "var(--blue-700)", "--j": 8 } as React.CSSProperties} />
                <i style={{ "--c": "var(--blue-900)", "--j": 9 } as React.CSSProperties} />
              </span>
            </span>
            <span className="index__chev">
              <svg className="ic" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 6l6 6l-6 6" />
              </svg>
            </span>
          </Link>

          <Link
            className="index__row"
            href="/tokens/typography"
            style={{ "--i": 1 } as React.CSSProperties}
          >
            <span className="index__text">
              <span className="index__name">{dict["found.type"]}</span>
              <span className="index__desc">{dict["found.typeDesc"]}</span>
            </span>
            <span className="index__spec spec-type" aria-hidden="true">
              <b>Aa</b>
              <span>Aa</span>
            </span>
            <span className="index__chev">
              <svg className="ic" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 6l6 6l-6 6" />
              </svg>
            </span>
          </Link>

          <a
            className="index__row"
            href="#fondasi"
            style={{ "--i": 2 } as React.CSSProperties}
          >
            <span className="index__text">
              <span className="index__name">Icons</span>
              <span className="index__desc">{dict["found.iconsDesc"]}</span>
            </span>
            <span className="index__spec spec-icons" aria-hidden="true">
              <i style={{ "--j": 0 } as React.CSSProperties}>
                <svg className="ic" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 5a1 1 0 0 1 1 -1h16a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-16a1 1 0 0 1 -1 -1l0 -10" />
                  <path d="M7 20h10" />
                  <path d="M9 16v4" />
                  <path d="M15 16v4" />
                  <path d="M7 10h2l2 3l2 -6l1 3h3" />
                </svg>
              </i>
              <i style={{ "--j": 1 } as React.CSSProperties}>
                <svg className="ic" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 4h-1a2 2 0 0 0 -2 2v3.5a5.5 5.5 0 0 0 11 0v-3.5a2 2 0 0 0 -2 -2h-1" />
                  <path d="M8 15a6 6 0 1 0 12 0v-3" />
                  <path d="M11 3v2" />
                  <path d="M6 3v2" />
                  <path d="M18 10a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                </svg>
              </i>
              <i style={{ "--j": 2 } as React.CSSProperties}>
                <svg className="ic" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 3l4 4" />
                  <path d="M19 5l-4.5 4.5" />
                  <path d="M11.5 6.5l6 6" />
                  <path d="M16.5 11.5l-6.5 6.5h-4v-4l6.5 -6.5" />
                  <path d="M7.5 12.5l1.5 1.5" />
                  <path d="M10.5 9.5l1.5 1.5" />
                  <path d="M3 21l3 -3" />
                </svg>
              </i>
              <i style={{ "--j": 3 } as React.CSSProperties}>
                <svg className="ic" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                  <path d="M16 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                  <path d="M2 5h2.5l1.632 4.897a6 6 0 0 0 5.693 4.103h2.675a5.5 5.5 0 0 0 0 -11h-.5v6" />
                  <path d="M6 9h14" />
                  <path d="M9 17l1 -3" />
                  <path d="M16 14l1 3" />
                </svg>
              </i>
              <i style={{ "--j": 4 } as React.CSSProperties}>
                <svg className="ic" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4.5 12.5l8 -8a4.94 4.94 0 0 1 7 7l-8 8a4.94 4.94 0 0 1 -7 -7" />
                  <path d="M8.5 8.5l7 7" />
                </svg>
              </i>
              <i style={{ "--j": 5 } as React.CSSProperties}>
                <svg className="ic" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
                  <path d="M10 16.5l2 -3l2 3m-2 -3v-2l3 -1m-6 0l3 1" />
                  <circle cx="11.5" cy="7.5" r=".5" fill="currentColor" />
                </svg>
              </i>
            </span>
            <span className="index__chev">
              <svg className="ic" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 6l6 6l-6 6" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

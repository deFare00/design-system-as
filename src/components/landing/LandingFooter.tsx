"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail } from "lucide-react";
import { PulseSvg } from "./PulseSvg";

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function XIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function LandingFooter({
  dict,
  footerRef,
  pulseRef,
}: {
  dict: Record<string, string>;
  footerRef: React.RefObject<HTMLElement | null>;
  pulseRef: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <footer className="footer" id="footer" ref={footerRef}>
      <div className="wrap footer__inner">
        <div
          className="footer__top"
          data-fr="true"
          style={{ "--fd": "120ms" } as React.CSSProperties}
        >
          <p
            className="footer__headline"
            dangerouslySetInnerHTML={{ __html: dict["ft.headline"] }}
          />
          <nav className="footer__cols" aria-label="Navigasi footer">
            <div className="footer__col">
              <p className="footer__head">{dict["ft.explore"]}</p>
              <a href="#fondasi">{dict["nav.foundations"]}</a>
              <Link href="/components/accordion">{dict["nav.components"]}</Link>
            </div>
            <div className="footer__col">
              <p className="footer__head">{dict["ft.ministry"]}</p>
              <a href="https://satusehat.kemkes.go.id" target="_blank" rel="noreferrer">
                {dict["ft.about"]}
              </a>
              <a
                href="https://satusehat.kemkes.go.id/platform/terms-and-privacy"
                target="_blank"
                rel="noreferrer"
              >
                {dict["ft.privacy"]}
              </a>
            </div>
          </nav>
        </div>

        <div
          className="pulse"
          ref={pulseRef}
          data-pulse="true"
          data-fr="true"
          style={{ "--fd": "220ms" } as React.CSSProperties}
          aria-hidden="true"
        >
          <PulseSvg />
        </div>

        <div
          className="footer__bottom"
          data-fr="true"
          style={{ "--fd": "320ms" } as React.CSSProperties}
        >
          <Image
            src="/design-system/icons/logo-light.svg"
            alt="SatuSehat Design System Logo"
            width={100}
            height={32}
            className="h-8 sm:h-10 w-auto object-contain block"
          />
          <div className="footer__meta">
            <div
              className="footer__socials"
              aria-label="Media sosial dan kontak Kementerian Kesehatan"
            >
              <a
                href="https://www.instagram.com/kemenkes_ri/"
                target="_blank"
                rel="noreferrer"
                className="footer__social-link"
                aria-label="Instagram Kementerian Kesehatan RI"
              >
                <InstagramIcon size={18} />
              </a>
              <a
                href="https://x.com/KemenkesRI"
                target="_blank"
                rel="noreferrer"
                className="footer__social-link"
                aria-label="X (Twitter) Kementerian Kesehatan RI"
              >
                <XIcon size={18} />
              </a>
              <a
                href="mailto:kontak@kemkes.go.id"
                className="footer__social-link"
                aria-label="Email kontak@kemkes.go.id"
              >
                <Mail size={18} strokeWidth={1.8} aria-hidden="true" />
              </a>
            </div>
            <p className="footer__copy">{dict["ft.copy"]}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

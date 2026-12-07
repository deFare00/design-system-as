"use client";

import React from "react";
import Button from "@ttdk-design-system/library-react/web/button";
import "@ttdk-design-system/library-react/web/button/button.css";
import { ComponentDocPage } from "@/components/docs/ComponentDocPage";
import { CodeSnippet } from "@/components/docs/CodeSnippet";

const CODE_APPEARANCE = `// 1. Varian & Appearance Tombol
import React from "react";
import Button from "@ttdk-design-system/library-react/web/button";

export default function ButtonAppearanceDemo() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      {/* Solid (Default) */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" }}>
        <span style={{ fontSize: "12px", width: "70px", color: "#888" }}>Solid:</span>
        <Button appearance="solid" variant="primary">Primary</Button>
        <Button appearance="solid" variant="info">Info</Button>
        <Button appearance="solid" variant="warning">Warning</Button>
        <Button appearance="solid" variant="danger">Danger</Button>
        <Button appearance="solid" variant="neutral">Neutral</Button>
        <Button appearance="solid" variant="disabled">Disabled</Button>
      </div>

      {/* Soft */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" }}>
        <span style={{ fontSize: "12px", width: "70px", color: "#888" }}>Soft:</span>
        <Button appearance="soft" variant="primary">Primary</Button>
        <Button appearance="soft" variant="info">Info</Button>
        <Button appearance="soft" variant="warning">Warning</Button>
        <Button appearance="soft" variant="danger">Danger</Button>
        <Button appearance="soft" variant="neutral">Neutral</Button>
        <Button appearance="soft" variant="disabled">Disabled</Button>
      </div>

      {/* Outline */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" }}>
        <span style={{ fontSize: "12px", width: "70px", color: "#888" }}>Outline:</span>
        <Button appearance="outline" variant="primary">Primary</Button>
        <Button appearance="outline" variant="info">Info</Button>
        <Button appearance="outline" variant="warning">Warning</Button>
        <Button appearance="outline" variant="danger">Danger</Button>
        <Button appearance="outline" variant="neutral">Neutral</Button>
        <Button appearance="outline" variant="disabled">Disabled</Button>
      </div>

      {/* Ghost */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" }}>
        <span style={{ fontSize: "12px", width: "70px", color: "#888" }}>Ghost:</span>
        <Button appearance="ghost" variant="primary">Primary</Button>
        <Button appearance="ghost" variant="info">Info</Button>
        <Button appearance="ghost" variant="warning">Warning</Button>
        <Button appearance="ghost" variant="danger">Danger</Button>
        <Button appearance="ghost" variant="neutral">Neutral</Button>
        <Button appearance="ghost" variant="disabled">Disabled</Button>
      </div>

      {/* Link */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" }}>
        <span style={{ fontSize: "12px", width: "70px", color: "#888" }}>Link:</span>
        <Button appearance="link" variant="primary">Primary</Button>
        <Button appearance="link" variant="info">Info</Button>
        <Button appearance="link" variant="warning">Warning</Button>
        <Button appearance="link" variant="danger">Danger</Button>
        <Button appearance="link" variant="neutral">Neutral</Button>
        <Button appearance="link" variant="disabled">Disabled</Button>
      </div>
    </div>
  );
}`;

const CODE_SIZES = `// 3. Ukuran (sm, md, lg) & Variasi Sudut (Rounded)
import React from "react";
import Button from "@ttdk-design-system/library-react/web/button";

export default function ButtonSizesDemo() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" }}>
      <Button size="sm" variant="primary">Kecil (36px)</Button>
      <Button size="md" variant="primary">Sedang (48px)</Button>
      <Button size="lg" variant="primary">Besar (56px)</Button>
      <Button variant="outline" rounded="none">Tanpa Sudut (None)</Button>
      <Button variant="outline" rounded="sm">Sudut SM</Button>
      <Button variant="outline" rounded="md">Sudut MD</Button>
      <Button variant="outline" rounded="lg">Sudut LG</Button>
      <Button variant="outline" rounded="full">Sudut Penuh (Full)</Button>
    </div>
  );
}`;

const CODE_STATES = `// 4. Status (Memuat, Nonaktif, Hanya Ikon)
import React from "react";
import Button from "@ttdk-design-system/library-react/web/button";

export default function ButtonStatesDemo() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" }}>
      <Button loading variant="primary">Memuat Data...</Button>
      <Button loading variant="outline">Memproses...</Button>
      <Button disabled variant="primary">Tombol Nonaktif</Button>
      <Button variant="outline" iconOnly rounded="full" aria-label="Simpan">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
        </svg>
      </Button>
    </div>
  );
}`;

const APPEARANCES = ["solid", "soft", "outline", "ghost", "link"] as const;
const VARIANTS = ["primary", "info", "warning", "danger", "neutral", "disabled"] as const;

export default function ButtonDocPage() {
  return (
    <ComponentDocPage
      title="Button"
      desc="Komponen tombol interaktif serbaguna untuk aksi, formulir, dan navigasi dengan varian tema, ukuran, status loading, dan ikon."
      pkg="@ttdk-design-system/library-react/web/button"
    >
      <div className="ttdk-showcase-section">
        <div className="ttdk-card" style={{ marginBottom: "28px" }}>
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">
              1. Varian (Primary, Info, Warning, Danger, Neutral, Disabled) &amp; Appearance (Solid, Soft, Outline, Ghost, Link)
            </span>
          </div>
          <div className="ttdk-card-body" style={{ padding: "24px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {APPEARANCES.map((app) => (
                <div
                  key={app}
                  style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" }}
                >
                  <span style={{ fontSize: "12px", width: "70px", color: "#888", textTransform: "capitalize" }}>
                    {app}:
                  </span>
                  {VARIANTS.map((v) => (
                    <Button key={v} appearance={app} variant={v}>
                      {v.charAt(0).toUpperCase() + v.slice(1)}
                    </Button>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <CodeSnippet code={CODE_APPEARANCE} />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "28px" }}>
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">
              2. Ukuran (sm, md, lg) &amp; Variasi Sudut (Rounded)
            </span>
          </div>
          <div className="ttdk-card-body" style={{ padding: "24px" }}>
            <div className="ttdk-preview-row">
              <Button size="sm" variant="primary">Kecil (36px)</Button>
              <Button size="md" variant="primary">Sedang (48px)</Button>
              <Button size="lg" variant="primary">Besar (56px)</Button>
              <Button variant="primary" appearance="outline" rounded="none">Tanpa Sudut (None)</Button>
              <Button variant="primary" appearance="outline" rounded="sm">Sudut SM</Button>
              <Button variant="primary" appearance="outline" rounded="md">Sudut MD</Button>
              <Button variant="primary" appearance="outline" rounded="lg">Sudut LG</Button>
              <Button variant="primary" appearance="outline" rounded="full">Sudut Penuh (Full)</Button>
            </div>
          </div>
          <CodeSnippet code={CODE_SIZES} />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "28px" }}>
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">
              3. Status (Memuat, Nonaktif, Hanya Ikon)
            </span>
          </div>
          <div className="ttdk-card-body" style={{ padding: "24px" }}>
            <div className="ttdk-preview-row">
              <Button loading size="sm" variant="primary">Memuat Data...</Button>
              <Button loading size="md" variant="primary" appearance="outline">Memproses...</Button>
              <Button loading size="lg" variant="primary" appearance="outline">Memproses...</Button>
              <Button disabled variant="primary">Tombol Nonaktif</Button>
              <Button variant="primary" appearance="outline" iconOnly rounded="full" aria-label="Simpan">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                </svg>
              </Button>
            </div>
          </div>
          <CodeSnippet code={CODE_STATES} />
        </div>
      </div>
    </ComponentDocPage>
  );
}

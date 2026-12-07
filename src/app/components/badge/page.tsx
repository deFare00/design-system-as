"use client";

import React from "react";
import Badge from "@ttdk-design-system/library-react/web/badge";
import "@ttdk-design-system/library-react/web/badge/badge.css";
import { ComponentDocPage } from "@/components/docs/ComponentDocPage";
import { CodeSnippet } from "@/components/docs/CodeSnippet";

const CODE_VARIANTS = `import Badge from "@ttdk-design-system/library-react/web/badge";
import "@ttdk-design-system/library-react/web/badge/badge.css";

export default function VariantsDemo() {
  return (
    <div className="flex flex-wrap gap-2 items-center">
      <Badge variant="primary" label="Primary" />
      <Badge variant="success" label="Aktif / Selesai" />
      <Badge variant="info" label="Informasi" />
      <Badge variant="warning" label="Menunggu" />
      <Badge variant="danger" label="Dibatalkan" />
      <Badge variant="neutral" label="Netral" />
      <Badge variant="disabled" label="Tidak Aktif" />
    </div>
  );
}`;

const CODE_APPEARANCE = `import Badge from "@ttdk-design-system/library-react/web/badge";
import "@ttdk-design-system/library-react/web/badge/badge.css";

export default function AppearanceDemo() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-2 items-center">
        <span style={{ fontSize: "12px", width: "70px", color: "#666" }}>Soft:</span>
        <Badge appearance="soft" variant="primary" label="Utama" />
        <Badge appearance="soft" variant="success" label="Sukses" />
        <Badge appearance="soft" variant="warning" label="Peringatan" />
        <Badge appearance="soft" variant="danger" label="Bahaya" />
        <Badge appearance="soft" variant="neutral" label="Netral" />
        <Badge appearance="soft" variant="disabled" label="Tidak Aktif" />
      </div>
      <div className="flex gap-2 items-center">
        <span style={{ fontSize: "12px", width: "70px", color: "#666" }}>Solid:</span>
        <Badge appearance="solid" variant="primary" label="Utama" />
        <Badge appearance="solid" variant="success" label="Sukses" />
        <Badge appearance="solid" variant="warning" label="Peringatan" />
        <Badge appearance="solid" variant="danger" label="Bahaya" />
        <Badge appearance="solid" variant="neutral" label="Netral" />
        <Badge appearance="solid" variant="disabled" label="Tidak Aktif" />
      </div>
      <div className="flex gap-2 items-center">
        <span style={{ fontSize: "12px", width: "70px", color: "#666" }}>Outline:</span>
        <Badge appearance="outline" variant="primary" label="Utama" />
        <Badge appearance="outline" variant="success" label="Sukses" />
        <Badge appearance="outline" variant="warning" label="Peringatan" />
        <Badge appearance="outline" variant="danger" label="Bahaya" />
        <Badge appearance="outline" variant="neutral" label="Netral" />
        <Badge appearance="outline" variant="disabled" label="Tidak Aktif" />
      </div>
    </div>
  );
}`;

const CODE_SIZES = `import Badge from "@ttdk-design-system/library-react/web/badge";
import "@ttdk-design-system/library-react/web/badge/badge.css";

export default function SizesDemo() {
  return (
    <div className="flex items-center gap-3">
      <Badge size="sm" variant="success" label="Kecil (sm: 28px)" dot={true} />
      <Badge size="md" variant="success" label="Sedang (md: 32px)" dot={true} />
      <Badge size="lg" variant="success" label="Besar (lg: 38px)" dot={true} />
    </div>
  );
}`;

export default function BadgeDocPage() {
  return (
    <ComponentDocPage
      title="Badge"
      desc="Label indikator status ringkas untuk menampilkan kategori, tag numerik, dan status faskes."
      pkg="@ttdk-design-system/library-react/web/badge"
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">1. Varian Warna Semantik</span>
          </div>
          <div className="ttdk-card-body">
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center" }}>
              <Badge variant="primary" label="Primary" />
              <Badge variant="success" label="Aktif / Selesai" />
              <Badge variant="info" label="Informasi" />
              <Badge variant="warning" label="Menunggu" />
              <Badge variant="danger" label="Dibatalkan" />
              <Badge variant="neutral" label="Netral" />
              <Badge variant="disabled" label="Tidak Aktif" />
            </div>
          </div>
          <CodeSnippet code={CODE_VARIANTS} />
        </div>

        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">
              2. Gaya Tampilan (Soft, Solid, Outline)
            </span>
          </div>
          <div className="ttdk-card-body">
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {(
                [
                  { label: "Soft:", app: "soft" as const },
                  { label: "Solid:", app: "solid" as const },
                  { label: "Outline:", app: "outline" as const },
                ]
              ).map((row) => (
                <div
                  key={row.app}
                  style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}
                >
                  <span style={{ fontSize: "12px", width: "70px", color: "#666" }}>
                    {row.label}
                  </span>
                  <Badge appearance={row.app} variant="primary" label="Utama" />
                  <Badge appearance={row.app} variant="success" label="Sukses" />
                  <Badge appearance={row.app} variant="warning" label="Peringatan" />
                  <Badge appearance={row.app} variant="danger" label="Bahaya" />
                  <Badge appearance={row.app} variant="neutral" label="Netral" />
                  <Badge appearance={row.app} variant="disabled" label="Tidak Aktif" />
                </div>
              ))}
            </div>
          </div>
          <CodeSnippet code={CODE_APPEARANCE} />
        </div>

        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">3. Ukuran &amp; Status Dot Indicator</span>
          </div>
          <div className="ttdk-card-body">
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "center" }}>
              <Badge size="sm" variant="success" label="Kecil (sm: 28px)" dot={true} />
              <Badge size="md" variant="success" label="Sedang (md: 32px)" dot={true} />
              <Badge size="lg" variant="success" label="Besar (lg: 38px)" dot={true} />
            </div>
          </div>
          <CodeSnippet code={CODE_SIZES} />
        </div>
      </div>
    </ComponentDocPage>
  );
}

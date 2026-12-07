"use client";

import { useState } from "react";
import Tabs from "@ttdk-design-system/library-react/web/tabs";
import "@ttdk-design-system/library-react/web/tabs/tabs.css";
import Text from "@ttdk-design-system/library-react/web/text";
import "@ttdk-design-system/library-react/web/text/text.css";
import { toast } from "@ttdk-design-system/library-react/web/sonner";
import { Layers, Type } from "lucide-react";
import { CodeSnippet } from "@/components/docs/CodeSnippet";

const headingsCode = `// 1. Hierarki Judul (Headings)
import Text from "@ttdk-design-system/library-react/web/text";

export default function HeadingsExample() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <Text as="h1">Heading 1 - Display Utama</Text>
      <Text as="h2">Heading 2 - Judul Halaman</Text>
      <Text as="h3">Heading 3 - Sub Judul Bagian</Text>
      <Text as="h4">Heading 4 - Judul Kartu Data</Text>
      <Text as="h5">Heading 5 - Label Modul Penting</Text>
      <Text as="h6">Heading 6 - Keterangan Kategori</Text>
    </div>
  );
}`;

const semanticCode = `// 2. Elemen Inline & Semantik
import Text from "@ttdk-design-system/library-react/web/text";

export default function SemanticExample() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      <Text as="p">Paragraf standar sistem satu data kesehatan nasional.</Text>
      <Text as="strong">Teks tebal penekanan khusus informasi penting.</Text>
      <Text as="em">Teks miring penjelasan atau istilah teknis kedokteran.</Text>
      <Text as="small" variant="neutral">Teks catatan kaki disclaimer data fasyankes.</Text>
      <div>
        <Text as="code">const faskesId = "KEMKES-ID-9021";</Text>
      </div>
    </div>
  );
}`;

const variantsCode = `// 3. Varian Warna Teks (Variants)
import Text from "@ttdk-design-system/library-react/web/text";

export default function ColorVariantsExample() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      <Text variant="neutral">Warna Neutral (Standar Kontras Tinggi)</Text>
      <Text variant="primary">Warna Primary (Brand TTDK)</Text>
      <Text variant="success">Warna Success (Status Berhasil)</Text>
      <Text variant="info">Warna Info (Informasi Panduan)</Text>
      <Text variant="warning">Warna Warning (Peringatan Validasi)</Text>
      <Text variant="danger">Warna Danger (Kesalahan / Bahaya)</Text>
    </div>
  );
}`;

const sizesCode = `// 4. Skala Ukuran Font (Size Scale)
import Text from "@ttdk-design-system/library-react/web/text";

export default function SizesExample() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      <Text size="xs">Teks Ekstra Kecil - 12px (xs)</Text>
      <Text size="sm">Teks Kecil - 14px (sm)</Text>
      <Text size="md">Teks Standar Body - 16px (md)</Text>
      <Text size="lg">Teks Besar - 18px (lg)</Text>
      <Text size="xl">Teks Ekstra Besar - 20px (xl)</Text>
      <Text size="2xl">Teks Judul Besar - 24px (2xl)</Text>
    </div>
  );
}`;

function TextVariationsGrid() {
  return (
    <div className="ttdk-showcase-section">
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
          gap: "20px",
        }}
      >
        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">1. Hierarki Judul (Headings)</div>
          </div>
          <div
            className="ttdk-card-body"
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            <Text as="h1">Heading 1 - Display Utama</Text>
            <Text as="h2">Heading 2 - Judul Halaman</Text>
            <Text as="h3">Heading 3 - Sub Judul Bagian</Text>
            <Text as="h4">Heading 4 - Judul Kartu Data</Text>
            <Text as="h5">Heading 5 - Label Modul Penting</Text>
            <Text as="h6">Heading 6 - Keterangan Kategori</Text>
          </div>
          <CodeSnippet code={headingsCode} />
        </div>

        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">2. Elemen Inline &amp; Semantik</div>
          </div>
          <div
            className="ttdk-card-body"
            style={{ display: "flex", flexDirection: "column", gap: "10px" }}
          >
            <Text as="p">Paragraf standar sistem satu data kesehatan nasional.</Text>
            <Text as="strong">Teks tebal penekanan khusus informasi penting.</Text>
            <Text as="em">Teks miring penjelasan atau istilah teknis kedokteran.</Text>
            <Text as="small" variant="neutral">
              Teks catatan kaki disclaimer data fasyankes.
            </Text>
            <div>
              <Text as="code">const faskesId = &quot;KEMKES-ID-9021&quot;;</Text>
            </div>
          </div>
          <CodeSnippet code={semanticCode} />
        </div>

        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">3. Varian Warna Teks (Variants)</div>
          </div>
          <div
            className="ttdk-card-body"
            style={{ display: "flex", flexDirection: "column", gap: "10px" }}
          >
            <Text variant="neutral">Warna Neutral (Standar Kontras Tinggi)</Text>
            <Text variant="primary">Warna Primary (Brand TTDK)</Text>
            <Text variant="success">Warna Success (Status Berhasil)</Text>
            <Text variant="info">Warna Info (Informasi Panduan)</Text>
            <Text variant="warning">Warna Warning (Peringatan Validasi)</Text>
            <Text variant="danger">Warna Danger (Kesalahan / Bahaya)</Text>
          </div>
          <CodeSnippet code={variantsCode} />
        </div>

        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">4. Skala Ukuran Font (Size Scale)</div>
          </div>
          <div
            className="ttdk-card-body"
            style={{ display: "flex", flexDirection: "column", gap: "8px" }}
          >
            <Text size="xs">Teks Ekstra Kecil - 12px (xs)</Text>
            <Text size="sm">Teks Kecil - 14px (sm)</Text>
            <Text size="md">Teks Standar Body - 16px (md)</Text>
            <Text size="lg">Teks Besar - 18px (lg)</Text>
            <Text size="xl">Teks Ekstra Besar - 20px (xl)</Text>
            <Text size="2xl">Teks Judul Besar - 24px (2xl)</Text>
          </div>
          <CodeSnippet code={sizesCode} />
        </div>
      </div>
    </div>
  );
}

const TYPOGRAPHY_GROUPS = [
  {
    id: "display",
    title: "Display (Manrope)",
    description:
      "Hierarki teks skala besar untuk Hero Banner, Landing Page, dan angka metrik utama.",
    items: [
      {
        name: "Display 64",
        family: "Manrope",
        weightLabel: "Bold",
        weight: 700,
        size: 64,
        lineHeight: "125%",
        lineHeightPx: 80,
        cssToken: "--ttdk-font-size-64",
      },
      {
        name: "Display 48",
        family: "Manrope",
        weightLabel: "Bold",
        weight: 700,
        size: 48,
        lineHeight: "125%",
        lineHeightPx: 60,
        cssToken: "--ttdk-font-size-48",
      },
      {
        name: "Display 32",
        family: "Manrope",
        weightLabel: "Bold",
        weight: 700,
        size: 32,
        lineHeight: "125%",
        lineHeightPx: 40,
        cssToken: "--ttdk-font-size-32",
      },
    ],
  },
  {
    id: "title",
    title: "Title (Manrope)",
    description:
      "Judul halaman, header section, kartu, dialog modal, dan panel informasi.",
    items: [
      {
        name: "Title 24 XtraBold",
        family: "Manrope",
        weightLabel: "Extra Bold",
        weight: 800,
        size: 24,
        lineHeight: "125%",
        lineHeightPx: 30,
        cssToken: "--ttdk-font-size-24",
      },
      {
        name: "Title 20 Bold",
        family: "Manrope",
        weightLabel: "Bold",
        weight: 700,
        size: 20,
        lineHeight: "125%",
        lineHeightPx: 25,
        cssToken: "--ttdk-font-size-20",
      },
      {
        name: "Title 18 Semibold",
        family: "Manrope",
        weightLabel: "Semi Bold",
        weight: 600,
        size: 18,
        lineHeight: "125%",
        lineHeightPx: 22,
        cssToken: "--ttdk-font-size-18",
      },
    ],
  },
  {
    id: "paragraph",
    title: "Paragraph (Manrope)",
    description:
      "Teks isi bacaan, artikel kesehatan, deskripsi bantuan, dan konten formulir.",
    items: [
      {
        name: "Paragraph 16 Regular",
        family: "Manrope",
        weightLabel: "Regular",
        weight: 400,
        size: 16,
        lineHeight: "150%",
        lineHeightPx: 24,
        cssToken: "--ttdk-font-size-16",
      },
      {
        name: "Paragraph 14 Regular",
        family: "Manrope",
        weightLabel: "Regular",
        weight: 400,
        size: 14,
        lineHeight: "150%",
        lineHeightPx: 21,
        cssToken: "--ttdk-font-size-14",
      },
      {
        name: "Paragraph 12 Regular",
        family: "Manrope",
        weightLabel: "Regular",
        weight: 400,
        size: 12,
        lineHeight: "150%",
        lineHeightPx: 18,
        cssToken: "--ttdk-font-size-12",
      },
    ],
  },
];

export default function TypographyTokensPage() {
  const [tab, setTab] = useState("tokens");
  const [previewText, setPreviewText] = useState(
    "Lindungi diri & sekitar dengan Vaksinasi"
  );
  const [category, setCategory] = useState("all");

  const filtered =
    category === "all"
      ? TYPOGRAPHY_GROUPS
      : TYPOGRAPHY_GROUPS.filter((g) => g.id === category);

  const copyToken = (token: string) => {
    navigator.clipboard.writeText(token);
    toast.success(`Token ${token} disalin!`);
  };

  return (
    <div className="ttdk-typography-token-page">
      <div className="ttdk-page-head">
        <h1 className="ttdk-page-title">Token Desain: Tipografi (Manrope)</h1>
        <p className="ttdk-page-desc">
          Hierarki tipografi resmi TTDK Design System menggunakan jenis font standar{" "}
          <strong>Manrope</strong> untuk keterbacaan tingkat tinggi pada layar digital.
        </p>
      </div>

      <div style={{ marginTop: "20px" }}>
        <Tabs
          value={tab}
          onChange={(v) => setTab(v)}
          items={[
            {
              value: "tokens",
              label: "Skala Token",
              icon: <Layers size={14} className="shrink-0" />,
            },
            {
              value: "variations",
              label: "Variations",
              icon: <Type size={14} className="shrink-0" />,
            },
          ]}
        />
      </div>

      {tab === "tokens" && (
        <div style={{ marginTop: "20px" }}>
          <div style={{ maxWidth: "500px" }}>
            <label
              style={{
                fontSize: "13px",
                fontWeight: 600,
                color: "#6b7280",
                display: "block",
                marginBottom: "6px",
              }}
            >
              Ketik Teks Pratinjau Langsung:
            </label>
            <input
              type="text"
              value={previewText}
              onChange={(e) => setPreviewText(e.target.value)}
              style={{
                width: "100%",
                padding: "8px 12px",
                borderRadius: "6px",
                border: "1px solid var(--ttdk-stroke-default, #e5e7eb)",
                fontSize: "14px",
                boxSizing: "border-box",
              }}
            />
          </div>

          <div style={{ marginTop: "16px", marginBottom: "8px" }}>
            <Tabs
              size="sm"
              variant="pills"
              value={category}
              onChange={(v) => setCategory(v)}
              items={[
                { value: "all", label: "Semua Kategori" },
                { value: "display", label: "Display" },
                { value: "title", label: "Title" },
                { value: "paragraph", label: "Paragraph" },
              ]}
            />
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "32px",
              marginTop: "20px",
            }}
          >
            {filtered.map((group) => (
              <div key={group.id} className="ttdk-card" style={{ padding: "24px" }}>
                <h3
                  style={{
                    fontSize: "18px",
                    fontWeight: 700,
                    margin: "0 0 6px 0",
                    color: "var(--ttdk-content-heading, #111827)",
                  }}
                >
                  {group.title}
                </h3>
                <p
                  style={{
                    fontSize: "13px",
                    color: "var(--ttdk-content-body, #6b7280)",
                    margin: "0 0 24px 0",
                  }}
                >
                  {group.description}
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                  {group.items.map((item) => (
                    <div
                      key={item.cssToken}
                      onClick={() => copyToken(item.cssToken)}
                      style={{
                        padding: "16px",
                        borderRadius: "8px",
                        border: "1px solid var(--ttdk-stroke-default, #e5e7eb)",
                        cursor: "pointer",
                        transition: "border-color 0.15s ease",
                      }}
                      title="Klik untuk menyalin token CSS"
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          marginBottom: "8px",
                        }}
                      >
                        <span
                          style={{
                            fontSize: "12px",
                            fontWeight: 700,
                            color: "var(--ttdk-surface-action, #14a39d)",
                          }}
                        >
                          {item.name} • {item.size}px ({item.weightLabel})
                        </span>
                        <span
                          style={{
                            fontSize: "11px",
                            fontFamily: "monospace",
                            color: "#6b7280",
                          }}
                        >
                          {item.cssToken}
                        </span>
                      </div>
                      <div
                        style={{
                          fontFamily: "'Manrope', sans-serif",
                          fontSize: `${item.size}px`,
                          fontWeight: item.weight,
                          lineHeight: item.lineHeight,
                          color: "var(--ttdk-content-heading, #111827)",
                          wordBreak: "break-word",
                        }}
                      >
                        {previewText}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "variations" && (
        <div style={{ marginTop: "24px" }}>
          <TextVariationsGrid />
        </div>
      )}
    </div>
  );
}

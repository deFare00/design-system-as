"use client";

import React, { useState } from "react";
import Card from "@ttdk-design-system/library-react/web/card";
import Badge from "@ttdk-design-system/library-react/web/badge";
import Button from "@ttdk-design-system/library-react/web/button";
import "@ttdk-design-system/library-react/web/card/card.css";
import "@ttdk-design-system/library-react/web/badge/badge.css";
import "@ttdk-design-system/library-react/web/button/button.css";
import { ComponentDocPage } from "@/components/docs/ComponentDocPage";
import { CodeSnippet } from "@/components/docs/CodeSnippet";

const CODE_VARIANTS = `// 1. Seluruh Ragam Varian Visual (5 Varian)
import React from "react";
import Card from "@ttdk-design-system/library-react/web/card";

export default function VariantsDemo() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
      <Card variant="bordered" title="Variant: Bordered" subtitle="Garis tepi rapi minimalis">
        <p style={{ margin: 0, fontSize: "13px", color: "var(--ttdk-text-secondary, #64748b)" }}>
          Standar utama untuk form rekam medis, kartu registrasi faskes, dan data terstruktur.
        </p>
      </Card>
      <Card title="Default (Standar)" subtitle="Border halus & latar kartu netral">
        <p style={{ margin: 0, fontSize: "13px", color: "var(--ttdk-text-secondary, #64748b)" }}>
          Pilihan serbaguna untuk panel kerja dan widget dasbor analitik SatuSehat.
        </p>
      </Card>
      <Card variant="elevated" title="Variant: Elevated" subtitle="Bayangan elevasi berlapis">
        <p style={{ margin: 0, fontSize: "13px", color: "var(--ttdk-text-secondary, #64748b)" }}>
          Memberikan kedalaman visual fokus untuk kartu metrik penting atau elemen interaktif.
        </p>
      </Card>
      <Card variant="flat" title="Variant: Flat" subtitle="Latar netral tanpa bayangan">
        <p style={{ margin: 0, fontSize: "13px", color: "var(--ttdk-text-secondary, #64748b)" }}>
          Cocok untuk kartu sekunder di dalam kontainer yang sudah memiliki bingkai border.
        </p>
      </Card>
      <Card variant="ghost" title="Variant: Ghost" subtitle="Transparan tanpa batas tepi">
        <p style={{ margin: 0, fontSize: "13px", color: "var(--ttdk-text-secondary, #64748b)" }}>
          Menghadirkan keterbacaan murni untuk daftar kronologis atau riwayat tindakan medis.
        </p>
      </Card>
    </div>
  );
}`;

const CODE_NEWS = `// 2. Berita & Pengumuman Kesehatan SatuSehat (Cover Image Hero)
import React from "react";
import Card from "@ttdk-design-system/library-react/web/card";
import Badge from "@ttdk-design-system/library-react/web/badge";
import Button from "@ttdk-design-system/library-react/web/button";

export default function HealthcareNewsCard() {
  return (
    <Card
      variant="elevated"
      rounded="lg"
      hoverable={true}
      cover="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=80"
      title="Perluasan Skrining Kesehatan Jiwa Nasional 2026"
      subtitle="Kementerian Kesehatan RI • 18 September 2026"
      extra={<Badge variant="primary" size="sm">Siaran Pers</Badge>}
      footer={
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
          <span style={{ fontSize: "12px", color: "var(--ttdk-text-secondary, #64748b)" }}>Waktu baca: 4 menit</span>
          <Button variant="primary" size="sm">Baca Selengkapnya</Button>
        </div>
      }
    >
      <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.6, color: "var(--ttdk-text-secondary, #4b5563)" }}>
        Kemenkes memperluas cakupan deteksi dini kesehatan mental di seluruh Puskesmas tanah air melalui integrasi kuesioner instrumen SRQ-20 pada platform SatuSehat Mobile.
      </p>
    </Card>
  );
}`;

const CODE_METRICS = `// 3. Grid Metrik Kapasitas Faskes & Antrean Poli (Preset cardWidth: 1-3)
import React from "react";
import Card from "@ttdk-design-system/library-react/web/card";
import Badge from "@ttdk-design-system/library-react/web/badge";

export default function FacilityMetricsGrid() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
      <Card
        cardWidth="1-3"
        variant="bordered"
        hoverable={true}
        title="Kamar Rawat Inap"
        subtitle="RSUP Dr. Cipto Mangunkusumo"
        extra={<Badge variant="success" size="sm">Tersedia</Badge>}
      >
        <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--ttdk-text-primary, #0f172a)", margin: "8px 0" }}>
          42 <span style={{ fontSize: "13px", fontWeight: 400, color: "var(--ttdk-text-secondary, #64748b)" }}>/ 120 Bed Kosong</span>
        </div>
        <p style={{ margin: 0, fontSize: "12px", color: "var(--ttdk-text-secondary, #64748b)" }}>
          Kapasitas ICU: 4 bed tersisa • Isolasi: 12 bed
        </p>
      </Card>

      <Card
        cardWidth="1-3"
        variant="bordered"
        hoverable={true}
        title="Antrean Poli Jantung"
        subtitle="Layanan Spesialis Hari Ini"
        extra={<Badge variant="warning" size="sm">Padat</Badge>}
      >
        <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--ttdk-text-primary, #0f172a)", margin: "8px 0" }}>
          A-084 <span style={{ fontSize: "13px", fontWeight: 400, color: "var(--ttdk-text-secondary, #64748b)" }}>Sedang Dipanggil</span>
        </div>
        <p style={{ margin: 0, fontSize: "12px", color: "var(--ttdk-text-secondary, #64748b)" }}>
          Sisa antrean tunggu: 18 pasien • Estimasi: ~25 menit
        </p>
      </Card>

      <Card
        cardWidth="1-3"
        variant="bordered"
        hoverable={true}
        title="Stok Darah PMI (Gol O+)"
        subtitle="Unit Transfusi Darah Pusat"
        extra={<Badge variant="info" size="sm">Stabil</Badge>}
      >
        <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--ttdk-text-primary, #0f172a)", margin: "8px 0" }}>
          186 <span style={{ fontSize: "13px", fontWeight: 400, color: "var(--ttdk-text-secondary, #64748b)" }}>Kantong Darah</span>
        </div>
        <p style={{ margin: 0, fontSize: "12px", color: "var(--ttdk-text-secondary, #64748b)" }}>
          Ambang batas aman faskes: &gt; 150 kantong
        </p>
      </Card>
    </div>
  );
}`;

const CODE_LOADING = `// 4. Status Skeleton Loading Shimmer (loading=true)
import React, { useState } from "react";
import Card from "@ttdk-design-system/library-react/web/card";
import Button from "@ttdk-design-system/library-react/web/button";

export default function LoadingStateDemo() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div>
      <div style={{ marginBottom: "16px" }}>
        <Button onClick={() => setIsLoading(!isLoading)} size="sm" variant="primary" appearance="outline">
          {isLoading ? "Ubah ke Selesai Dimuat" : "Ubah ke Shimmer Loading"}
        </Button>
      </div>
      <Card
        loading={isLoading}
        variant="bordered"
        rounded="md"
        title="Hasil Laboratorium Patologi Klinik"
        subtitle="Nomor Sampel: LAB-9921-X • Waktu: 08:30 WIB"
        headerBorder={true}
        footerBorder={true}
        footer={
          <div style={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center" }}>
            <span style={{ fontSize: "12px", color: "var(--ttdk-text-secondary, #64748b)" }}>Dokter: dr. Haryono, Sp.PK</span>
            <Button variant="primary" size="sm">Cetak PDF</Button>
          </div>
        }
      >
        <div style={{ fontSize: "14px", lineHeight: 1.6 }}>
          <p style={{ margin: "0 0 6px 0", color: "var(--ttdk-text-primary, #0f172a)" }}>
            Kadar Kolesterol Total: <strong>178 mg/dL</strong> (Batas Aman &lt; 200 mg/dL)
          </p>
          <p style={{ margin: 0, color: "var(--ttdk-text-secondary, #64748b)" }}>
            Seluruh parameter hematologi dan fungsi ginjal dalam batas fisiologis normal.
          </p>
        </div>
      </Card>
    </div>
  );
}`;

const API_IMPORT = `// Impor komponen dan stylesheet
import Card from "@ttdk-design-system/library-react/web/card";
import type { CardProps, CardUiProps } from "@ttdk-design-system/library-react/web/card";
import "@ttdk-design-system/library-react/web/card/card.css";`;

const CARD_PROPS = [
  { name: "variant", type: "'default' | 'bordered' | 'elevated' | 'flat' | 'ghost'", def: "'default'", desc: "Gaya tampilan visual kartu. 'bordered' untuk bingkai solid, 'elevated' untuk bayangan lembut." },
  { name: "size", type: "'sm' | 'md' | 'lg'", def: "'md'", desc: "Kepadatan padding internal kartu (sm: 12px/16px, md: 20px/24px, lg: 28px/32px)." },
  { name: "cardWidth", type: "'auto' | 'full' | '1-1' | '1-2' | '1-3' | '1-4' | 'mobile'", def: "'auto'", desc: "Preset batas lebar kartu sesuai standar token layout TTDK (misal '1-3' = 360px, 'mobile' = 328px)." },
  { name: "rounded", type: "'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full'", def: "'md'", desc: "Radius kelengkungan sudut kartu." },
  { name: "hoverable", type: "boolean", def: "false", desc: "Menambahkan efek animasi elevasi bayangan, highlight border, dan kursor pointer saat hover." },
  { name: "clickable", type: "boolean", def: "false", desc: "Menjadikan kartu sebagai elemen interaktif dengan role='button', tabIndex=0, dan dukungan keyboard Enter/Space." },
  { name: "loading", type: "boolean", def: "false", desc: "Mengaktifkan placeholder shimmer skeleton teranimasi saat data sedang dimuat." },
  { name: "disabled", type: "boolean", def: "false", desc: "Menonaktifkan interaksi klik dan meredupkan opasitas kartu." },
  { name: "title", type: "string", def: "undefined", desc: "Judul utama kartu yang ditampilkan di area header." },
  { name: "subtitle", type: "string", def: "undefined", desc: "Teks subjudul pendukung di bawah judul utama." },
  { name: "extra", type: "ReactNode", def: "undefined", desc: "Slot elemen tambahan di sebelah kanan header (misal Badge atau IconButton)." },
  { name: "cover", type: "string", def: "undefined", desc: "URL gambar media hero cover kartu." },
  { name: "coverPosition", type: "'top' | 'bottom'", def: "'top'", desc: "Posisi peletakan media cover (di paling atas atau di bawah body)." },
  { name: "footer", type: "ReactNode", def: "undefined", desc: "Konten atau tombol aksi di area footer kartu." },
  { name: "headerBorder", type: "boolean", def: "false", desc: "Menampilkan garis pembatas horizontal di bawah header kartu." },
  { name: "footerBorder", type: "boolean", def: "false", desc: "Menampilkan garis pembatas horizontal di atas footer kartu." },
  { name: "bodyBorder", type: "boolean", def: "false", desc: "Memberikan pembatas tepi tambahan khusus pada kontainer isi kartu." },
  { name: "children", type: "ReactNode", def: "undefined", desc: "Konten utama kartu atau komponen sub-bagian kartu." },
  { name: "className", type: "string", def: "undefined", desc: "Class CSS tambahan untuk penyesuaian gaya eksternal." },
  { name: "ui", type: "CardUiProps", def: "undefined", desc: "Sistem Universal UI untuk kustomisasi styling granular inline dan responsif." },
];

export default function CardDocPage() {
  const [isLoading, setIsLoading] = useState(true);

  const apiContent = (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <div className="ttdk-card">
        <div className="ttdk-card-head">
          <span className="ttdk-card-title">Instalasi &amp; Impor Modul</span>
        </div>
        <CodeSnippet code={API_IMPORT} />
      </div>
      <div className="ttdk-card">
        <div className="ttdk-card-head">
          <span className="ttdk-card-title">Daftar Properti API (Props Reference)</span>
        </div>
        <div className="ttdk-card-body" style={{ padding: 0, overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px", textAlign: "left" }}>
            <thead>
              <tr style={{ background: "var(--ttdk-surface-subtle, #f8fafc)", borderBottom: "1px solid var(--ttdk-stroke-default, #e2e8f0)" }}>
                <th style={{ padding: "12px 16px", fontWeight: 600 }}>Properti</th>
                <th style={{ padding: "12px 16px", fontWeight: 600 }}>Tipe Data</th>
                <th style={{ padding: "12px 16px", fontWeight: 600 }}>Default</th>
                <th style={{ padding: "12px 16px", fontWeight: 600 }}>Deskripsi</th>
              </tr>
            </thead>
            <tbody>
              {CARD_PROPS.map((p, idx) => (
                <tr key={p.name} style={{ borderBottom: idx < CARD_PROPS.length - 1 ? "1px solid var(--ttdk-stroke-default, #e2e8f0)" : undefined }}>
                  <td style={{ padding: "12px 16px", fontFamily: "monospace", color: "var(--ttdk-brand-600, #007788)", fontWeight: 600 }}>{p.name}</td>
                  <td style={{ padding: "12px 16px", fontFamily: "monospace", color: "#64748b" }}>{p.type}</td>
                  <td style={{ padding: "12px 16px", fontFamily: "monospace", color: "#94a3b8" }}>{p.def}</td>
                  <td style={{ padding: "12px 16px", color: "var(--ttdk-text-primary, #334155)", lineHeight: 1.5 }}>{p.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const guidelinesContent = (
    <div className="ttdk-card">
      <div className="ttdk-card-head">
        <span className="ttdk-card-title">Pedoman Desain Kartu (Design Guidelines)</span>
      </div>
      <div className="ttdk-card-body" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "20px" }}>
        <div>
          <h4 style={{ margin: "0 0 8px 0", color: "var(--ttdk-text-primary)" }}>Prinsip Penggunaan Kartu</h4>
          <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.6, color: "var(--ttdk-text-secondary)" }}>
            Card berfungsi sebagai kontainer pengelompokan informasi terkait yang mandiri (self-contained). Gunakan varian <code>bordered</code> sebagai standar utama antarmuka formulir rekam medis dan tabel, varian <code>elevated</code> untuk metrik/widget krusial yang memerlukan fokus hierarki visual, serta varian <code>flat</code> untuk sub-kartu di dalam kontainer berbingkai.
          </p>
        </div>
        <div>
          <h4 style={{ margin: "0 0 8px 0", color: "var(--ttdk-text-primary)" }}>Aksesibilitas &amp; Interaktivitas (WCAG 2.1 AA)</h4>
          <ul style={{ margin: 0, paddingLeft: "20px", fontSize: "14px", lineHeight: 1.6, color: "var(--ttdk-text-secondary)" }}>
            <li>Ketika properti <code>clickable</code> atau <code>onClick</code> disematkan, Card secara otomatis memiliki <code>role=&quot;button&quot;</code> dan <code>tabIndex=&quot;0&quot;</code>.</li>
            <li>Pengguna keyboard dapat memicu aksi kartu menggunakan tombol <strong>Enter</strong> atau <strong>Spasi</strong>.</li>
            <li>Saat <code>loading=true</code>, status pembaca layar (screen reader) menjaga fokus pengguna dan mencegah aksi klik prematur.</li>
          </ul>
        </div>
      </div>
    </div>
  );

  const labCardProps = {
    variant: "bordered" as const,
    rounded: "md" as const,
    title: "Hasil Laboratorium Patologi Klinik",
    subtitle: "Nomor Sampel: LAB-9921-X • Waktu: 08:30 WIB",
    headerBorder: true,
    footerBorder: true,
    footer: (
      <div style={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center" }}>
        <span style={{ fontSize: "12px", color: "var(--ttdk-text-secondary, #64748b)" }}>
          Dokter: dr. Haryono, Sp.PK
        </span>
        <Button variant="primary" size="sm">Cetak PDF</Button>
      </div>
    ),
  };

  const labBody = (
    <div style={{ fontSize: "14px", lineHeight: 1.6 }}>
      <p style={{ margin: "0 0 6px 0", color: "var(--ttdk-text-primary, #0f172a)" }}>
        Kadar Kolesterol Total: <strong>178 mg/dL</strong> (Batas Aman &lt; 200 mg/dL)
      </p>
      <p style={{ margin: 0, color: "var(--ttdk-text-secondary, #64748b)" }}>
        Seluruh parameter hematologi dan fungsi ginjal dalam batas fisiologis normal.
      </p>
    </div>
  );

  return (
    <ComponentDocPage
      title="Card"
      desc="Wadah kontainer fleksibel untuk mengorganisasi informasi, data pasien, metrik fasilitas kesehatan, dan media secara terstruktur dan konsisten."
      pkg="@ttdk-design-system/library-react/web/card"
      apiContent={apiContent}
      guidelinesContent={guidelinesContent}
    >
      <div className="ttdk-showcase-section">
        <div className="ttdk-card" style={{ marginBottom: "28px" }}>
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">1. Seluruh Ragam Varian Visual (5 Varian)</span>
          </div>
          <div className="ttdk-card-body" style={{ padding: "24px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
              <Card variant="bordered" title="Variant: Bordered" subtitle="Garis tepi rapi minimalis">
                <p style={{ margin: 0, fontSize: "13px", color: "var(--ttdk-text-secondary, #64748b)" }}>
                  Standar utama untuk form rekam medis, kartu registrasi faskes, dan data terstruktur.
                </p>
              </Card>
              <Card title="Default (Standar)" subtitle="Border halus & latar kartu netral">
                <p style={{ margin: 0, fontSize: "13px", color: "var(--ttdk-text-secondary, #64748b)" }}>
                  Pilihan serbaguna untuk panel kerja dan widget dasbor analitik SatuSehat.
                </p>
              </Card>
              <Card variant="elevated" title="Variant: Elevated" subtitle="Bayangan elevasi berlapis">
                <p style={{ margin: 0, fontSize: "13px", color: "var(--ttdk-text-secondary, #64748b)" }}>
                  Memberikan kedalaman visual fokus untuk kartu metrik penting atau elemen interaktif.
                </p>
              </Card>
              <Card variant="flat" title="Variant: Flat" subtitle="Latar netral tanpa bayangan">
                <p style={{ margin: 0, fontSize: "13px", color: "var(--ttdk-text-secondary, #64748b)" }}>
                  Cocok untuk kartu sekunder di dalam kontainer yang sudah memiliki bingkai border.
                </p>
              </Card>
              <Card variant="ghost" title="Variant: Ghost" subtitle="Transparan tanpa batas tepi">
                <p style={{ margin: 0, fontSize: "13px", color: "var(--ttdk-text-secondary, #64748b)" }}>
                  Menghadirkan keterbacaan murni untuk daftar kronologis atau riwayat tindakan medis.
                </p>
              </Card>
            </div>
          </div>
          <CodeSnippet code={CODE_VARIANTS} />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "28px" }}>
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">2. Kartu Berita &amp; Edukasi Kesehatan dengan Media Cover</span>
          </div>
          <div className="ttdk-card-body" style={{ padding: "24px" }}>
            <div style={{ maxWidth: "480px", margin: "0 auto" }}>
              <Card
                variant="elevated"
                rounded="lg"
                hoverable={true}
                cover="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=80"
                title="Perluasan Skrining Kesehatan Jiwa Nasional 2026"
                subtitle="Kementerian Kesehatan RI • 18 September 2026"
                extra={<Badge variant="primary" size="sm">Siaran Pers</Badge>}
                footer={
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
                    <span style={{ fontSize: "12px", color: "var(--ttdk-text-secondary, #64748b)" }}>Waktu baca: 4 menit</span>
                    <Button variant="primary" size="sm">Baca Selengkapnya</Button>
                  </div>
                }
              >
                <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.6, color: "var(--ttdk-text-secondary, #4b5563)" }}>
                  Kemenkes memperluas cakupan deteksi dini kesehatan mental di seluruh Puskesmas tanah air melalui integrasi kuesioner instrumen SRQ-20 pada platform SatuSehat Mobile.
                </p>
              </Card>
            </div>
          </div>
          <CodeSnippet code={CODE_NEWS} />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "28px" }}>
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">3. Grid Metrik Kapasitas Faskes (Preset cardWidth: 1-3)</span>
          </div>
          <div className="ttdk-card-body" style={{ padding: "24px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "center" }}>
              <Card
                cardWidth="1-3"
                variant="bordered"
                hoverable={true}
                title="Kamar Rawat Inap"
                subtitle="RSUP Dr. Cipto Mangunkusumo"
                extra={<Badge variant="success" size="sm">Tersedia</Badge>}
              >
                <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--ttdk-text-primary, #0f172a)", margin: "8px 0" }}>
                  42 <span style={{ fontSize: "13px", fontWeight: 400, color: "var(--ttdk-text-secondary, #64748b)" }}>/ 120 Bed Kosong</span>
                </div>
                <p style={{ margin: 0, fontSize: "12px", color: "var(--ttdk-text-secondary, #64748b)" }}>
                  Kapasitas ICU: 4 bed tersisa • Isolasi: 12 bed
                </p>
              </Card>

              <Card
                cardWidth="1-3"
                variant="bordered"
                hoverable={true}
                title="Antrean Poli Jantung"
                subtitle="Layanan Spesialis Hari Ini"
                extra={<Badge variant="warning" size="sm">Padat</Badge>}
              >
                <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--ttdk-text-primary, #0f172a)", margin: "8px 0" }}>
                  A-084 <span style={{ fontSize: "13px", fontWeight: 400, color: "var(--ttdk-text-secondary, #64748b)" }}>Sedang Dipanggil</span>
                </div>
                <p style={{ margin: 0, fontSize: "12px", color: "var(--ttdk-text-secondary, #64748b)" }}>
                  Sisa antrean tunggu: 18 pasien • Estimasi: ~25 menit
                </p>
              </Card>

              <Card
                cardWidth="1-3"
                variant="bordered"
                hoverable={true}
                title="Stok Darah PMI (Gol O+)"
                subtitle="Unit Transfusi Darah Pusat"
                extra={<Badge variant="info" size="sm">Stabil</Badge>}
              >
                <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--ttdk-text-primary, #0f172a)", margin: "8px 0" }}>
                  186 <span style={{ fontSize: "13px", fontWeight: 400, color: "var(--ttdk-text-secondary, #64748b)" }}>Kantong Darah</span>
                </div>
                <p style={{ margin: 0, fontSize: "12px", color: "var(--ttdk-text-secondary, #64748b)" }}>
                  Ambang batas aman faskes: &gt; 150 kantong
                </p>
              </Card>
            </div>
          </div>
          <CodeSnippet code={CODE_METRICS} />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "28px" }}>
          <div className="ttdk-card-head" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span className="ttdk-card-title">4. Status Skeleton Loading Shimmer (loading=true)</span>
            <Button variant="primary" appearance="outline" size="sm" onClick={() => setIsLoading(!isLoading)}>
              {isLoading ? "Ubah ke Selesai Dimuat" : "Ubah ke Shimmer Loading"}
            </Button>
          </div>
          <div className="ttdk-card-body" style={{ padding: "24px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "20px", maxWidth: "800px", margin: "0 auto" }}>
              <div>
                <span style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "var(--ttdk-text-secondary, #64748b)", marginBottom: "8px" }}>
                  KARTU DALAM MODE SHIMMER SKELETON
                </span>
                <Card loading={isLoading} {...labCardProps}>
                  {labBody}
                </Card>
              </div>
              <div>
                <span style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "var(--ttdk-text-secondary, #64748b)", marginBottom: "8px" }}>
                  KARTU STATIS SEBAGAI PEMBANDING
                </span>
                <Card loading={false} {...labCardProps}>
                  {labBody}
                </Card>
              </div>
            </div>
          </div>
          <CodeSnippet code={CODE_LOADING} />
        </div>
      </div>
    </ComponentDocPage>
  );
}

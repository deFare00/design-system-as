"use client";

import React from "react";
import Banner from "@ttdk-design-system/library-react/web/banner";
import "@ttdk-design-system/library-react/web/banner/banner.css";
import { ComponentDocPage } from "@/components/docs/ComponentDocPage";
import { CodeSnippet } from "@/components/docs/CodeSnippet";

const CODE_VARIANTS = `import Banner from "@ttdk-design-system/library-react/web/banner";
import "@ttdk-design-system/library-react/web/banner/banner.css";

export default function VariantsDemo() {
  return (
    <div className="flex flex-col gap-3">
      <Banner
        variant="primary"
        title="Portal Integrasi Layanan TTDK"
        description="Akses API modul kesehatan DTO Kemenkes."
        icon
        closable
      />
      <Banner variant="info" title="Pembaruan Data Faskes" description="Sinkronisasi berkala data fasilitas kesehatan aktif." icon />
      <Banner variant="success" title="Indeks Kualitas Data 99.8%" description="Seluruh kepatuhan standar FHIR berhasil divalidasi." icon />
      <Banner variant="warning" title="Pemeliharaan Terjadwal" description="Layanan analitik mengalami pemeliharaan pukul 23:00 WIB." icon />
      <Banner variant="danger" title="Koneksi Terputus" description="Gagal menghubungkan ke database utama." icon />
    </div>
  );
}`;

const CODE_APPEARANCE = `import Banner from "@ttdk-design-system/library-react/web/banner";
import "@ttdk-design-system/library-react/web/banner/banner.css";

export default function AppearanceDemo() {
  return (
    <div className="flex flex-col gap-3">
      <Banner appearance="gradient" variant="info" title="Gaya Gradient (Default)" description="Latar belakang gradasi halus nan elegan." icon />
      <Banner appearance="subtle" variant="success" title="Gaya Subtle" description="Latar belakang warna lembut transparan." icon />
      <Banner appearance="solid" variant="primary" title="Gaya Solid" description="Warna penuh pekat untuk pengumuman prioritas tinggi." icon />
      <Banner appearance="outline" variant="warning" title="Gaya Outline" description="Garis tepi tegas dengan latar belakang transparan." icon />
    </div>
  );
}`;

export default function BannerDocPage() {
  return (
    <ComponentDocPage
      title="Banner"
      desc="Spanduk pengumuman skala penuh untuk pesan promosi atau pemberitahuan darurat di bagian atas tata letak halaman."
      pkg="@ttdk-design-system/library-react/web/banner"
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">1. Varian Warna Semantik</div>
          </div>
          <div className="ttdk-card-body">
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <Banner
                variant="primary"
                title="Portal Integrasi Layanan TTDK"
                description="Akses API modul kesehatan DTO Kemenkes."
                icon
                closable
              />
              <Banner
                variant="info"
                title="Pembaruan Data Faskes"
                description="Sinkronisasi berkala data fasilitas kesehatan aktif."
                icon
              />
              <Banner
                variant="success"
                title="Indeks Kualitas Data 99.8%"
                description="Seluruh kepatuhan standar FHIR berhasil divalidasi."
                icon
              />
              <Banner
                variant="warning"
                title="Pemeliharaan Terjadwal"
                description="Layanan analitik mengalami pemeliharaan pukul 23:00 WIB."
                icon
              />
              <Banner
                variant="danger"
                title="Koneksi Terputus"
                description="Gagal menghubungkan ke database utama."
                icon
              />
            </div>
          </div>
          <CodeSnippet code={CODE_VARIANTS} />
        </div>

        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">2. Gaya Tampilan Visual (Appearance)</div>
          </div>
          <div className="ttdk-card-body">
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <Banner
                appearance="gradient"
                variant="info"
                title="Gaya Gradient (Default)"
                description="Latar belakang gradasi halus nan elegan."
                icon
              />
              <Banner
                appearance="subtle"
                variant="success"
                title="Gaya Subtle"
                description="Latar belakang warna lembut transparan."
                icon
              />
              <Banner
                appearance="solid"
                variant="primary"
                title="Gaya Solid"
                description="Warna penuh pekat untuk pengumuman prioritas tinggi."
                icon
              />
              <Banner
                appearance="outline"
                variant="warning"
                title="Gaya Outline"
                description="Garis tepi tegas dengan latar belakang transparan."
                icon
              />
            </div>
          </div>
          <CodeSnippet code={CODE_APPEARANCE} />
        </div>
      </div>
    </ComponentDocPage>
  );
}

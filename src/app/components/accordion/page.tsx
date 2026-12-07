"use client";

import React, { useState } from "react";
import Accordion from "@ttdk-design-system/library-react/web/accordion";
import "@ttdk-design-system/library-react/web/accordion/accordion.css";
import { ComponentDocPage } from "@/components/docs/ComponentDocPage";
import { CodeSnippet } from "@/components/docs/CodeSnippet";

const CODE_FAQ = `// 1. Desain Standar FAQ (Default Underline Dividers)
import React, { useState } from "react";
import Accordion from "@ttdk-design-system/library-react/web/accordion";

const faqItems = [
  {
    value: "faq-1",
    title: "Bagaimana cara integrasi SatuSehat dengan TTDK?",
    subtitle: "Prasyarat API gateway dan otentikasi OAuth2",
    content: "Pastikan faskes telah memiliki kredensial Client ID dan Client Secret dari portal developer DTO Kemenkes sebelum memanggil endpoint fhir-bundle.",
  },
  {
    value: "faq-2",
    title: "Format data apa yang didukung dalam transmisi rekaman medis?",
    subtitle: "Standar protokol interoperabilitas",
    content: "Seluruh pertukaran data medis wajib mematuhi standar FHIR R4 (Fast Healthcare Interoperability Resources) berbasis JSON payload.",
    badge: "Wajib",
  },
  {
    value: "faq-3",
    title: "Berapa lama batas waktu SLA verifikasi akun faskes baru?",
    subtitle: "Jadwal verifikasi administratif dinas kesehatan",
    content: "Proses verifikasi dokumen administrasi membutuhkan waktu 2-3 hari kerja sejak pengunggahan berkas pakta integritas dan SK operasional faskes.",
  },
];

export default function FaqExample() {
  const [active, setActive] = useState("faq-1");

  return (
    <Accordion
      items={faqItems}
      value={active}
      onChange={setActive}
      variant="default"
      size="md"
    />
  );
}`;

const CODE_SEPARATED = `// 2. Varian Kartu Mandiri Berjarak (Separated Card Style)
import React, { useState } from "react";
import Accordion from "@ttdk-design-system/library-react/web/accordion";

const settingCards = [
  {
    value: "card-1",
    title: "Notifikasi Kritis & Peringatan Dini",
    subtitle: "Konfigurasi kanal SMS gateway dan WhatsApp faskes",
    content: "Peringatan darurat akan diteruskan ke nomor penanggung jawab medis dalam waktu maksimal 15 detik setelah deteksi anomali klinis.",
    badge: "Aktif",
  },
  {
    value: "card-2",
    title: "Sinkronisasi Otomatis Antrean Poli",
    subtitle: "Interval sync bridge SIMRS dan Mobile JKN",
    content: "Data kuota antrean poli dan jadwal dokter spesialis disinkronkan secara real-time setiap 30 detik melalui webhook REST API.",
    badge: "Real-time",
  },
  {
    value: "card-3",
    title: "Audit Log & Keamanan Akses Rekam Medis",
    subtitle: "Penyimpanan jejak digital kepatuhan UU PDP",
    content: "Setiap aktivitas pembacaan dan pengunduhan riwayat rekam medis dienkripsi menggunakan standar AES-256 dan disimpan selama 25 tahun.",
  },
];

export default function SeparatedExample() {
  return (
    <Accordion
      items={settingCards}
      defaultValue="card-1"
      variant="separated"
      rounded="md"
      size="md"
    />
  );
}`;

const CODE_BORDERED = `// 3. Varian Bordered dengan Multiple Expand (Buka Bersamaan)
import React, { useState } from "react";
import Accordion from "@ttdk-design-system/library-react/web/accordion";

const docSections = [
  {
    value: "sec-1",
    title: "1. Dokumen Legalitas Fasilitas Pelayanan Kesehatan",
    content: "Unggah SIP dokter penanggung jawab, izin operasional klinik/RS tipe terkait, dan sertifikat akreditasi KARS aktif dalam format PDF maks. 5MB.",
  },
  {
    value: "sec-2",
    title: "2. Sertifikat Kepatuhan Standar Interoperabilitas FHIR",
    content: "Lampirkan bukti kelulusan uji conformance test Sandbox SatuSehat untuk modul Encounter, Condition, dan Medication.",
  },
  {
    value: "sec-3",
    title: "3. Surat Pernyataan Pakta Integritas Perlindungan Data",
    content: "Surat resmi bermaterai 10.000 yang ditandatangani oleh Direktur Utama atau pimpinan faskes berwenang.",
  },
];

export default function MultiBorderedExample() {
  const [openItems, setOpenItems] = useState(["sec-1", "sec-2"]);

  return (
    <Accordion
      items={docSections}
      value={openItems}
      onChange={setOpenItems}
      multiple={true}
      variant="bordered"
      rounded="lg"
      size="md"
    />
  );
}`;

const CODE_SIZE = `// 4. Skala Ukuran (sm, md, lg) & Posisi Ikon Kiri (Left Icon)
import React from "react";
import Accordion from "@ttdk-design-system/library-react/web/accordion";

const sizeItems = [
  {
    value: "sz-1",
    title: "Kategori Layanan Primer (Puskesmas / Klinik Pratama)",
    content: "Pemeriksaan umum, imunisasi balita, penanganan gawat darurat dasar, dan kefarmasian dasar.",
  },
  {
    value: "sz-2",
    title: "Kategori Layanan Rujukan (Rumah Sakit Umum / Khusus)",
    content: "Pelayanan spesialis dan subspesialis, rawat inap intensif (ICU/NICU), dan tindakan bedah terencana.",
  },
];

export default function SizeAndPositionExample() {
  return (
    <Accordion
      items={sizeItems}
      iconPosition="left"
      size="sm"
      variant="separated"
      rounded="sm"
    />
  );
}`;

const faqItems = [
  {
    value: "faq-1",
    title: "Bagaimana cara integrasi SatuSehat dengan TTDK?",
    subtitle: "Prasyarat API gateway dan otentikasi OAuth2",
    content:
      "Pastikan faskes telah memiliki kredensial Client ID dan Client Secret dari portal developer DTO Kemenkes sebelum memanggil endpoint fhir-bundle.",
  },
  {
    value: "faq-2",
    title: "Format data apa yang didukung dalam transmisi rekaman medis?",
    subtitle: "Standar protokol interoperabilitas",
    content:
      "Seluruh pertukaran data medis wajib mematuhi standar FHIR R4 (Fast Healthcare Interoperability Resources) berbasis JSON payload.",
    badge: "Wajib",
  },
  {
    value: "faq-3",
    title: "Berapa lama batas waktu SLA verifikasi akun faskes baru?",
    subtitle: "Jadwal verifikasi administratif dinas kesehatan",
    content:
      "Proses verifikasi dokumen administrasi membutuhkan waktu 2-3 hari kerja sejak pengunggahan berkas pakta integritas dan SK operasional faskes.",
  },
];

const cardItems = [
  {
    value: "card-1",
    title: "Notifikasi Kritis & Peringatan Dini",
    subtitle: "Konfigurasi kanal SMS gateway dan WhatsApp faskes",
    content:
      "Peringatan darurat akan diteruskan ke nomor penanggung jawab medis dalam waktu maksimal 15 detik setelah deteksi anomali klinis.",
    badge: "Aktif",
  },
  {
    value: "card-2",
    title: "Sinkronisasi Otomatis Antrean Poli",
    subtitle: "Interval sync bridge SIMRS dan Mobile JKN",
    content:
      "Data kuota antrean poli dan jadwal dokter spesialis disinkronkan secara real-time setiap 30 detik melalui webhook REST API.",
    badge: "Real-time",
  },
  {
    value: "card-3",
    title: "Audit Log & Keamanan Akses Rekam Medis",
    subtitle: "Penyimpanan jejak digital kepatuhan UU PDP",
    content:
      "Setiap aktivitas pembacaan dan pengunduhan riwayat rekam medis dienkripsi menggunakan standar AES-256 dan disimpan aman selama minimal 25 tahun.",
  },
];

const docItems = [
  {
    value: "sec-1",
    title: "1. Dokumen Legalitas Fasilitas Pelayanan Kesehatan",
    content:
      "Unggah SIP dokter penanggung jawab, izin operasional klinik/RS tipe terkait, dan sertifikat akreditasi KARS aktif dalam format PDF maks. 5MB.",
  },
  {
    value: "sec-2",
    title: "2. Sertifikat Kepatuhan Standar Interoperabilitas FHIR",
    content:
      "Lampirkan bukti kelulusan uji conformance test Sandbox SatuSehat untuk modul Encounter, Condition, dan Medication.",
  },
  {
    value: "sec-3",
    title: "3. Surat Pernyataan Pakta Integritas Perlindungan Data",
    content:
      "Surat resmi bermaterai 10.000 yang ditandatangani oleh Direktur Utama atau pimpinan faskes berwenang.",
  },
];

export default function AccordionDocPage() {
  const [faqActive, setFaqActive] = useState<string | string[]>("faq-1");
  const [multiActive, setMultiActive] = useState<string | string[]>([
    "sec-1",
    "sec-2",
  ]);

  return (
    <ComponentDocPage
      title="Accordion"
      desc="Komponen buka-tutup konten (collapse/expand) interaktif untuk mengorganisasi informasi bertingkat, FAQ, dan formulir bertahap secara terstruktur dan hemat ruang."
      pkg="@ttdk-design-system/library-react/web/accordion"
    >
      <div className="ttdk-showcase-section">
        <div className="ttdk-card" style={{ marginBottom: "28px" }}>
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">
              1. FAQ Minimalis Elegan (Variant: default)
            </span>
          </div>
          <div className="ttdk-card-body" style={{ padding: "24px" }}>
            <div style={{ maxWidth: "680px", margin: "0 auto" }}>
              <Accordion
                items={faqItems}
                value={faqActive}
                onChange={setFaqActive}
                variant="default"
                size="md"
              />
            </div>
          </div>
          <CodeSnippet code={CODE_FAQ} />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "28px" }}>
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">
              2. Kartu Mandiri Berjarak (Variant: separated)
            </span>
          </div>
          <div className="ttdk-card-body" style={{ padding: "24px" }}>
            <div style={{ maxWidth: "680px", margin: "0 auto" }}>
              <Accordion
                items={cardItems}
                defaultValue="card-1"
                variant="separated"
                rounded="md"
                size="md"
              />
            </div>
          </div>
          <CodeSnippet code={CODE_SEPARATED} />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "28px" }}>
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">
              3. Kotak Berbingkai Multi-Buka (Variant: bordered + multiple)
            </span>
          </div>
          <div className="ttdk-card-body" style={{ padding: "24px" }}>
            <div style={{ maxWidth: "680px", margin: "0 auto" }}>
              <Accordion
                items={docItems}
                value={multiActive}
                onChange={setMultiActive}
                multiple={true}
                variant="bordered"
                rounded="lg"
                size="md"
              />
            </div>
          </div>
          <CodeSnippet code={CODE_BORDERED} />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "28px" }}>
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">
              4. Accordion (variant: ghost)
            </span>
          </div>
          <div className="ttdk-card-body" style={{ padding: "24px" }}>
            <div style={{ maxWidth: "680px", margin: "0 auto" }}>
              <Accordion
                items={cardItems}
                value={multiActive}
                onChange={setMultiActive}
                multiple={true}
                variant="ghost"
                rounded="lg"
                size="md"
              />
            </div>
          </div>
          <CodeSnippet code={CODE_BORDERED} />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "28px" }}>
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">
              {'4. Indikator Chevron Kiri (iconPosition="left") & Skala Kompak (size="sm")'}
            </span>
          </div>
          <div className="ttdk-card-body" style={{ padding: "24px" }}>
            <div style={{ maxWidth: "680px", margin: "0 auto" }}>
              <Accordion
                items={[
                  {
                    value: "sz-1",
                    title: "Kategori Layanan Primer (Puskesmas / Klinik Pratama)",
                    subtitle:
                      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.",
                    content:
                      "Pemeriksaan umum, imunisasi balita, penanganan gawat darurat dasar, dan kefarmasian dasar.",
                  },
                  {
                    value: "sz-2",
                    title: "Kategori Layanan Rujukan (Rumah Sakit Umum / Khusus)",
                    content:
                      "Pelayanan spesialis dan subspesialis, rawat inap intensif (ICU/NICU), dan tindakan bedah terencana.",
                  },
                ]}
                iconPosition="left"
                size="sm"
                variant="separated"
                rounded="sm"
              />
            </div>
          </div>
          <CodeSnippet code={CODE_SIZE} />
        </div>
      </div>
    </ComponentDocPage>
  );
}

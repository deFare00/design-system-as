"use client";

import React from "react";
import dynamic from "next/dynamic";
import { CodeSnippet } from "@/components/docs/CodeSnippet";
import { SkdrChoroplethCompactCard } from "@/components/dashboard/SkdrChoroplethCompactCard";

const SkdrSpatialMapDemo = dynamic(
  () => import("@/components/dashboard/SkdrSpatialMapDemo").then((m) => m.SkdrSpatialMapDemo),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[640px] items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-400">
        Memuat peta klaster spasial OpenLayers (SKDR)...
      </div>
    ),
  }
);
import {
  DashboardDocLayout,
  DoDontSection,
  SpecRuleGrid,
  TokenUsageTable,
  type DashboardRuleCard,
  type DashboardTokenRow,
  type DoDontItem,
} from "@/components/dashboard/DashboardDocLayout";

const CODE_SKDR_2DOCK_OL = `// Arsitektur SKDR Spasial 2-Dock Auto-Layout (PR 044 & PR 071)
import OlMap from "ol/Map";
import View from "ol/View";
import VectorLayer from "ol/layer/Vector";
import HeatmapLayer from "ol/layer/Heatmap";
import Cluster from "ol/source/Cluster";
import { fromLonLat } from "ol/proj";

// Urutan zIndex resmi OpenLayers di SKDR SpasialMap:
// zIndex 0: Basemap TileLayer (Terang SATUSEHAT / OSM / Satelit / Polos)
// zIndex 1: Choropleth Poligon 38 Provinsi & 514 Kab/Kota (5-Kelas Kuantil PR 018)
// zIndex 2: HeatmapLayer Kepadatan (radius 14, blur 24, bobot log(kasus))
// zIndex 3: Titik Unit Pelapor (Clustered / Titik Presisi 'u' vs Pusat Kab/Kota 'c')

const map = new OlMap({
  target: containerRef.current,
  layers: [baseTileLayer, choroVectorLayer, heatLayer, clusterVectorLayer, pointVectorLayer],
  view: new View({ center: fromLonLat([118, -2.5]), zoom: 4.6, minZoom: 3.5, maxZoom: 17 }),
});

// Encoding Penanda Unit Pelapor SKDR:
// - Radius: 4 + sqrt(kasus / maxKasus) * 13
// - Fill warna status: KLB (#dc2626), Terverifikasi (#ea580c), Alert (#f59e0b), Rutin (#0f766e)
// - Cincin luar gelap (#111827): verifikasi > 24 jam (rn > r)
// - Garis putus [3, 2]: koordinat perkiraan pusat kab/kota (lokasi === 'c')`;

const CODE_SKDR_QUANTILE = `// Mesin Kuantil 5-Kelas SKDR (PR 018 - lib/choropleth-classes.ts)
export const SKDR_CHORO_PALETTE = {
  zeroColor: "#E3ECEA",
  colors: ["#B9DDD6", "#7CC4B8", "#3A9E90", "#0F6E64"],
  naColor: "#e5e7eb",
};

export function buildChoroClasses(values: (number | null)[]) {
  const valid = values.filter((v): v is number => v !== null && Number.isFinite(v));
  const pos = valid.filter((v) => v > 0).sort((a, b) => a - b);
  const q = (p: number) => pos[Math.min(pos.length - 1, Math.floor(p * (pos.length - 1)))];
  const cuts = Array.from(new Set([Math.round(q(0.25)), Math.round(q(0.5)), Math.round(q(0.75))])).filter((c) => c > 0);

  return [
    ...(valid.some((v) => v === 0) ? [{ label: "0", color: SKDR_CHORO_PALETTE.zeroColor, exact: 0 }] : []),
    ...buildIntervalBins(cuts, SKDR_CHORO_PALETTE.colors),
  ];
}`;

const TOKEN_ROWS: DashboardTokenRow[] = [
  {
    token: "#E3ECEA + #B9DDD6 → #0F6E64",
    role: "Ramp Choropleth Kuantil 5-Kelas (PR 018)",
    swatch: "#0F6E64",
    usage: "Kelas '0' terpisah (#E3ECEA) diikuti 4 kuartil positif (25/50/75%/atas) agar wilayah bernilai kecil tidak tenggelam.",
  },
  {
    token: "#e5e7eb (SKDR NA_COLOR)",
    role: "Wilayah tanpa data / tidak melapor",
    swatch: "#e5e7eb",
    usage: "Wajib membedakan wilayah tanpa laporan (abu-abu netral #e5e7eb) dari wilayah bernilai nol murni (#E3ECEA).",
  },
  {
    token: "#dc2626 / #ea580c / #f59e0b / #2563eb / #0f766e",
    role: "Status Titik & Kluster Unit Pelapor (PR 044)",
    swatch: "#dc2626",
    usage: "KLB (#dc2626), Terverifikasi (#ea580c), Alert (#f59e0b), Rumor (#2563eb), Laporan Rutin (#0f766e).",
  },
  {
    token: "#fde68a → #7f1d1d & #1d4ed8 ↔ #dc2626",
    role: "Skala Tetap CFR (%) & Divergen Tren (%)",
    swatch: "#7f1d1d",
    usage: "CFR menggunakan ambang klinis tetap (0%, >0–1%, >1–5%, >5–10%, >10%); Perubahan Mingguan memakai palet divergen biru–merah.",
  },
  {
    token: "#111827 (Ring >24j) & Stroke Dash [3,2]",
    role: "Indikator SLA Verifikasi & Akurasi Lokasi",
    swatch: "#111827",
    usage: "Cincin gelap menandai keterlambatan >24 jam (rn > r); garis putus menandai perkiraan pusat kab/kota (lokasi:'c').",
  },
];

const SPEC_CARDS: DashboardRuleCard[] = [
  {
    title: "Standar 2-Dock Auto-Layout (PR 071)",
    badge: "Layout Wajib Peta",
    items: [
      "Left Dock 'Analisa Wilayah' (lebar ~300–340px, dapat dilipat menjadi rel vertikal 40px) memuat 3 tab: Hotspot Wilayah (peringkat + progress bar), Ringkasan KPI + Interpretasi Spasial, dan Daftar Titik faskes.",
      "Center Canvas mengisi sisa ruang (flex-1) dengan kontrol floating minimal: Breadcrumb 'Kembali ke Nasional', Zoom +/-, Crosshair Fit-All, serta Playback Bar 'Minggu Epid' di tepi bawah.",
      "Right Dock 'Pengaturan Lapisan' (~268–320px, dapat dilipat) menyatukan kontrol Choropleth, Titik (Kluster/Titik/Sembunyi), Heatmap, Peta Dasar (4 mode), dan ChoroLegend.",
    ],
  },
  {
    title: "Mesin Kuantil 1+4 & Skala Tetap (PR 018)",
    badge: "Klasifikasi Warna",
    items: [
      "Setiap perubahan metrik, filter, atau minggu epidemiologi wajib menghitung ulang batas kuartil (25/50/75%) khusus nilai >0, lalu memisahkan nilai 0 murni ke kelas pertama (#E3ECEA).",
      "Untuk metrik fatalitas (CFR %) jangan pernah memakai kuantil — gunakan kelas klinis tetap agar tingkat bahaya >5% atau >10% konsisten lintas waktu.",
    ],
  },
  {
    title: "Urutan Lapisan OpenLayers & Klustering",
    badge: "zIndex 0 → 4",
    items: [
      "Susun lapisan secara konsisten: zIndex 0 Tile Basemap (Terang SATUSEHAT desaturated / OSM / Satelit / Polos), zIndex 1 Choropleth Provinsi/Kabupaten, zIndex 2 Heatmap Kepadatan, zIndex 3 Cluster/Titik Unit.",
      "Pada zoom nasional (< 1.85x), kelompokkan titik unit pelapor menjadi lingkaran kluster yang diwarnai menurut status terburuk (KLB > Terverifikasi > Alert > Rutin); klik kluster langsung memperbesar ke area tersebut.",
    ],
  },
  {
    title: "Provenans Koordinat & Drill-Down Provinsi",
    badge: "Integritas Spasial",
    items: [
      "Pisahkan visual titik koordinat GPS unit (fill penuh + tepi solid) dari perkiraan titik tengah kab/kota (fill putih transparan 70% + garis tepi putus-putus) untuk mencegah kesalahan interpretasi kluster lokal.",
      "Saat pengguna memilih/menelusuri satu provinsi, redupkan provinsi sekitar (#cbd5e1) dan tampilkan tombol instan 'Kembali ke Nasional'.",
    ],
  },
];

const DO_DONT_ITEMS: DoDontItem[] = [
  {
    doText: "Gunakan palet kuantil 5 kelas (#E3ECEA + 4 tingkat hijau teal SATUSEHAT) dengan ChoroLegend diskret serta kelas abu-abu #e5e7eb untuk wilayah tanpa data.",
    dontText: "Menggunakan gradasi pelangi (rainbow) atau mewarnai wilayah tanpa laporan dengan putih/nol sehingga terlihat seolah aman bebas kasus.",
  },
  {
    doText: "Terapkan Kluster otomatis pada zoom nasional dan bedakan cincin >24 jam serta garis putus untuk koordinat pusat kab/kota (lokasi:'c').",
    dontText: "Menumpuk ratusan pin faskes mentah sekaligus pada tampilan seluruh Indonesia sehingga menutupi batas provinsi seperti DKI Jakarta dan Bali.",
  },
  {
    doText: "Gunakan Arsitektur 2-Dock yang dapat dilipat (collapse) sehingga panel Analisa Wilayah & Pengaturan Lapisan tidak menutupi pulau di layar tablet/desktop.",
    dontText: "Menumpuk banyak kartu filter di atas kanvas peta atau membiarkan sidebar mengunci lebar peta menjadi sempit.",
  },
  {
    doText: "Sertakan tab/daftar Hotspot berperingkat serta Tabel 38 Provinsi (WCAG fallback) untuk membandingkan DKI Jakarta, DIY, dan Bali secara akurat.",
    dontText: "Mengandalkan ukuran luas poligon Kalimantan/Papua saja untuk menilai tingkat kejadian penyakit.",
  },
];

const A11Y_NOTES = [
  "WCAG 1.4.1 (Penggunaan Warna): Legenda kuantil wajib disertai angka batas interval tabular-nums dan dapat dialihkan ke Tabel 38 Provinsi yang dapat diurutkan.",
  "Kontrol Dock & Playback: Tombol lipat panel kiri/kanan, switch lapisan (role='switch' aria-checked), dan pemutar Minggu Epid wajib mendukung fokus keyboard dan aria-label yang jelas.",
  "Pencegahan Scroll Hijack: Di dalam halaman dokumen atau dashboard panjang, navigasi zoom menggunakan tombol + / − serta drag pointer/klik kluster tanpa membajak scroll halaman.",
];

export default function DashboardSpasialPage() {
  return (
    <DashboardDocLayout
      title="Dashboard: Spasial / Peta (Standar SKDR)"
      desc="Pedoman resmi peta surveilans dan kewaspadaan dini mengacu pada arsitektur SKDR SATUSEHAT: 2-Dock Auto-Layout (PR 071), mesin klasifikasi kuantil 5-kelas (PR 018), serta standar lapisan choropleth, heatmap, dan kluster unit pelapor (PR 044)."
      patternTag="SKDR PR 018 · PR 044 · PR 071 · 38 Provinsi GeoJSON · OpenLayers"
      recommendedLib="OpenLayers (ol) / SVG GeoJSON + TTDK Semantic Tokens"
      rulesContent={
        <>
          <TokenUsageTable rows={TOKEN_ROWS} />
          <SpecRuleGrid cards={SPEC_CARDS} />
        </>
      }
      doDontContent={<DoDontSection items={DO_DONT_ITEMS} accessibilityNotes={A11Y_NOTES} />}
    >
      <div className="ttdk-card">
        <div className="ttdk-card-head flex-wrap">
          <span className="ttdk-card-title">
            1. Peta Spasial 2-Dock Auto-Layout (SKDR PR 044 &amp; PR 071 · 38 Provinsi Indonesia)
          </span>
        </div>
        <div className="ttdk-card-body">
          <SkdrSpatialMapDemo />
        </div>
        <CodeSnippet code={CODE_SKDR_2DOCK_OL} lang="tsx" />
      </div>

      <div className="ttdk-card">
        <div className="ttdk-card-head flex-wrap">
          <span className="ttdk-card-title">
            2. ChoroplethMap Ringkas, Mesin Kuantil (PR 018) &amp; Tabel Aksesibel 38 Provinsi
          </span>
        </div>
        <div className="ttdk-card-body">
          <SkdrChoroplethCompactCard />
        </div>
        <CodeSnippet code={CODE_SKDR_QUANTILE} lang="ts" />
      </div>
    </DashboardDocLayout>
  );
}

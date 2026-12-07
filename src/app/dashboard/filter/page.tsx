"use client";

import React, { useMemo, useState } from "react";
import Button from "@ttdk-design-system/library-react/web/button";
import "@ttdk-design-system/library-react/web/button/button.css";
import Calendar, { type DateRange } from "@ttdk-design-system/library-react/web/calendar";
import "@ttdk-design-system/library-react/web/calendar/calendar.css";
import Chip from "@ttdk-design-system/library-react/web/chip";
import "@ttdk-design-system/library-react/web/chip/chip.css";
import Dropdown from "@ttdk-design-system/library-react/web/dropdown";
import "@ttdk-design-system/library-react/web/dropdown/dropdown.css";
import Input from "@ttdk-design-system/library-react/web/input";
import "@ttdk-design-system/library-react/web/input/input.css";
import Selectbox from "@ttdk-design-system/library-react/web/selectbox";
import "@ttdk-design-system/library-react/web/selectbox/selectbox.css";
import Badge from "@ttdk-design-system/library-react/web/badge";
import "@ttdk-design-system/library-react/web/badge/badge.css";
import Tabs from "@ttdk-design-system/library-react/web/tabs";
import "@ttdk-design-system/library-react/web/tabs/tabs.css";
import { SlidersHorizontal } from "lucide-react";
import { CodeSnippet } from "@/components/docs/CodeSnippet";
import {
  DashboardDocLayout,
  DoDontSection,
  SpecRuleGrid,
  TokenUsageTable,
  type DashboardRuleCard,
  type DashboardTokenRow,
  type DoDontItem,
} from "@/components/dashboard/DashboardDocLayout";

const PROVINCE_OPTIONS = [
  { label: "Semua Provinsi", value: "all" },
  { label: "DKI Jakarta", value: "dki" },
  { label: "Jawa Barat", value: "jabar" },
  { label: "Jawa Tengah", value: "jateng" },
  { label: "Jawa Timur", value: "jatim" },
  { label: "Sulawesi Selatan", value: "sulsel" },
];

const SERVICE_OPTIONS = [
  { label: "Rawat Jalan (RJTP)", value: "rjtp" },
  { label: "Instalasi Gawat Darurat (IGD)", value: "igd" },
  { label: "Rawat Inap (RITL)", value: "ritl" },
  { label: "Telemedisin", value: "telemed" },
];

const FACILITY_DATA = [
  { id: "RS-001", name: "RSUPN Dr. Cipto Mangunkusumo", province: "dki", services: ["rjtp", "igd", "ritl"], visits: 4280 },
  { id: "RS-002", name: "RSUP Dr. Hasan Sadikin", province: "jabar", services: ["rjtp", "igd", "ritl", "telemed"], visits: 3540 },
  { id: "PK-003", name: "Puskesmas Kebayoran Baru", province: "dki", services: ["rjtp", "telemed"], visits: 1120 },
  { id: "RS-004", name: "RSUD Dr. Soetomo", province: "jatim", services: ["rjtp", "igd", "ritl"], visits: 3910 },
  { id: "RS-005", name: "RSUP Dr. Kariadi", province: "jateng", services: ["rjtp", "igd"], visits: 2890 },
  { id: "RS-006", name: "RSUP Dr. Wahidin Sudirohusodo", province: "sulsel", services: ["rjtp", "igd", "telemed"], visits: 2450 },
];

const CODE_FILTER_BAR = `// Pedoman 1: Global Sticky Filter Bar dengan Komponen TTDK
import { useState } from "react";
import Button from "@ttdk-design-system/library-react/web/button";
import Calendar, { type DateRange } from "@ttdk-design-system/library-react/web/calendar";
import Chip from "@ttdk-design-system/library-react/web/chip";
import Dropdown from "@ttdk-design-system/library-react/web/dropdown";
import Input from "@ttdk-design-system/library-react/web/input";
import Selectbox from "@ttdk-design-system/library-react/web/selectbox";

export function DashboardFilterBar() {
  const [range, setRange] = useState<DateRange>({ start: "2026-11-01", end: "2026-11-30" });
  const [province, setProvince] = useState("all");
  const [services, setServices] = useState<string[]>(["rjtp", "igd"]);
  const [keyword, setKeyword] = useState("");

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
        <Dropdown
          size="sm"
          label="Rentang Tanggal"
          value={range.start}
          displayValue={\`\${range.start} s/d \${range.end}\`}
          panelContent={({ close }: { close?: () => void }) => (
            <Calendar
              range
              numberOfMonths={2}
              value={range}
              onValueChange={(next: DateRange) => {
                setRange(next);
                if (next.start && next.end) close?.();
              }}
            />
          )}
        />
        <Selectbox label="Provinsi" size="sm" searchable value={province} onChange={setProvince} options={PROVINCE_OPTIONS} block />
        <Selectbox label="Jenis Layanan" size="sm" multiple value={services} onChange={setServices} options={SERVICE_OPTIONS} block />
        <Input label="Cari Faskes" size="sm" value={keyword} onChange={(e: any) => setKeyword(e?.target?.value ?? "")} placeholder="Nama atau kode RS..." block />
      </div>
      {/* Selalu tampilkan chip filter aktif + tombol Reset Filter */}
    </div>
  );
}`;

const CODE_LOCAL_VS_GLOBAL = `// Pedoman 2: Pemisahan Scope Filter Global vs Lokal Panel
// - Filter Global berada di atas halaman dan memengaruhi seluruh KPI & grafik.
// - Filter Lokal ditempatkan di kanan header .ttdk-card-head dengan ukuran size="sm" agar tidak bersaing secara hierarki.
<div className="ttdk-card">
  <div className="ttdk-card-head">
    <span className="ttdk-card-title">Tren Kunjungan Panel Lokal</span>
    <Tabs
      variant="pills"
      size="sm"
      value={localMetric}
      onChange={setLocalMetric}
      items={[
        { label: "Volume", value: "volume" },
        { label: "Pertumbuhan %", value: "growth" },
      ]}
    />
  </div>
</div>`;

const TOKEN_ROWS: DashboardTokenRow[] = [
  {
    token: "--ttdk-bg-card",
    role: "Latar toolbar filter lengket (sticky bar)",
    swatch: "var(--ttdk-bg-card, #ffffff)",
    usage: "Berikan latar solid card agar konten dashboard di bawahnya tidak bertabrakan saat filter toolbar di-scroll.",
  },
  {
    token: "--ttdk-stroke-subtle",
    role: "Pembatas kontainer filter & kartu",
    swatch: "var(--ttdk-stroke-subtle, #e4e5e7)",
    usage: "Border 1px membingkai area filter bar sehingga terpisah jelas dari area KPI & grafik.",
  },
  {
    token: "--ttdk-stroke-border-focus",
    role: "Cincin fokus kontrol aktif",
    swatch: "var(--ttdk-stroke-border-focus, #3899fe)",
    usage: "Memastikan pengguna keyboard melihat kontrol Selectbox, Input, dan Dropdown yang sedang fokus.",
  },
  {
    token: "--ttdk-brand-brand-subtle",
    role: "Sorotan chip filter aktif",
    swatch: "var(--ttdk-brand-brand-subtle, #ebf3ff)",
    usage: "Digunakan pada Chip filter aktif dan badge jumlah filter yang diterapkan.",
  },
];

const SPEC_CARDS: DashboardRuleCard[] = [
  {
    title: "Urutan & Konsistensi Kontrol",
    badge: "Hierarki Kiri-ke-Kanan",
    items: [
      "Tempatkan filter primer dari kiri ke kanan berdasarkan dampak terluas: Rentang Waktu -> Wilayah/Organisasi -> Kategori Layanan -> Kata Kunci.",
      "Seragamkan tinggi seluruh input toolbar menggunakan size='sm' (36px) agar bar tetap ringkas dan tidak memakan tinggi viewport.",
      "Gunakan spasi grid gap: 12px (--ttdk-spacing-12) antar kontrol filter dan margin bawah 20px–24px sebelum baris KPI.",
    ],
  },
  {
    title: "Eksekusi Otomatis vs Explicit Apply",
    badge: "Performa API",
    items: [
      "Dataset kecil/client-side atau pilihan single-select dapat memicu filter langsung (debounce 300ms untuk Input pencarian).",
      "Untuk multi-select besar dan query analitik berat (> 1 detik), gunakan tombol 'Terapkan' atau footer Apply di dalam Selectbox multiple.",
      "Sediakan chip ringkasan filter aktif di bawah bar beserta tombol 'Reset Semua' yang selalu mudah ditemukan.",
    ],
  },
  {
    title: "Progressive Disclosure (> 4 Filter)",
    badge: "Filter Lanjutan",
    items: [
      "Tampilkan maksimal 3–4 filter paling sering dipakai pada baris utama toolbar.",
      "Sembunyikan filter sekunder (misal Kelas RS, Tipe Kepemilikan, Usia Pasien) ke dalam panel collapsible atau drawer 'Filter Lanjutan (n)'.",
      "Selalu tampilkan jumlah filter lanjutan yang aktif pada badge tombol pemicu agar tidak tersembunyi diam-diam.",
    ],
  },
  {
    title: "Persistensi URL & Zero-Result State",
    badge: "Shareable State",
    items: [
      "Sinkronkan state filter ke URL searchParams (?from=...&to=...&prov=...) agar tautan dashboard dapat dibagikan dan di-refresh tanpa hilang.",
      "Ketika kombinasi filter menghasilkan 0 baris, tampilkan state kosong jelas beserta aksi satu klik 'Hapus Filter [X]' atau 'Reset Semua Filter'.",
    ],
  },
];

const DO_DONT_ITEMS: DoDontItem[] = [
  {
    doText: "Tampilkan chip filter yang sedang aktif secara eksplisit serta tombol Reset satu klik di samping toolbar.",
    dontText: "Menyembunyikan filter aktif di dalam popover tertutup tanpa indikator badge jumlah sehingga pengguna salah menafsirkan angka KPI.",
  },
  {
    doText: "Pisahkan filter global (halaman) dengan filter lokal (switcher metrik di header kartu menggunakan Tabs/Selectbox size='sm').",
    dontText: "Meletakkan 8 dropdown global penuh di atas setiap kartu grafik individual secara berulang.",
  },
  {
    doText: "Gunakan Dropdown + Calendar dengan preset cepat (7 Hari, 30 Hari, Triwulan) agar operator faskes memilih periode hanya dalam 1 klik.",
    dontText: "Memaksa pengguna mengisi tanggal mulai dan selesai manual pada dua text input terpisah tanpa kalender maupun validasi rentang.",
  },
  {
    doText: "Sinkronkan pilihan filter ke parameter URL agar tim dapat membagikan tampilan dashboard spesifik lewat tautan.",
    dontText: "Menyimpan state filter hanya di React state lokal sementara tanpa refleksi URL untuk halaman analitik utama.",
  },
];

const A11Y_NOTES = [
  "Setiap kontrol filter wajib memiliki label eksplisit (prop label atau aria-label), jangan mengandalkan placeholder saja.",
  "Chip filter aktif harus memiliki tombol tutup aksesibel dengan label jelas seperti 'Hapus filter provinsi DKI Jakarta'.",
  "Dropdown dan Calendar popover mendukung navigasi keyboard penuh (Tab, Arrow keys, Enter, Escape untuk menutup).",
  "Berikan status announcement (aria-live='polite') saat hasil filter berubah drastis menjadi 0 data.",
];

export default function FilterGuidelinePage() {
  const [range, setRange] = useState<DateRange>({ start: "2026-11-01", end: "2026-11-30" });
  const [preset, setPreset] = useState<"7d" | "30d" | "q4">("30d");
  const [province, setProvince] = useState("all");
  const [services, setServices] = useState<string[]>(["rjtp", "igd"]);
  const [keyword, setKeyword] = useState("");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [minVisits, setMinVisits] = useState<string>("0");
  const [localMetric, setLocalMetric] = useState("volume");

  const filteredFacilities = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    const min = Number(minVisits) || 0;
    return FACILITY_DATA.filter((item) => {
      if (province !== "all" && item.province !== province) return false;
      if (services.length > 0 && !services.some((s) => item.services.includes(s))) return false;
      if (q && !item.name.toLowerCase().includes(q) && !item.id.toLowerCase().includes(q)) return false;
      if (item.visits < min) return false;
      return true;
    });
  }, [province, services, keyword, minVisits]);

  const activeQuery = useMemo(() => {
    const params = new URLSearchParams();
    if (range.start) params.set("from", String(range.start));
    if (range.end) params.set("to", String(range.end));
    if (province !== "all") params.set("prov", province);
    if (services.length > 0) params.set("layanan", services.join(","));
    if (keyword.trim()) params.set("q", keyword.trim());
    if (Number(minVisits) > 0) params.set("min", minVisits);
    return `?${params.toString()}`;
  }, [range, province, services, keyword, minVisits]);

  const resetAll = () => {
    setRange({ start: "2026-11-01", end: "2026-11-30" });
    setPreset("30d");
    setProvince("all");
    setServices([]);
    setKeyword("");
    setMinVisits("0");
  };

  const applyPreset = (id: "7d" | "30d" | "q4") => {
    setPreset(id);
    if (id === "7d") setRange({ start: "2026-11-24", end: "2026-11-30" });
    else if (id === "30d") setRange({ start: "2026-11-01", end: "2026-11-30" });
    else setRange({ start: "2026-10-01", end: "2026-12-31" });
  };

  const totalVisits = filteredFacilities.reduce((acc, f) => acc + f.visits, 0);

  return (
    <DashboardDocLayout
      title="Dashboard: Filter"
      desc="Pedoman arsitektur kontrol penyaring data (Filter Bar global, filter lokal panel, progressive disclosure, chip indikator aktif, serta sinkronisasi parameter URL) menggunakan komponen resmi TTDK."
      patternTag="Dropdown + Calendar · Selectbox · Input · Chip · URL Query Sync"
      recommendedLib="Selectbox + Dropdown + Calendar + Chip"
      rulesContent={
        <>
          <TokenUsageTable rows={TOKEN_ROWS} />
          <SpecRuleGrid cards={SPEC_CARDS} />
        </>
      }
      doDontContent={
        <DoDontSection items={DO_DONT_ITEMS} accessibilityNotes={A11Y_NOTES} />
      }
    >
      {/* Card 1: Global Sticky Filter Bar Interactive */}
      <div className="ttdk-card">
        <div className="ttdk-card-head flex-wrap">
          <span className="ttdk-card-title">
            1. Global Dashboard Filter Bar (Preset Cepat, Multi-Filter &amp; Active Chips)
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: "7d", label: "7 Hari" },
              { id: "30d", label: "30 Hari" },
              { id: "q4", label: "Triwulan IV" },
            ].map((p) => (
              <Chip
                key={p.id}
                size="sm"
                selected={preset === p.id}
                variant={preset === p.id ? "primary" : "neutral"}
                appearance={preset === p.id ? "solid" : "outline"}
                label={p.label}
                onClick={() => applyPreset(p.id as "7d" | "30d" | "q4")}
              />
            ))}
          </div>
        </div>
        <div className="ttdk-card-body space-y-4">
          <div className="p-4 rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-slate-50/70 dark:bg-[#1a1922] space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
              <Dropdown
                id="dash-filter-date"
                size="sm"
                label="Rentang Tanggal"
                value={String(range.start || "")}
                displayValue={
                  range.start && range.end ? `${range.start} s/d ${range.end}` : "Pilih rentang..."
                }
                clearable={Boolean(range.start && range.end)}
                onChange={(val) => {
                  if (!val) setRange({ start: "", end: "" });
                }}
                listStyle={{ width: "auto" }}
                block
                panelContent={({ close }: { close?: () => void }) => (
                  <Calendar
                    range
                    numberOfMonths={2}
                    value={range}
                    onValueChange={(next) => {
                      const r = next as DateRange;
                      setRange(r);
                      if (r.start && r.end) close?.();
                    }}
                  />
                )}
              />
              <Selectbox
                label="Provinsi"
                size="sm"
                searchable
                options={PROVINCE_OPTIONS}
                value={province}
                onChange={(val) => setProvince(val)}
                block
              />
              <Selectbox
                label="Jenis Layanan"
                size="sm"
                multiple
                placeholder="Semua layanan..."
                options={SERVICE_OPTIONS}
                value={services}
                onChange={(val) => setServices(Array.isArray(val) ? val : [])}
                block
              />
              <Input
                label="Cari Faskes / Kode"
                size="sm"
                placeholder="Cari RS, Puskesmas..."
                value={keyword}
                onChange={(e: any) => setKeyword(e?.target?.value ?? "")}
                block
              />
            </div>

            {showAdvanced && (
              <div className="pt-3 border-t border-slate-200 dark:border-[#2e2d3b] grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
                <Selectbox
                  label="Ambang Minimal Kunjungan"
                  size="sm"
                  value={minVisits}
                  onChange={(val) => setMinVisits(String(val))}
                  options={[
                    { label: "Semua Volume", value: "0" },
                    { label: ">= 2.000 kunjungan", value: "2000" },
                    { label: ">= 3.500 kunjungan", value: "3500" },
                  ]}
                  block
                />
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex flex-wrap items-center gap-1.5">
                {province !== "all" && (
                  <Chip
                    size="sm"
                    variant="primary"
                    closable
                    label={`Provinsi: ${PROVINCE_OPTIONS.find((o) => o.value === province)?.label}`}
                    onClose={() => setProvince("all")}
                  />
                )}
                {services.map((srv) => (
                  <Chip
                    key={srv}
                    size="sm"
                    variant="info"
                    closable
                    label={`Layanan: ${srv.toUpperCase()}`}
                    onClose={() => setServices((prev) => prev.filter((x) => x !== srv))}
                  />
                ))}
                {keyword.trim() && (
                  <Chip
                    size="sm"
                    variant="neutral"
                    closable
                    label={`Cari: "${keyword.trim()}"`}
                    onClose={() => setKeyword("")}
                  />
                )}
                {Number(minVisits) > 0 && (
                  <Chip
                    size="sm"
                    variant="warning"
                    closable
                    label={`Min: ${Number(minVisits).toLocaleString("id-ID")}`}
                    onClose={() => setMinVisits("0")}
                  />
                )}
              </div>

              <div className="flex items-center gap-2 ml-auto">
                <Button
                  size="sm"
                  variant="neutral"
                  appearance="outline"
                  onClick={() => setShowAdvanced((s) => !s)}
                >
                  <SlidersHorizontal size={13} className="mr-1.5" />
                  {showAdvanced ? "Tutup Lanjutan" : "Filter Lanjutan"}
                </Button>
                <Button size="sm" variant="neutral" appearance="ghost" onClick={resetAll}>
                  Reset Filter
                </Button>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs px-3 py-2 rounded-lg bg-slate-100/80 dark:bg-[#201f28] font-mono text-slate-600 dark:text-slate-300">
            <span>URL Query Sync: {activeQuery}</span>
            <Badge
              size="sm"
              variant="primary"
              label={`${filteredFacilities.length} faskes · ${totalVisits.toLocaleString("id-ID")} kunjungan`}
            />
          </div>

          {filteredFacilities.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 dark:border-[#383748] py-8 px-4 text-center space-y-2">
              <p className="text-sm font-semibold text-slate-800 dark:text-white m-0">
                Tidak ada faskes yang cocok dengan kombinasi filter Anda
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 m-0">
                Ubah kata kunci pencarian atau reset seluruh filter untuk kembali melihat dataset.
              </p>
              <Button size="sm" variant="primary" onClick={resetAll}>
                Reset Semua Filter
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredFacilities.map((f) => (
                <div
                  key={f.id}
                  className="p-3.5 rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#18171e] flex flex-col justify-between gap-2"
                >
                  <div>
                    <div className="text-[11px] font-mono text-teal-600 dark:text-teal-400 font-semibold">
                      {f.id}
                    </div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">
                      {f.name}
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-[#2e2d3b] text-xs">
                    <span className="text-slate-500 uppercase">{f.province}</span>
                    <span className="font-bold tabular-nums text-slate-900 dark:text-white">
                      {f.visits.toLocaleString("id-ID")} kunjungan
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <CodeSnippet code={CODE_FILTER_BAR} lang="tsx" />
      </div>

      {/* Card 2: Hierarki Filter Global vs Lokal Panel */}
      <div className="ttdk-card">
        <div className="ttdk-card-head flex-wrap">
          <span className="ttdk-card-title">
            2. Hierarki Filter Global vs Filter Lokal per Kartu Analitik
          </span>
          <Tabs
            variant="pills"
            size="sm"
            value={localMetric}
            onChange={setLocalMetric}
            items={[
              { label: "Volume Absolut", value: "volume" },
              { label: "Pertumbuhan (%)", value: "growth" },
            ]}
          />
        </div>
        <div className="ttdk-card-body space-y-3">
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 m-0 leading-relaxed">
            Gunakan kontrol di dalam header kartu (<code>.ttdk-card-head</code>) hanya untuk
            dimensi penyajian lokal kartu tersebut (seperti mode metrik{" "}
            <strong>{localMetric === "volume" ? "Volume Absolut" : "Pertumbuhan (%)"}</strong>),
            sementara rentang waktu &amp; wilayah tetap mengikuti filter global halaman di atas.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { label: "Total Faskes Aktif", vol: "1.248", pct: "+12,4%" },
              { label: "Rata-rata Harian", vol: "3.140", pct: "+6,8%" },
              { label: "Cakupan RME", vol: "94,2%", pct: "+3,1%" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="p-3.5 rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-slate-50/70 dark:bg-[#1a1922]"
              >
                <div className="text-xs text-slate-500 dark:text-slate-400">{stat.label}</div>
                <div className="text-xl font-extrabold tabular-nums text-slate-900 dark:text-white mt-1">
                  {localMetric === "volume" ? stat.vol : stat.pct}
                </div>
              </div>
            ))}
          </div>
        </div>
        <CodeSnippet code={CODE_LOCAL_VS_GLOBAL} lang="tsx" />
      </div>
    </DashboardDocLayout>
  );
}

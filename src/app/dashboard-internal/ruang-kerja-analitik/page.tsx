"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Badge from "@ttdk-design-system/library-react/web/badge";
import "@ttdk-design-system/library-react/web/badge/badge.css";
import Button from "@ttdk-design-system/library-react/web/button";
import "@ttdk-design-system/library-react/web/button/button.css";
import Input from "@ttdk-design-system/library-react/web/input";
import "@ttdk-design-system/library-react/web/input/input.css";
import Modal from "@ttdk-design-system/library-react/web/modal";
import "@ttdk-design-system/library-react/web/modal/modal.css";
import Selectbox from "@ttdk-design-system/library-react/web/selectbox";
import "@ttdk-design-system/library-react/web/selectbox/selectbox.css";
import { toast } from "@ttdk-design-system/library-react/web/sonner";
import {
  ArrowLeft,
  BarChart2,
  BarChart3,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CodeXml,
  Columns2,
  Database,
  Download,
  GitMerge,
  Grid,
  LineChart,
  MoreVertical,
  PieChart,
  Play,
  Plus,
  ScatterChart,
  SlidersHorizontal,
  Table as TableIcon,
  Trash2,
  Upload,
} from "lucide-react";

type VisualType = "batang" | "garis" | "donut" | "sebaran" | "matriks" | "batang_h";

const CHART_SERIES = [
  { prov: "DKI Jakarta", val: 589200 },
  { prov: "Sulawesi Utara", val: 364226 },
  { prov: "Yogyakarta", val: 191400 },
  { prov: "Jawa Tengah", val: 118500 },
  { prov: "Jawa Timur", val: 87400 },
  { prov: "Jawa Barat", val: 68900 },
  { prov: "Sumatera Utara", val: 51200 },
  { prov: "Sulawesi Selatan", val: 41800 },
  { prov: "Sumatera Barat", val: 36400 },
  { prov: "Sumatera Selatan", val: 29800 },
];

const WORKSPACE_TABLE_ROWS = Array.from({ length: 20 }, (_, i) => {
  const num = String(i + 1).padStart(2, "0");
  const provs = [
    "Sulawesi Utara",
    "DKI Jakarta",
    "DKI Jakarta",
    "Yogyakarta",
    "Jawa Tengah",
    "Jawa Timur",
    "Jawa Barat",
    "Sumatera Utara",
    "Sulawesi Selatan",
    "Sumatera Barat",
  ];
  return {
    no: i + 1,
    conditionCount: [592567, 127856, 857481, 425677, 128268, 94120, 81400, 76210, 65120, 58900][i % 10],
    encounterCount: [364226, 243220, 209989, 171038, 53170, 48920, 44120, 39810, 35420, 31900][i % 10],
    provinsi: provs[i % provs.length],
    jenisSarana: i % 4 === 3 ? "Puskesmas" : "Rumah Sakit",
    namaFaskes: `RS Contoh ${num}`,
    kelengkapanPct: 0.875,
    totalKelengkapan: 7,
  };
});

export default function RuangKerjaAnalitikPage() {
  const [layoutMode, setLayoutMode] = useState<"split" | "chart" | "table">("split");
  const [visType, setVisType] = useState<VisualType>("batang");
  const [customTitle, setCustomTitle] = useState("");
  const [dimX, setDimX] = useState("fasyankes provinsi");
  const [dimY, setDimY] = useState("count encounter id");
  const [agg, setAgg] = useState<"count" | "sum" | "avg" | "median">("sum");
  const [topN, setTopN] = useState("10");
  const [queryMs, setQueryMs] = useState(8852);

  const [colFilter, setColFilter] = useState("all");
  const [searchRow, setSearchRow] = useState("");
  const [page, setPage] = useState(1);
  const [sqlOpen, setSqlOpen] = useState(false);
  const [sqlQuery, setSqlQuery] = useState(
    `SELECT fasyankes_provinsi,\n       SUM(count_encounter_id) AS total_encounter\nFROM dataset_imunisasi\nGROUP BY 1\nORDER BY 2 DESC\nLIMIT 10;`
  );

  const aggFactor = agg === "count" ? 0.08 : agg === "avg" ? 0.45 : agg === "median" ? 0.35 : 1;
  const visibleBars = useMemo(() => {
    const limit = topN === "5" ? 5 : 10;
    return CHART_SERIES.slice(0, limit).map((item) => ({
      ...item,
      val: Math.round(item.val * aggFactor),
    }));
  }, [topN, aggFactor]);

  const yMax = Math.max(100000, Math.ceil((Math.max(...visibleBars.map((b) => b.val)) * 1.05) / 100000) * 100000);
  const yTicks = [0, 0.166, 0.333, 0.5, 0.666, 0.833, 1].map((r) => Math.round(yMax * r));

  const filteredTable = useMemo(() => {
    const q = searchRow.trim().toLowerCase();
    return WORKSPACE_TABLE_ROWS.filter((r) => {
      if (colFilter !== "all" && r.jenisSarana !== colFilter) return false;
      if (
        q &&
        !r.provinsi.toLowerCase().includes(q) &&
        !r.namaFaskes.toLowerCase().includes(q) &&
        !r.jenisSarana.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [colFilter, searchRow]);

  const pageSize = 5;
  const pagedTable = filteredTable.slice((page - 1) * pageSize, page * pageSize);

  const chartHeading = customTitle.trim() || `${agg.toUpperCase()} ${dimY} per ${dimX}`;

  const handleApply = () => {
    setQueryMs(Math.floor(240 + Math.random() * 480));
    toast.success(`Visualisasi diperbarui: ${chartHeading}`);
  };

  return (
    <div className="-mx-4 sm:-mx-8 -my-6 sm:-my-8 min-h-full bg-[#f4f6f7] dark:bg-[#111017] text-slate-800 dark:text-slate-100 flex flex-col">
      {/* Top Workspace Action Header (Matches 04-ws-full.webp edge-to-edge) */}
      <header className="bg-white dark:bg-[#16151e] border-b border-slate-200 dark:border-[#2e2d3b] px-5 h-13 flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-2 text-xs">
          <Link
            href="/dashboard-internal/metadata-dataset"
            className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-900 mr-2 lg:hidden"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </Link>
          <span className="font-extrabold text-slate-900 dark:text-white tracking-tight">SATUSEHAT</span>
          <span className="text-slate-300">/</span>
          <span className="font-semibold text-slate-600 dark:text-slate-300">Ruang Kerja Analitik</span>
        </div>

        <div className="inline-flex rounded-lg border border-slate-200 dark:border-[#373547] bg-slate-50 dark:bg-[#1e1d28] p-0.5 text-xs font-semibold">
          {(
            [
              { id: "split", label: "Tampilan Terpisah", icon: Columns2 },
              { id: "chart", label: "Grafik", icon: BarChart3 },
              { id: "table", label: "Tabel", icon: TableIcon },
            ] as const
          ).map((mode) => {
            const Icon = mode.icon;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => setLayoutMode(mode.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md transition cursor-pointer ${
                  layoutMode === mode.id
                    ? "bg-[#00A896] text-white shadow-2xs"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {mode.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <Button size="sm" variant="neutral" appearance="outline" onClick={() => setSqlOpen(true)}>
            <CodeXml className="w-3.5 h-3.5 mr-1.5" />
            SQL Console
          </Button>
          <Button
            size="sm"
            variant="neutral"
            appearance="outline"
            onClick={() => toast.info("Gabung Data: pilih tabel referensi fasyankes untuk INNER JOIN")}
          >
            <GitMerge className="w-3.5 h-3.5 mr-1.5" />
            Gabung Data
          </Button>
        </div>
      </header>

      {/* Main Split Workbench (Seamless Left Dock + Right Pane) */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-[680px]">
        {/* LEFT CONFIG PANEL */}
        <aside className="w-full lg:w-[272px] shrink-0 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#16151e] p-4 space-y-4 text-xs flex flex-col justify-between">
          <div className="space-y-4">
            <Link
              href="/dashboard-internal/metadata-dataset"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-[#00705a]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Kembali ke Detail Dataset
            </Link>

            {/* Dataset Card */}
            <div className="rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-[#fbfcfd] dark:bg-[#1a1922] p-3 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <strong className="text-slate-900 dark:text-white truncate">dataset imunisasi</strong>
                <span className="rounded-full bg-[#e6f5f1] border border-[#b5e0d4] px-2 py-0.5 text-[10px] font-bold text-[#00705a] shrink-0">
                  124 Baris
                </span>
              </div>
              <p className="text-[11px] text-slate-500 leading-snug">
                Badan Kebijakan Pembangunan Kesehatan
              </p>
              <div className="flex items-center justify-between text-[11px] pt-1 border-t border-slate-200/70 dark:border-[#2e2d3b]">
                <span className="inline-flex items-center gap-1 text-slate-500">
                  <Database className="w-3 h-3 text-teal-600" />
                  Penyimpanan Lokal:
                </span>
                <strong className="tabular-nums text-slate-800 dark:text-slate-200">0.0 KB</strong>
              </div>
              <button
                type="button"
                onClick={() => toast.warning("Cache lokal dataset dibersihkan")}
                className="w-full rounded-lg border border-red-200 dark:border-red-900 bg-white dark:bg-[#16151e] py-1.5 text-[11px] font-semibold text-red-600 hover:bg-red-50 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-3 h-3" />
                Hapus dari Penyimpanan
              </button>
            </div>

            {/* 2x2 Quick Tools */}
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setSqlOpen(true)}
                className="rounded-lg border border-slate-200 dark:border-[#373547] py-1.5 px-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <CodeXml className="w-3.5 h-3.5" /> SQL
              </button>
              <button
                type="button"
                onClick={() => toast.info("Pilih dataset sekunder untuk digabung")}
                className="rounded-lg border border-slate-200 dark:border-[#373547] py-1.5 px-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <GitMerge className="w-3.5 h-3.5" /> Gabung
              </button>
              <button
                type="button"
                onClick={() => toast.info("Siap mengimpor CSV / Parquet")}
                className="rounded-lg border border-slate-200 dark:border-[#373547] py-1.5 px-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" /> Impor
              </button>
              <button
                type="button"
                onClick={() => toast.success("Ekspor grafik & tabel siap")}
                className="rounded-lg border border-slate-200 dark:border-[#373547] py-1.5 px-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" /> Ekspor <ChevronDown className="w-3 h-3" />
              </button>
            </div>

            {/* Konfigurasi Visual */}
            <div className="space-y-3 border-t border-slate-100 dark:border-[#2e2d3b] pt-3">
              <div className="flex items-center justify-between">
                <p className="font-bold text-slate-900 dark:text-white">Konfigurasi Visual</p>
                <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
              </div>

              <div>
                <span className="text-[11px] font-semibold text-slate-500 block mb-1.5">Tipe Visualisasi</span>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: "batang", label: "Batang", icon: BarChart2 },
                      { id: "garis", label: "Garis", icon: LineChart },
                      { id: "donut", label: "Donut", icon: PieChart },
                      { id: "sebaran", label: "Sebaran", icon: ScatterChart },
                      { id: "matriks", label: "Matriks", icon: Grid },
                      { id: "batang_h", label: "Batang H.", icon: BarChart3 },
                    ] as const
                  ).map((item) => {
                    const Icon = item.icon;
                    const active = visType === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setVisType(item.id)}
                        className={`rounded-lg border p-2 flex flex-col items-center gap-1 text-[11px] font-semibold transition cursor-pointer ${
                          active
                            ? "border-[#00A896] bg-[#00A896] text-white shadow-xs"
                            : "border-slate-200 dark:border-[#373547] bg-white dark:bg-[#1a1922] text-slate-600 dark:text-slate-300 hover:bg-slate-50"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <Input
                label="Judul Grafik"
                size="sm"
                placeholder="Misal: Distribusi Tenaga Kesehatan"
                value={customTitle}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCustomTitle(e?.target?.value ?? "")}
                block
              />

              <Selectbox
                label="Sumbu X (Dimensi)"
                size="sm"
                value={dimX}
                onChange={(v) => setDimX(String(v || "fasyankes provinsi"))}
                options={[
                  { label: "FASYANKES PROVINSI", value: "fasyankes provinsi" },
                  { label: "JENIS SARANA", value: "jenis sarana" },
                  { label: "NAMA FASYANKES", value: "nama fasyankes" },
                ]}
                block
              />

              <Selectbox
                label="Sumbu Y (Ukuran)"
                size="sm"
                value={dimY}
                onChange={(v) => setDimY(String(v || "count encounter id"))}
                options={[
                  { label: "COUNT ENCOUNTER ID", value: "count encounter id" },
                  { label: "COUNT CONDITION ID", value: "count condition id" },
                  { label: "PERSENTASE KELENGKAPAN", value: "persentase kelengkapan" },
                ]}
                block
              />

              <div>
                <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 block mb-1.5">
                  Agregasi
                </span>
                <div className="grid grid-cols-4 gap-1 bg-slate-100 dark:bg-[#222130] p-1 rounded-lg">
                  {(
                    [
                      { id: "count", label: "Hitung" },
                      { id: "sum", label: "Jumlah" },
                      { id: "avg", label: "Rata²" },
                      { id: "median", label: "Median" },
                    ] as const
                  ).map((a) => (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => setAgg(a.id)}
                      className={`py-1 rounded text-[11px] font-bold transition cursor-pointer ${
                        agg === a.id
                          ? "bg-white dark:bg-[#16151e] text-slate-900 dark:text-teal-300 shadow-2xs"
                          : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      {a.label}
                    </button>
                  ))}
                </div>
              </div>

              <Selectbox
                label="Tampilkan Kategori"
                size="sm"
                value={topN}
                onChange={(v) => setTopN(String(v || "10"))}
                options={[
                  { label: "10 Teratas (Top 10)", value: "10" },
                  { label: "5 Teratas (Top 5)", value: "5" },
                ]}
                block
              />

              <button
                type="button"
                onClick={() => toast.info("Kalkulasi kolom turunan siap ditambahkan")}
                className="w-full rounded-lg border border-teal-300 dark:border-teal-800 py-1.5 text-xs font-semibold text-[#00705a] dark:text-teal-300 hover:bg-teal-50 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Tambah Kolom Hitung
              </button>
            </div>
          </div>

          <Button size="md" variant="primary" appearance="solid" block onClick={handleApply}>
            <Play className="w-3.5 h-3.5 mr-1.5" />
            Terapkan Visualisasi
          </Button>
        </aside>

        {/* RIGHT STAGE */}
        <div className="flex-1 p-4 sm:p-5 space-y-4 overflow-hidden">
          {layoutMode !== "table" && (
            <section className="rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#16151e] p-5 space-y-3 shadow-2xs">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-sm sm:text-[15px] font-bold text-slate-900 dark:text-white">
                    {chartHeading}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Metrik: <strong>{agg.toUpperCase()}({dimY})</strong> per {dimX}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                  <span className="tabular-nums">{queryMs}ms</span>
                  <MoreVertical className="w-3.5 h-3.5" />
                </div>
              </div>

              {visType === "batang" && (
                <div className="w-full overflow-x-auto pt-2">
                  <svg viewBox="0 0 820 270" className="w-full h-auto min-w-[540px]" role="img" aria-label="Grafik Batang Analitik">
                    <defs>
                      <linearGradient id="ws-bar-grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#00a896" />
                        <stop offset="100%" stopColor="#00695c" />
                      </linearGradient>
                    </defs>

                    {/* Gridlines + Y-axis labels */}
                    {[0, 1, 2, 3, 4, 5, 6].map((idx) => {
                      const valTick = Math.round((yMax / 6) * (6 - idx));
                      const y = 20 + (idx * 185) / 6;
                      return (
                        <g key={idx}>
                          <line
                            x1={52}
                            y1={y}
                            x2={800}
                            y2={y}
                            stroke="#e2e8f0"
                            strokeDasharray={idx === 6 ? undefined : "3 3"}
                            strokeWidth={1}
                          />
                          <text x={44} y={y + 3} fontSize={10} textAnchor="end" fill="#94a3b8" fontFamily="sans-serif">
                            {valTick >= 1000 ? `${Math.round(valTick / 1000)}k` : valTick}
                          </text>
                        </g>
                      );
                    })}

                    {/* Rounded-top Gradient Bars + Angled X Labels */}
                    {visibleBars.map((bar, i) => {
                      const slotW = (800 - 65) / visibleBars.length;
                      const barW = Math.min(34, slotW * 0.56);
                      const x = 65 + i * slotW + (slotW - barW) / 2;
                      const h = Math.max(4, (bar.val / yMax) * 185);
                      const y = 205 - h;
                      return (
                        <g key={bar.prov}>
                          <rect x={x} y={y} width={barW} height={h} rx={4} fill="url(#ws-bar-grad)">
                            <title>{`${bar.prov}: ${new Intl.NumberFormat("id-ID").format(bar.val)}`}</title>
                          </rect>
                          <text
                            transform={`translate(${x + barW / 2}, 218) rotate(-25)`}
                            fontSize={10}
                            textAnchor="end"
                            fill="#64748b"
                          >
                            {bar.prov}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              )}

              {visType === "batang_h" && (
                <div className="space-y-2.5 py-2">
                  {visibleBars.map((bar) => (
                    <div key={bar.prov} className="grid grid-cols-12 items-center gap-3 text-xs">
                      <span className="col-span-3 truncate font-semibold text-slate-700 dark:text-slate-200">{bar.prov}</span>
                      <div className="col-span-7 h-5 rounded bg-slate-100 dark:bg-[#222130] overflow-hidden">
                        <div
                          className="h-full rounded bg-gradient-to-r from-[#00705a] to-[#00A896]"
                          style={{ width: `${Math.max(6, (bar.val / yMax) * 100)}%` }}
                        />
                      </div>
                      <span className="col-span-2 text-right font-bold tabular-nums">
                        {new Intl.NumberFormat("id-ID").format(bar.val)}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {visType === "garis" && (
                <svg viewBox="0 0 700 220" className="w-full h-56">
                  <polyline
                    fill="none"
                    stroke="#00897B"
                    strokeWidth="3"
                    points={visibleBars
                      .map((b, i) => `${40 + (i * 620) / Math.max(1, visibleBars.length - 1)},${185 - (b.val / yMax) * 155}`)
                      .join(" ")}
                  />
                  {visibleBars.map((b, i) => {
                    const x = 40 + (i * 620) / Math.max(1, visibleBars.length - 1);
                    const y = 185 - (b.val / yMax) * 155;
                    return (
                      <g key={b.prov}>
                        <circle cx={x} cy={y} r={5} fill="#00705a" stroke="#ffffff" strokeWidth={2} />
                        <text x={x} y={208} fontSize={9} textAnchor="middle" fill="#64748b">
                          {b.prov.split(" ")[0]}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              )}

              {(visType === "donut" || visType === "sebaran" || visType === "matriks") && (
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 py-2">
                  {visibleBars.map((b, i) => (
                    <div key={b.prov} className="rounded-lg border border-slate-200 dark:border-[#2e2d3b] p-3 bg-teal-50/40 dark:bg-teal-950/20">
                      <span className="text-[10px] font-bold text-slate-400">#{i + 1}</span>
                      <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{b.prov}</p>
                      <p className="text-sm font-extrabold text-[#00705a] tabular-nums mt-1">
                        {new Intl.NumberFormat("id-ID").format(b.val)}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {layoutMode !== "chart" && (
            <section className="rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#16151e] p-5 space-y-3 shadow-2xs">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="w-40">
                    <Selectbox
                      size="sm"
                      value={colFilter}
                      onChange={(v) => {
                        setColFilter(String(v || "all"));
                        setPage(1);
                      }}
                      options={[
                        { label: "Semua Kolom", value: "all" },
                        { label: "Rumah Sakit", value: "Rumah Sakit" },
                        { label: "Puskesmas", value: "Puskesmas" },
                      ]}
                      block
                    />
                  </div>
                  <div className="w-56">
                    <Input
                      size="sm"
                      placeholder="Cari di semua kolom..."
                      value={searchRow}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        setSearchRow(e?.target?.value ?? "");
                        setPage(1);
                      }}
                      block
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span>
                    Menampilkan <strong className="text-slate-800 dark:text-white">{(page - 1) * pageSize + 1}-{Math.min(page * pageSize, 124)}</strong> dari{" "}
                    <strong className="text-slate-800 dark:text-white">124 Baris</strong>
                  </span>
                  <Button size="sm" variant="neutral" appearance="outline" onClick={() => toast.success("CSV diunduh")}>
                    <Download className="w-3.5 h-3.5 mr-1" /> CSV
                  </Button>
                  <Button size="sm" variant="neutral" appearance="outline" onClick={() => toast.success("Parquet disiapkan")}>
                    Parquet
                  </Button>
                </div>
              </div>

              <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-[#2e2d3b]">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-50 dark:bg-[#1a1922] border-b border-slate-200 dark:border-[#2e2d3b] text-slate-700 dark:text-slate-200">
                    <tr>
                      <th className="py-2.5 px-3 font-bold">#</th>
                      <th className="py-2.5 px-3 font-bold">
                        count condition id <span className="text-[10px] font-normal text-slate-400">Aa</span>
                      </th>
                      <th className="py-2.5 px-3 font-bold">
                        count encounter id <span className="text-[#00A896]">▼</span> <span className="text-[10px] font-normal text-slate-400">Aa</span>
                      </th>
                      <th className="py-2.5 px-3 font-bold">
                        fasyankes provinsi <span className="text-[10px] font-normal text-slate-400">Aa</span>
                      </th>
                      <th className="py-2.5 px-3 font-bold">
                        jenis sarana <span className="text-[10px] font-normal text-slate-400">Aa</span>
                      </th>
                      <th className="py-2.5 px-3 font-bold">
                        nama fasyankes <span className="text-[10px] font-normal text-slate-400">Aa</span>
                      </th>
                      <th className="py-2.5 px-3 font-bold text-right">
                        persentase kelengkapan <span className="text-[10px] font-normal text-slate-400">Aa</span>
                      </th>
                      <th className="py-2.5 px-3 font-bold text-right">
                        total kelengkapan
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-[#2e2d3b]">
                    {pagedTable.map((r) => (
                      <tr key={r.no} className="hover:bg-slate-50/70 dark:hover:bg-[#1e1d28]">
                        <td className="py-2.5 px-3 tabular-nums text-slate-500">{r.no}</td>
                        <td className="py-2.5 px-3 tabular-nums font-medium">{r.conditionCount}</td>
                        <td className="py-2.5 px-3 tabular-nums font-semibold text-slate-900 dark:text-white">{r.encounterCount}</td>
                        <td className="py-2.5 px-3">{r.provinsi}</td>
                        <td className="py-2.5 px-3">{r.jenisSarana}</td>
                        <td className="py-2.5 px-3 font-medium">{r.namaFaskes}</td>
                        <td className="py-2.5 px-3 text-right font-mono">{r.kelengkapanPct}</td>
                        <td className="py-2.5 px-3 text-right tabular-nums">{r.totalKelengkapan}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                <span>Halaman {page} dari 25</span>
                <div className="flex items-center gap-1">
                  <Button
                    size="sm"
                    variant="neutral"
                    appearance="outline"
                    iconOnly
                    disabled={page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </Button>
                  <Button
                    size="sm"
                    variant="neutral"
                    appearance="outline"
                    iconOnly
                    disabled={page >= 4}
                    onClick={() => setPage((p) => Math.min(4, p + 1))}
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            </section>
          )}
        </div>
      </div>

      <Modal open={sqlOpen} onClose={() => setSqlOpen(false)} title="SQL Console (DuckDB In-Browser)">
        <div className="space-y-3 text-xs">
          <textarea
            value={sqlQuery}
            onChange={(e) => setSqlQuery(e.target.value)}
            rows={6}
            className="w-full rounded-lg border border-slate-200 dark:border-[#373547] bg-slate-950 text-emerald-300 font-mono p-3 text-xs focus:outline-none"
          />
          <div className="flex justify-end gap-2">
            <Button size="sm" variant="neutral" appearance="outline" onClick={() => setSqlOpen(false)}>
              Tutup
            </Button>
            <Button
              size="sm"
              variant="primary"
              appearance="solid"
              onClick={() => {
                setSqlOpen(false);
                handleApply();
              }}
            >
              Jalankan Kueri
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

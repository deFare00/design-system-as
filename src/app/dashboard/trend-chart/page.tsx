"use client";

import React, { useMemo, useState } from "react";
import Button from "@ttdk-design-system/library-react/web/button";
import "@ttdk-design-system/library-react/web/button/button.css";
import Badge from "@ttdk-design-system/library-react/web/badge";
import "@ttdk-design-system/library-react/web/badge/badge.css";
import Checkbox from "@ttdk-design-system/library-react/web/checkbox";
import "@ttdk-design-system/library-react/web/checkbox/checkbox.css";
import Chip from "@ttdk-design-system/library-react/web/chip";
import "@ttdk-design-system/library-react/web/chip/chip.css";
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

type Granularity = "daily" | "weekly" | "monthly";
type PreviewState = "normal" | "gap" | "loading" | "empty";

interface TrendPoint {
  label: string;
  outpatient: number | null;
  igd: number | null;
  telemed: number | null;
}

const SERIES_BY_GRANULARITY: Record<Granularity, TrendPoint[]> = {
  daily: [
    { label: "24 Nov", outpatient: 2450, igd: 580, telemed: 820 },
    { label: "25 Nov", outpatient: 2790, igd: 610, telemed: 940 },
    { label: "26 Nov", outpatient: 3120, igd: 595, telemed: 1080 },
    { label: "27 Nov", outpatient: 2980, igd: 640, telemed: 1120 },
    { label: "28 Nov", outpatient: 3340, igd: 625, telemed: 1210 },
    { label: "29 Nov", outpatient: 2640, igd: 710, telemed: 980 },
    { label: "30 Nov", outpatient: 2390, igd: 745, telemed: 910 },
    { label: "01 Des", outpatient: 3420, igd: 605, telemed: 1290 },
    { label: "02 Des", outpatient: 3680, igd: 620, telemed: 1380 },
    { label: "03 Des", outpatient: 3540, igd: 590, telemed: 1310 },
    { label: "04 Des", outpatient: 3890, igd: 635, telemed: 1460 },
    { label: "05 Des", outpatient: 4120, igd: 615, telemed: 1580 },
  ],
  weekly: [
    { label: "Mgg 1 Okt", outpatient: 18400, igd: 4120, telemed: 6200 },
    { label: "Mgg 2 Okt", outpatient: 19650, igd: 4380, telemed: 6850 },
    { label: "Mgg 3 Okt", outpatient: 21100, igd: 4210, telemed: 7420 },
    { label: "Mgg 4 Okt", outpatient: 20450, igd: 4490, telemed: 7190 },
    { label: "Mgg 1 Nov", outpatient: 22800, igd: 4310, telemed: 8140 },
    { label: "Mgg 2 Nov", outpatient: 23950, igd: 4520, telemed: 8620 },
    { label: "Mgg 3 Nov", outpatient: 25120, igd: 4390, telemed: 9180 },
    { label: "Mgg 4 Nov", outpatient: 26480, igd: 4610, telemed: 9750 },
  ],
  monthly: [
    { label: "Mei 26", outpatient: 74200, igd: 17100, telemed: 24500 },
    { label: "Jun 26", outpatient: 79800, igd: 17850, telemed: 26900 },
    { label: "Jul 26", outpatient: 84100, igd: 18200, telemed: 29400 },
    { label: "Agu 26", outpatient: 82600, igd: 17940, telemed: 28800 },
    { label: "Sep 26", outpatient: 91300, igd: 18600, telemed: 33200 },
    { label: "Okt 26", outpatient: 96500, igd: 19120, telemed: 36400 },
    { label: "Nov 26", outpatient: 102400, igd: 19450, telemed: 39800 },
  ],
};

const GAP_SERIES: TrendPoint[] = [
  { label: "26 Nov", outpatient: 3120, igd: 595, telemed: 1080 },
  { label: "27 Nov", outpatient: 2980, igd: 640, telemed: 1120 },
  { label: "28 Nov", outpatient: 3340, igd: 625, telemed: 1210 },
  { label: "29 Nov", outpatient: null, igd: null, telemed: null },
  { label: "30 Nov", outpatient: null, igd: null, telemed: null },
  { label: "01 Des", outpatient: 3420, igd: 605, telemed: 1290 },
  { label: "02 Des", outpatient: 3680, igd: 620, telemed: 1380 },
  { label: "03 Des", outpatient: 3890, igd: 635, telemed: 1460 },
];

const CODE_SINGLE_TREND = `// Pedoman 1: Single-Series Trend Chart dengan Target Threshold & Hover Crosshair
import { useState } from "react";
import Button from "@ttdk-design-system/library-react/web/button";
import Checkbox from "@ttdk-design-system/library-react/web/checkbox";

const TREND_COLORS = {
  primary: "var(--ttdk-chart-single-data-primary)",
  grid: "var(--ttdk-stroke-divider)",
  threshold: "var(--ttdk-bg-status-error)",
};

export function SlaTrendCard({ data, target = 3000 }: { data: { label: string; value: number }[]; target?: number }) {
  const [showTarget, setShowTarget] = useState(true);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const maxVal = Math.max(...data.map((d) => d.value), target) * 1.12;
  const toX = (i: number) => 54 + (i * (680 - 76)) / Math.max(data.length - 1, 1);
  const toY = (v: number) => 210 - (v / maxVal) * 180;

  return (
    <div className="ttdk-card p-5">
      <div className="flex items-center justify-between mb-4">
        <span className="font-semibold text-sm">Kunjungan Terintegrasi SATUSEHAT</span>
        <Checkbox label="Tampilkan Garis Target SLA" checked={showTarget} onChange={setShowTarget} size="sm" />
      </div>
      <svg viewBox="0 0 680 250" className="w-full h-auto" role="img" aria-label="Grafik tren kunjungan harian">
        {showTarget && (
          <line x1={54} x2={658} y1={toY(target)} y2={toY(target)} stroke={TREND_COLORS.threshold} strokeDasharray="6 4" />
        )}
        <polyline
          fill="none"
          stroke={TREND_COLORS.primary}
          strokeWidth={2.5}
          points={data.map((d, i) => \`\${toX(i)},\${toY(d.value)}\`).join(" ")}
        />
        {hoveredIdx !== null && (
          <circle cx={toX(hoveredIdx)} cy={toY(data[hoveredIdx].value)} r={5} fill={TREND_COLORS.primary} />
        )}
      </svg>
    </div>
  );
}`;

const CODE_MULTI_TREND = `// Pedoman 2: Multi-Series Trend Chart (Maks. 4 Seri + Legend Interaktif)
import { useState } from "react";
import Chip from "@ttdk-design-system/library-react/web/chip";

const SERIES_META = [
  { key: "outpatient", label: "Rawat Jalan", color: "var(--ttdk-chart-categorical-data-01)", dash: "" },
  { key: "igd", label: "IGD", color: "var(--ttdk-chart-categorical-data-03)", dash: "6 3" },
  { key: "telemed", label: "Telemedisin", color: "var(--ttdk-chart-categorical-data-04)", dash: "2 3" },
] as const;

export function MultiSeriesLegend({ activeKeys, onToggle }: { activeKeys: string[]; onToggle: (k: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {SERIES_META.map((s) => (
        <Chip
          key={s.key}
          label={s.label}
          selected={activeKeys.includes(s.key)}
          variant="neutral"
          size="sm"
          onClick={() => onToggle(s.key)}
        />
      ))}
    </div>
  );
}`;

const TOKEN_ROWS: DashboardTokenRow[] = [
  {
    token: "--ttdk-chart-single-data-primary",
    role: "Seri tunggal utama (Line & Area)",
    swatch: "var(--ttdk-chart-single-data-primary, #3899fe)",
    usage: "Gunakan untuk grafik satu metrik utama (volume kunjungan, laju sinkronisasi FHIR) dengan area fill gradient opacity 0.18 -> 0.",
  },
  {
    token: "--ttdk-chart-categorical-data-01",
    role: "Seri multi-kategori #1",
    swatch: "var(--ttdk-chart-categorical-data-01, #0aa7ff)",
    usage: "Seri pertama pada grafik perbandingan (misal: Rawat Jalan). Selalu pasangkan garis solid 2.5px.",
  },
  {
    token: "--ttdk-chart-categorical-data-03",
    role: "Seri multi-kategori #2 / Kritis",
    swatch: "var(--ttdk-chart-categorical-data-03, #ff5c5c)",
    usage: "Seri pembanding dengan kontras kuat (misal: IGD / Kasus Kritis), dianjurkan memakai variasi dash bila berdampingan.",
  },
  {
    token: "--ttdk-chart-categorical-data-04",
    role: "Seri multi-kategori #3",
    swatch: "var(--ttdk-chart-categorical-data-04, #1bbfca)",
    usage: "Seri ketiga (misal: Telemedisin). Batasi total seri aktif <= 4 garis dalam satu kanvas.",
  },
  {
    token: "--ttdk-stroke-divider",
    role: "Garis grid horizontal & sumbu",
    swatch: "var(--ttdk-stroke-divider, #cacccf)",
    usage: "Terapkan strokeDasharray='4 4' dan opacity 0.6 untuk grid horizontal; hindari grid vertikal yang terlalu padat.",
  },
  {
    token: "--ttdk-bg-status-error",
    role: "Garis ambang batas (SLA / Threshold)",
    swatch: "var(--ttdk-bg-status-error, #f02d2d)",
    usage: "Tampilkan sebagai garis putus-putus horizontal berlabel angka target atau batas bahaya klinis.",
  },
];

const SPEC_CARDS: DashboardRuleCard[] = [
  {
    title: "Anatomi & Skala Sumbu",
    badge: "Standar Layout",
    items: [
      "Header kartu memuat judul metrik, periode aktif, serta pembanding ringkas (+8,4% vs periode lalu).",
      "Sumbu Y diletakkan di kiri menggunakan font tabular-nums rata kanan dengan 4–5 tick pembulatan rapi.",
      "Sumbu X menampilkan format ringkas lokal id-ID ('01 Des', 'Mgg 1', 'Nov 26') dengan rotasi 0 deg jika <= 8 label.",
      "Gunakan rasio aspek lebar:tinggi antara 2.5:1 hingga 3.2:1 agar kemiringan tren akurat.",
    ],
  },
  {
    title: "Aturan Seri & Interaksi Hover",
    badge: "Maks. 4 Seri",
    items: [
      "Batasi maksimum 4 garis per grafik; jika melebihi 4 entitas, pecah ke small multiples atau tampilkan top-3 + 'Rata-rata Nasional'.",
      "Tooltip mengambang harus menampilkan titik fokus vertical crosshair dan nilai semua seri aktif pada timestamp yang sama.",
      "Legend diletakkan di bagian atas grafik (di bawah header) sebagai tombol/chip interaktif untuk menyembunyikan seri.",
    ],
  },
  {
    title: "Penanganan Data Kosong & Gap",
    badge: "Integritas Klinis",
    items: [
      "Jangan pernah menginterpolasi atau menggambar titik null sebagai nilai 0 karena menipu pembaca sebagai penurunan tajam.",
      "Tampilkan garis terputus (gap) atau garis hubung putus-putus tipis bertanda 'Data Belum Tersinkron' saat fasyankes offline.",
      "Sediakan Shimmer Skeleton saat memuat awal dan Empty State terpandu beserta aksi 'Reset Filter' saat 0 data.",
    ],
  },
  {
    title: "Konteks Target & Anomali",
    badge: "KPI Overlay",
    items: [
      "Tambahkan garis referensi horizontal (Target SLA / Ambang Kejadian Luar Biasa) dengan label langsung di sisi kanan garis.",
      "Ketebalan garis utama 2px–2.5px; garis target referensi 1.5px putus-putus agar hierarki visual tetap jelas.",
      "Hover dot berdiameter 8–10px dengan ring putih 2px agar kontras terhadap area terisi.",
    ],
  },
];

const DO_DONT_ITEMS: DoDontItem[] = [
  {
    doText: "Mulai sumbu Y dari 0 untuk grafik area atau volume kunjungan agar proporsi pertumbuhan tidak terdistorsi.",
    dontText: "Memotong sumbu Y secara diam-diam di tengah angka tinggi untuk grafik volume karena membuat perubahan 2% tampak seperti lonjakan 80%.",
  },
  {
    doText: "Gunakan pola garis berbeda (solid, dashed, dotted) selain warna berbeda saat menampilkan multi-seri.",
    dontText: "Mengandalkan gradasi warna yang hampir mirip (misal 5 shade biru berbeda) tanpa pola garis maupun legend interaktif.",
  },
  {
    doText: "Pisahkan segmen yang datanya null sebagai celah putus (gap) dengan catatan status sinkronisasi.",
    dontText: "Mengisi data tanggal yang gagal terkirim dengan angka 0 sehingga grafik terlihat anjlok palsu.",
  },
  {
    doText: "Gunakan kurva linear halus atau monotone dengan titik hover jelas sesuai konteks baca cepat.",
    dontText: "Memakai kurva bezier ekstrem (overshoot) yang menghasilkan puncak atau lembah melampaui nilai data aktual.",
  },
];

const A11Y_NOTES = [
  "Sertakan role='img' dan aria-label deskriptif yang merangkum tren utama (misalnya: 'Grafik tren kunjungan 12 hari terakhir meningkat 14,2% dari 2.450 menjadi 4.120').",
  "Sediakan toggle atau tautan 'Lihat Tabel Data' agar pengguna pembaca layar dan navigasi keyboard dapat membaca nilai persis tiap tanggal.",
  "Format seluruh angka memakai Intl.NumberFormat('id-ID') (pemisah ribuan titik '.') serta tanggal berbahasa Indonesia.",
  "Pastikan kontras teks sumbu dan tooltip minimal 4.5:1 di tema Light dan Dark memakai token --ttdk-text-icon-primary dan --ttdk-text-icon-secondary.",
];

function buildLineSegments(
  points: { x: number; y: number | null }[]
): { path: string; areaPath: string }[] {
  const segments: { path: string; areaPath: string }[] = [];
  let current: { x: number; y: number }[] = [];

  const flush = () => {
    if (current.length === 0) return;
    const d = current.map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
    const baseY = 205;
    const areaD = `${d} L ${current[current.length - 1].x.toFixed(1)} ${baseY} L ${current[0].x.toFixed(1)} ${baseY} Z`;
    segments.push({ path: d, areaPath: areaD });
    current = [];
  };

  for (const pt of points) {
    if (pt.y === null) flush();
    else current.push({ x: pt.x, y: pt.y });
  }
  flush();
  return segments;
}

export default function TrendChartGuidelinePage() {
  const [granularity, setGranularity] = useState<Granularity>("daily");
  const [showTarget, setShowTarget] = useState(true);
  const [hoverSingleIdx, setHoverSingleIdx] = useState<number | null>(null);

  const [visibleSeries, setVisibleSeries] = useState<string[]>([
    "outpatient",
    "igd",
    "telemed",
  ]);
  const [hoverMultiIdx, setHoverMultiIdx] = useState<number | null>(null);
  const [previewState, setPreviewState] = useState<PreviewState>("normal");

  const activeData = SERIES_BY_GRANULARITY[granularity];
  const targetValue = granularity === "daily" ? 3200 : granularity === "weekly" ? 22000 : 88000;

  const singleStats = useMemo(() => {
    const vals = activeData.map((d) => d.outpatient ?? 0);
    const maxVal = Math.max(...vals, targetValue) * 1.15;
    const latest = vals[vals.length - 1];
    const prev = vals[vals.length - 2] || latest;
    const pct = (((latest - prev) / prev) * 100).toFixed(1);
    return { maxVal, latest, pct: Number(pct) };
  }, [activeData, targetValue]);

  const width = 700;
  const padL = 62;
  const padR = 24;
  const padT = 20;
  const baseY = 205;
  const chartH = baseY - padT;

  const toX = (idx: number, len: number) =>
    padL + (idx * (width - padL - padR)) / Math.max(len - 1, 1);

  const toggleSeries = (key: string) => {
    setVisibleSeries((prev) =>
      prev.includes(key)
        ? prev.length > 1
          ? prev.filter((item) => item !== key)
          : prev
        : [...prev, key]
    );
  };

  const stateData = previewState === "gap" ? GAP_SERIES : SERIES_BY_GRANULARITY.daily.slice(0, 8);
  const multiMax = useMemo(() => {
    let max = 100;
    for (const row of activeData) {
      if (visibleSeries.includes("outpatient") && row.outpatient) max = Math.max(max, row.outpatient);
      if (visibleSeries.includes("igd") && row.igd) max = Math.max(max, row.igd);
      if (visibleSeries.includes("telemed") && row.telemed) max = Math.max(max, row.telemed);
    }
    return max * 1.15;
  }, [activeData, visibleSeries]);

  const stateSegments = useMemo(() => {
    const maxVal = 4500;
    return buildLineSegments(
      stateData.map((row, idx) => ({
        x: toX(idx, stateData.length),
        y: row.outpatient === null ? null : baseY - (row.outpatient / maxVal) * chartH,
      }))
    );
  }, [stateData, chartH]);

  const gapBridges = useMemo(() => {
    if (previewState !== "gap") return [];
    return [
      {
        x1: toX(2, stateData.length),
        y1: baseY - ((stateData[2].outpatient ?? 0) / 4500) * chartH,
        x2: toX(5, stateData.length),
        y2: baseY - ((stateData[5].outpatient ?? 0) / 4500) * chartH,
      },
    ];
  }, [previewState, stateData, chartH]);

  return (
    <DashboardDocLayout
      title="Dashboard: Trend Chart"
      desc="Pedoman perancangan dan implementasi grafik deret waktu (Line & Area Chart) untuk memantau tren kunjungan pasien, kinerja fasyankes, dan ambang batas SLA di ekosistem SATUSEHAT."
      patternTag="--ttdk-chart-single-data-primary · --ttdk-chart-categorical-data-*"
      recommendedLib="Line / Area Chart (SVG / Recharts / ECharts + TTDK Tokens)"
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
      {/* Card 1: Single-Series Trend + Granularity + Target Line */}
      <div className="ttdk-card">
        <div className="ttdk-card-head flex-wrap">
          <span className="ttdk-card-title">
            1. Single-Series Trend Chart, Granularitas &amp; Garis Target SLA
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "daily", label: "Harian (12H)" },
                { id: "weekly", label: "Mingguan (8M)" },
                { id: "monthly", label: "Bulanan (7B)" },
              ] as const
            ).map((opt) => (
              <Button
                key={opt.id}
                size="sm"
                variant={granularity === opt.id ? "primary" : "neutral"}
                appearance={granularity === opt.id ? "solid" : "outline"}
                onClick={() => {
                  setGranularity(opt.id);
                  setHoverSingleIdx(null);
                }}
              >
                {opt.label}
              </Button>
            ))}
          </div>
        </div>
        <div className="ttdk-card-body space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Volume Kunjungan Terakhir ({activeData[activeData.length - 1].label})
              </div>
              <div className="flex items-center gap-2.5 mt-0.5">
                <span className="text-2xl font-extrabold tabular-nums text-slate-900 dark:text-white">
                  {singleStats.latest.toLocaleString("id-ID")}
                </span>
                <Badge
                  size="sm"
                  variant={singleStats.pct >= 0 ? "success" : "warning"}
                  label={`${singleStats.pct >= 0 ? "+" : ""}${singleStats.pct.toLocaleString("id-ID")}% vs periode lalu`}
                />
              </div>
            </div>
            <Checkbox
              label={`Target SLA (${targetValue.toLocaleString("id-ID")})`}
              checked={showTarget}
              onChange={(val: unknown) => setShowTarget(Boolean(val))}
              size="sm"
            />
          </div>

          <div className="relative w-full overflow-x-auto">
            <svg
              viewBox={`0 0 ${width} 245`}
              className="w-full min-w-[540px] h-auto select-none"
              role="img"
              aria-label={`Grafik tren kunjungan ${granularity} dengan puncak ${singleStats.latest.toLocaleString("id-ID")}`}
              onMouseLeave={() => setHoverSingleIdx(null)}
            >
              <defs>
                <linearGradient id="ttdkAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--ttdk-chart-single-data-primary, #3899fe)" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="var(--ttdk-chart-single-data-primary, #3899fe)" stopOpacity="0.01" />
                </linearGradient>
              </defs>

              {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
                const val = Math.round(singleStats.maxVal * ratio);
                const y = baseY - ratio * chartH;
                return (
                  <g key={ratio}>
                    <line
                      x1={padL}
                      x2={width - padR}
                      y1={y}
                      y2={y}
                      stroke="var(--ttdk-stroke-divider, #cacccf)"
                      strokeDasharray={ratio === 0 ? undefined : "4 4"}
                      strokeOpacity={ratio === 0 ? 0.9 : 0.5}
                    />
                    <text
                      x={padL - 10}
                      y={y + 4}
                      textAnchor="end"
                      fontSize="11"
                      fill="var(--ttdk-text-icon-secondary, #62686f)"
                      style={{ fontVariantNumeric: "tabular-nums" }}
                    >
                      {val >= 1000 ? `${(val / 1000).toFixed(val % 1000 === 0 ? 0 : 1)}rb` : val}
                    </text>
                  </g>
                );
              })}

              {showTarget && (
                <g>
                  <line
                    x1={padL}
                    x2={width - padR}
                    y1={baseY - (targetValue / singleStats.maxVal) * chartH}
                    y2={baseY - (targetValue / singleStats.maxVal) * chartH}
                    stroke="var(--ttdk-bg-status-error, #f02d2d)"
                    strokeWidth={1.5}
                    strokeDasharray="6 4"
                  />
                  <text
                    x={width - padR}
                    y={baseY - (targetValue / singleStats.maxVal) * chartH - 6}
                    textAnchor="end"
                    fontSize="11"
                    fontWeight="600"
                    fill="var(--ttdk-bg-status-error, #f02d2d)"
                  >
                    Target SLA ({targetValue.toLocaleString("id-ID")})
                  </text>
                </g>
              )}

              {(() => {
                const pts = activeData.map((d, i) => ({
                  x: toX(i, activeData.length),
                  y: baseY - ((d.outpatient ?? 0) / singleStats.maxVal) * chartH,
                }));
                const segs = buildLineSegments(pts);
                return segs.map((s, idx) => (
                  <g key={idx}>
                    <path d={s.areaPath} fill="url(#ttdkAreaGrad)" />
                    <path
                      d={s.path}
                      fill="none"
                      stroke="var(--ttdk-chart-single-data-primary, #3899fe)"
                      strokeWidth={2.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                ));
              })()}

              {activeData.map((d, i) => {
                const x = toX(i, activeData.length);
                const y = baseY - ((d.outpatient ?? 0) / singleStats.maxVal) * chartH;
                const isHover = hoverSingleIdx === i;
                return (
                  <g key={d.label}>
                    {isHover && (
                      <line
                        x1={x}
                        x2={x}
                        y1={padT}
                        y2={baseY}
                        stroke="var(--ttdk-stroke-strong, #7b828a)"
                        strokeDasharray="3 3"
                      />
                    )}
                    <text
                      x={x}
                      y={baseY + 20}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight={isHover ? "700" : "400"}
                      fill={isHover ? "var(--ttdk-text-icon-primary, #141313)" : "var(--ttdk-text-icon-secondary, #62686f)"}
                    >
                      {d.label}
                    </text>
                    <circle
                      cx={x}
                      cy={y}
                      r={isHover ? 5.5 : 3.5}
                      fill="var(--ttdk-chart-single-data-primary, #3899fe)"
                      stroke="var(--ttdk-bg-card, #ffffff)"
                      strokeWidth={2}
                    />
                    <rect
                      x={x - 24}
                      y={padT}
                      width={48}
                      height={chartH + 16}
                      fill="transparent"
                      className="cursor-pointer"
                      onMouseEnter={() => setHoverSingleIdx(i)}
                    />
                  </g>
                );
              })}

              {hoverSingleIdx !== null && (() => {
                const d = activeData[hoverSingleIdx];
                const x = toX(hoverSingleIdx, activeData.length);
                const y = baseY - ((d.outpatient ?? 0) / singleStats.maxVal) * chartH;
                const boxX = Math.min(Math.max(x - 65, padL), width - 145);
                const boxY = Math.max(y - 54, 6);
                return (
                  <g pointerEvents="none">
                    <rect
                      x={boxX}
                      y={boxY}
                      width={132}
                      height={42}
                      rx={8}
                      fill="var(--ttdk-bg-card, #ffffff)"
                      stroke="var(--ttdk-stroke-subtle, #e4e5e7)"
                    />
                    <text
                      x={boxX + 10}
                      y={boxY + 16}
                      fontSize="11"
                      fill="var(--ttdk-text-icon-secondary, #62686f)"
                    >
                      {d.label}
                    </text>
                    <text
                      x={boxX + 10}
                      y={boxY + 32}
                      fontSize="13"
                      fontWeight="700"
                      fill="var(--ttdk-text-icon-primary, #141313)"
                      style={{ fontVariantNumeric: "tabular-nums" }}
                    >
                      {(d.outpatient ?? 0).toLocaleString("id-ID")} pasien
                    </text>
                  </g>
                );
              })()}
            </svg>
          </div>
        </div>
        <CodeSnippet code={CODE_SINGLE_TREND} lang="tsx" />
      </div>

      {/* Card 2: Multi-Series Comparison + Interactive Legend */}
      <div className="ttdk-card">
        <div className="ttdk-card-head flex-wrap">
          <span className="ttdk-card-title">
            2. Multi-Series Comparison (Maks. 4 Seri, Variasi Garis &amp; Legend Interaktif)
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {[
              { key: "outpatient", label: "Rawat Jalan (Solid)", color: "var(--ttdk-chart-categorical-data-01, #0aa7ff)" },
              { key: "igd", label: "IGD (Dashed)", color: "var(--ttdk-chart-categorical-data-03, #ff5c5c)" },
              { key: "telemed", label: "Telemedisin (Dotted)", color: "var(--ttdk-chart-categorical-data-04, #1bbfca)" },
            ].map((item) => {
              const active = visibleSeries.includes(item.key);
              return (
                <Chip
                  key={item.key}
                  size="sm"
                  selected={active}
                  variant={active ? "primary" : "neutral"}
                  appearance={active ? "soft" : "outline"}
                  label={item.label}
                  onClick={() => toggleSeries(item.key)}
                />
              );
            })}
          </div>
        </div>
        <div className="ttdk-card-body space-y-3">
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 m-0">
            Klik chip legend di atas untuk mengisolasi seri. Warna memakai palet{" "}
            <code>--ttdk-chart-categorical-data-01..04</code> yang dikombinasikan dengan
            gaya garis (solid, dashed, dotted) agar tetap terbaca pada pencetakan monokrom
            maupun pengguna buta warna.
          </p>

          <div className="w-full overflow-x-auto">
            <svg
              viewBox={`0 0 ${width} 245`}
              className="w-full min-w-[540px] h-auto select-none"
              role="img"
              aria-label="Perbandingan tren Rawat Jalan, IGD, dan Telemedisin"
              onMouseLeave={() => setHoverMultiIdx(null)}
            >
              {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
                const val = Math.round(multiMax * ratio);
                const y = baseY - ratio * chartH;
                return (
                  <g key={ratio}>
                    <line
                      x1={padL}
                      x2={width - padR}
                      y1={y}
                      y2={y}
                      stroke="var(--ttdk-stroke-divider, #cacccf)"
                      strokeDasharray={ratio === 0 ? undefined : "4 4"}
                      strokeOpacity={ratio === 0 ? 0.9 : 0.45}
                    />
                    <text
                      x={padL - 10}
                      y={y + 4}
                      textAnchor="end"
                      fontSize="11"
                      fill="var(--ttdk-text-icon-secondary, #62686f)"
                    >
                      {val >= 1000 ? `${(val / 1000).toFixed(1)}rb` : val}
                    </text>
                  </g>
                );
              })}

              {[
                { key: "outpatient", color: "var(--ttdk-chart-categorical-data-01, #0aa7ff)", dash: undefined },
                { key: "telemed", color: "var(--ttdk-chart-categorical-data-04, #1bbfca)", dash: "3 3" },
                { key: "igd", color: "var(--ttdk-chart-categorical-data-03, #ff5c5c)", dash: "7 4" },
              ].map((series) => {
                if (!visibleSeries.includes(series.key)) return null;
                const d = activeData
                  .map((pt, i) => {
                    const v = pt[series.key as keyof TrendPoint] as number;
                    const x = toX(i, activeData.length);
                    const y = baseY - (v / multiMax) * chartH;
                    return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
                  })
                  .join(" ");
                return (
                  <path
                    key={series.key}
                    d={d}
                    fill="none"
                    stroke={series.color}
                    strokeWidth={2.5}
                    strokeDasharray={series.dash}
                    strokeLinecap="round"
                  />
                );
              })}

              {activeData.map((pt, i) => {
                const x = toX(i, activeData.length);
                const isHover = hoverMultiIdx === i;
                return (
                  <g key={pt.label}>
                    {isHover && (
                      <line
                        x1={x}
                        x2={x}
                        y1={padT}
                        y2={baseY}
                        stroke="var(--ttdk-stroke-strong, #7b828a)"
                        strokeDasharray="3 3"
                      />
                    )}
                    <text
                      x={x}
                      y={baseY + 20}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight={isHover ? "700" : "400"}
                      fill="var(--ttdk-text-icon-secondary, #62686f)"
                    >
                      {pt.label}
                    </text>
                    <rect
                      x={x - 24}
                      y={padT}
                      width={48}
                      height={chartH + 16}
                      fill="transparent"
                      className="cursor-pointer"
                      onMouseEnter={() => setHoverMultiIdx(i)}
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          {hoverMultiIdx !== null && (
            <div className="flex flex-wrap items-center gap-4 px-3.5 py-2.5 rounded-lg bg-slate-50 dark:bg-[#1f1e28] border border-slate-200 dark:border-[#2e2d3b] text-xs">
              <span className="font-bold text-slate-900 dark:text-white">
                {activeData[hoverMultiIdx].label}:
              </span>
              {visibleSeries.includes("outpatient") && (
                <span className="flex items-center gap-1.5 tabular-nums">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: "var(--ttdk-chart-categorical-data-01)" }} />
                  Rawat Jalan: <b>{activeData[hoverMultiIdx].outpatient?.toLocaleString("id-ID")}</b>
                </span>
              )}
              {visibleSeries.includes("telemed") && (
                <span className="flex items-center gap-1.5 tabular-nums">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: "var(--ttdk-chart-categorical-data-04)" }} />
                  Telemedisin: <b>{activeData[hoverMultiIdx].telemed?.toLocaleString("id-ID")}</b>
                </span>
              )}
              {visibleSeries.includes("igd") && (
                <span className="flex items-center gap-1.5 tabular-nums">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: "var(--ttdk-chart-categorical-data-03)" }} />
                  IGD: <b>{activeData[hoverMultiIdx].igd?.toLocaleString("id-ID")}</b>
                </span>
              )}
            </div>
          )}
        </div>
        <CodeSnippet code={CODE_MULTI_TREND} lang="tsx" />
      </div>

      {/* Card 3: Empty, Loading Shimmer, & Null Gap Data Handling */}
      <div className="ttdk-card">
        <div className="ttdk-card-head flex-wrap">
          <span className="ttdk-card-title">
            3. Penanganan Kondisi Data (Normal, Gap Data Offline, Loading &amp; Empty)
          </span>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: "normal", label: "Normal" },
                { id: "gap", label: "Gap / Null Data" },
                { id: "loading", label: "Loading Skeleton" },
                { id: "empty", label: "Kosong (Empty)" },
              ] as const
            ).map((st) => (
              <Button
                key={st.id}
                size="sm"
                variant={previewState === st.id ? "primary" : "neutral"}
                appearance={previewState === st.id ? "solid" : "outline"}
                onClick={() => setPreviewState(st.id)}
              >
                {st.label}
              </Button>
            ))}
          </div>
        </div>
        <div className="ttdk-card-body">
          {previewState === "loading" && (
            <div className="h-[220px] rounded-xl border border-slate-200 dark:border-[#2e2d3b] p-5 flex flex-col justify-between bg-slate-50/70 dark:bg-[#1a1922] animate-pulse">
              <div className="h-4 w-48 rounded bg-slate-200 dark:bg-[#2c2b3a]" />
              <div className="h-32 w-full rounded bg-slate-200/70 dark:bg-[#2c2b3a]/60" />
              <div className="flex justify-between">
                {[1, 2, 3, 4, 5].map((n) => (
                  <div key={n} className="h-3 w-12 rounded bg-slate-200 dark:bg-[#2c2b3a]" />
                ))}
              </div>
            </div>
          )}

          {previewState === "empty" && (
            <div className="h-[220px] rounded-xl border border-dashed border-slate-300 dark:border-[#383748] flex flex-col items-center justify-center text-center px-6 gap-2">
              <p className="text-sm font-semibold text-slate-800 dark:text-white m-0">
                Belum ada data deret waktu pada rentang filter ini
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 m-0 max-w-md">
                Coba perluas rentang tanggal atau reset pilihan fasilitas kesehatan agar grafik
                tren dapat dirender.
              </p>
              <Button size="sm" variant="primary" appearance="outline" onClick={() => setPreviewState("normal")}>
                Pulihkan Contoh Data
              </Button>
            </div>
          )}

          {(previewState === "normal" || previewState === "gap") && (
            <div className="space-y-2">
              {previewState === "gap" && (
                <p className="text-xs text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 rounded-lg px-3 py-2 m-0">
                  Pedoman Gap Data: tanggal 29–30 Nov memiliki nilai <code>null</code> (offline),
                  sehingga garis terputus dan dijembatani garis putus-putus tanpa jatuh ke angka 0.
                </p>
              )}
              <svg viewBox={`0 0 ${width} 230`} className="w-full h-auto">
                {[0, 0.5, 1].map((r) => {
                  const y = baseY - r * chartH;
                  return (
                    <line
                      key={r}
                      x1={padL}
                      x2={width - padR}
                      y1={y}
                      y2={y}
                      stroke="var(--ttdk-stroke-divider, #cacccf)"
                      strokeDasharray={r === 0 ? undefined : "4 4"}
                      strokeOpacity={0.5}
                    />
                  );
                })}
                {gapBridges.map((b, i) => (
                  <line
                    key={i}
                    x1={b.x1}
                    y1={b.y1}
                    x2={b.x2}
                    y2={b.y2}
                    stroke="var(--ttdk-text-icon-disabled, #969ba2)"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                  />
                ))}
                {stateSegments.map((s, idx) => (
                  <path
                    key={idx}
                    d={s.path}
                    fill="none"
                    stroke="var(--ttdk-chart-single-data-primary, #3899fe)"
                    strokeWidth={2.5}
                  />
                ))}
                {stateData.map((row, idx) => {
                  const x = toX(idx, stateData.length);
                  return (
                    <g key={row.label}>
                      <text
                        x={x}
                        y={baseY + 18}
                        textAnchor="middle"
                        fontSize="11"
                        fill="var(--ttdk-text-icon-secondary, #62686f)"
                      >
                        {row.label}
                      </text>
                      {row.outpatient !== null && (
                        <circle
                          cx={x}
                          cy={baseY - (row.outpatient / 4500) * chartH}
                          r={4}
                          fill="var(--ttdk-chart-single-data-primary, #3899fe)"
                        />
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>
          )}
        </div>
        <CodeSnippet
          code={`// Penanganan null gap pada chart time-series: jangan ubah null menjadi 0
// Chart library (Recharts/ECharts): set connectNulls={false} + tampilkan Empty State bila data.length === 0.`}
          lang="tsx"
        />
      </div>
    </DashboardDocLayout>
  );
}

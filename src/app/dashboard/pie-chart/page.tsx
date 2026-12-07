"use client";

import React, { useMemo, useState } from "react";
import Button from "@ttdk-design-system/library-react/web/button";
import "@ttdk-design-system/library-react/web/button/button.css";
import Badge from "@ttdk-design-system/library-react/web/badge";
import "@ttdk-design-system/library-react/web/badge/badge.css";
import Tabs from "@ttdk-design-system/library-react/web/tabs";
import "@ttdk-design-system/library-react/web/tabs/tabs.css";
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

interface SliceItem {
  id: string;
  label: string;
  value: number;
  color: string;
}

const PENJAMIN_DATA: SliceItem[] = [
  { id: "bpjs", label: "BPJS Kesehatan / JKN", value: 7840, color: "var(--ttdk-chart-categorical-data-01, #0aa7ff)" },
  { id: "umum", label: "Pasien Umum / Mandiri", value: 2380, color: "var(--ttdk-chart-categorical-data-04, #1bbfca)" },
  { id: "swasta", label: "Asuransi Swasta", value: 1190, color: "var(--ttdk-chart-categorical-data-02, #8770ff)" },
  { id: "corp", label: "Jaminan Perusahaan", value: 690, color: "var(--ttdk-chart-categorical-data-06, #ffcc14)" },
  { id: "other", label: "Lainnya (3 program)", value: 380, color: "var(--ttdk-color-neutral-300, #b1b5b9)" },
];

const TOO_MANY_CATEGORIES = [
  { label: "Poli Umum", value: 3200, color: "var(--ttdk-chart-categorical-data-01, #0aa7ff)" },
  { label: "Poli Gigi", value: 1850, color: "var(--ttdk-chart-categorical-data-02, #8770ff)" },
  { label: "Poli Anak", value: 1420, color: "var(--ttdk-chart-categorical-data-03, #ff5c5c)" },
  { label: "Penyakit Dalam", value: 1180, color: "var(--ttdk-chart-categorical-data-04, #1bbfca)" },
  { label: "Kandungan", value: 940, color: "var(--ttdk-chart-categorical-data-05, #ff6a38)" },
  { label: "Jantung", value: 620, color: "var(--ttdk-chart-categorical-data-06, #ffcc14)" },
  { label: "Saraf", value: 490, color: "var(--ttdk-chart-categorical-data-07, #0968f6)" },
  { label: "Kulit & Kelamin", value: 310, color: "var(--ttdk-chart-categorical-data-08, #f155a0)" },
  { label: "Lainnya", value: 240, color: "var(--ttdk-color-neutral-300, #b1b5b9)" },
];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function buildArcPath(
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  startAngle: number,
  endAngle: number
) {
  const startOuter = polarToCartesian(cx, cy, outerR, endAngle);
  const endOuter = polarToCartesian(cx, cy, outerR, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? "0" : "1";

  if (innerR <= 0) {
    return [
      `M ${cx} ${cy}`,
      `L ${endOuter.x.toFixed(2)} ${endOuter.y.toFixed(2)}`,
      `A ${outerR} ${outerR} 0 ${largeArc} 1 ${startOuter.x.toFixed(2)} ${startOuter.y.toFixed(2)}`,
      "Z",
    ].join(" ");
  }

  const startInner = polarToCartesian(cx, cy, innerR, endAngle);
  const endInner = polarToCartesian(cx, cy, innerR, startAngle);
  return [
    `M ${startOuter.x.toFixed(2)} ${startOuter.y.toFixed(2)}`,
    `A ${outerR} ${outerR} 0 ${largeArc} 0 ${endOuter.x.toFixed(2)} ${endOuter.y.toFixed(2)}`,
    `L ${endInner.x.toFixed(2)} ${endInner.y.toFixed(2)}`,
    `A ${innerR} ${innerR} 0 ${largeArc} 1 ${startInner.x.toFixed(2)} ${startInner.y.toFixed(2)}`,
    "Z",
  ].join(" ");
}

const CODE_DONUT = `// Pedoman Donut Chart TTDK (Maks. 5 Segmen + Metrik KPI di Tengah + Legend Tabular)
const CATEGORICAL_COLORS = [
  "var(--ttdk-chart-categorical-data-01)",
  "var(--ttdk-chart-categorical-data-04)",
  "var(--ttdk-chart-categorical-data-02)",
  "var(--ttdk-chart-categorical-data-06)",
  "var(--ttdk-color-neutral-300)", // Kategori "Lainnya" selalu di akhir
];

// Aturan Wajib:
// 1. Urutkan irisan terbesar -> terkecil searah jarum jam mulai jam 12:00 (kecuali 'Lainnya' selalu terakhir).
// 2. Gunakan proporsi Donut (innerRadius = 60% outerRadius) untuk menampilkan total atau segmen yang di-hover.`;

const TOKEN_ROWS: DashboardTokenRow[] = [
  {
    token: "--ttdk-chart-categorical-data-01..05",
    role: "Segmen kategori berurutan",
    swatch: "var(--ttdk-chart-categorical-data-01, #0aa7ff)",
    usage: "Berikan maksimal 4–5 warna kategori utama agar antar irisan kontras dan tidak membingungkan.",
  },
  {
    token: "--ttdk-color-neutral-300",
    role: "Kategori agregasi 'Lainnya'",
    swatch: "#b1b5b9",
    usage: "Semua kategori kecil (< 5%) digabung menjadi satu segmen netral di posisi akhir.",
  },
  {
    token: "--ttdk-bg-card",
    role: "Pemisah antar irisan (stroke gap 2px)",
    swatch: "var(--ttdk-bg-card, #ffffff)",
    usage: "Berikan garis tepi 2px mengikuti warna background kartu agar batas irisan rapi di Light & Dark mode.",
  },
];

const SPEC_CARDS: DashboardRuleCard[] = [
  {
    title: "Batas Segmen & Pengurutan",
    badge: "Maks. 5 Segmen",
    items: [
      "Tampilkan maksimal 5 segmen (4 kategori terbesar + 1 segmen 'Lainnya' untuk irisan < 5%).",
      "Urutkan dari nilai terbesar ke terkecil searah jarum jam mulai tepat di posisi pukul 12:00.",
      "Kategori 'Lainnya' selalu berada paling akhir sebelum kembali ke pukul 12:00.",
    ],
  },
  {
    title: "Donut Ring & Center Callout",
    badge: "Standar Proporsi",
    items: [
      "Utamakan bentuk Donut dibandingkan Pie penuh karena lubang tengah menyediakan ruang KPI Total atau ringkasan item aktif.",
      "Rasio tebal cincin optimal 35%–45% dari jari-jari luar (misal innerRadius = 60, outerRadius = 100).",
    ],
  },
  {
    title: "Legend Tabular & Hover Sync",
    badge: "Bacaan Presisi",
    items: [
      "Jangan menempelkan banyak teks miring atau garis panah berdesakan di luar irisan kecil.",
      "Letakkan legend di samping kanan (desktop) atau di bawah (mobile) berbentuk daftar rapi dengan kolom: Warna, Label, Jumlah, dan Persentase (%).",
    ],
  },
  {
    title: "Kapan Beralih ke Bar Chart",
    badge: "Alternatif Wajib",
    items: [
      "Ganti Pie/Donut dengan Horizontal Bar Chart jika jumlah kategori > 5, atau jika selisih antar kategori tipis (misal 24% vs 26%), atau jika perlu membandingkan dua periode.",
    ],
  },
];

const DO_DONT_ITEMS: DoDontItem[] = [
  {
    doText: "Gabungkan kategori berekor panjang (< 5%) menjadi 'Lainnya' atau beralih ke Horizontal Bar Chart terurut.",
    dontText: "Menampilkan 8–15 irisan tipis dalam satu lingkaran sehingga label saling menabrak dan warna berulang.",
  },
  {
    doText: "Pastikan total seluruh segmen benar-benar merepresentasikan 100% dari keseluruhan dataset.",
    dontText: "Memakai Pie/Donut Chart untuk kategori multi-pilih (multiple choice) yang totalnya melebihi 100%.",
  },
  {
    doText: "Gunakan rendering 2D datar dengan gap tepi 2px yang bersih.",
    dontText: "Menggunakan efek kemiringan 3D (tilted 3D pie) karena membesarkan luas irisan di bagian depan secara palsu.",
  },
  {
    doText: "Tampilkan angka persentase dan nilai absolut berdampingan pada legend tabular menggunakan tabular-nums.",
    dontText: "Hanya menampilkan persentase tanpa tahu total populasi atau hanya menampilkan angka mentah.",
  },
];

const A11Y_NOTES = [
  "Setiap segmen dapat di-hover maupun diklik dari daftar legend agar pengguna tidak harus membidik irisan sempit dengan mouse.",
  "Sertakan role='img' beserta aria-label komposisi total serta pastikan kontras antara warna segmen yang berdekatan atau stroke pemisah tetap jelas.",
];

export default function PieChartGuidelinePage() {
  const [shape, setShape] = useState<"donut" | "pie">("donut");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [compareMode, setCompareMode] = useState<"bad" | "good">("good");

  const total = useMemo(
    () => PENJAMIN_DATA.reduce((sum, item) => sum + item.value, 0),
    []
  );

  const slices = useMemo(() => {
    let cursor = 0;
    return PENJAMIN_DATA.map((item) => {
      const pct = (item.value / total) * 100;
      const sweep = (item.value / total) * 360;
      const start = cursor;
      const end = cursor + sweep;
      cursor = end;
      return { ...item, pct, start, end };
    });
  }, [total]);

  const activeSlice = slices.find((s) => s.id === hoveredId) ?? null;

  return (
    <DashboardDocLayout
      title="Dashboard: Pie Chart"
      desc="Pedoman penyajian grafik komposisi proporsional (Donut & Pie Chart) SATUSEHAT: batas 5 segmen, urutan searah jarum jam, legend tabular, serta kriteria beralih ke Bar Chart."
      patternTag="--ttdk-chart-categorical-data-* · Maks. 5 Segmen + Lainnya"
      recommendedLib="Donut / Pie SVG + Horizontal Bar Fallback"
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
      {/* Card 1: Donut / Pie Interactive + Tabular Legend */}
      <div className="ttdk-card">
        <div className="ttdk-card-head flex-wrap">
          <span className="ttdk-card-title">
            1. Donut Chart Komposisi Penjamin Pasien (Maks. 5 Segmen + Legend Tabular)
          </span>
          <Tabs
            variant="pills"
            size="sm"
            value={shape}
            onChange={(v) => setShape(v as "donut" | "pie")}
            items={[
              { label: "Donut (Disarankan)", value: "donut" },
              { label: "Pie Solid", value: "pie" },
            ]}
          />
        </div>
        <div className="ttdk-card-body">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="flex items-center justify-center">
              <svg
                viewBox="0 0 240 240"
                className="w-56 h-56 select-none"
                role="img"
                aria-label="Komposisi metode penjaminan pasien SATUSEHAT"
              >
                {slices.map((s) => {
                  const isActive = hoveredId === s.id;
                  const outer = isActive ? 104 : 98;
                  const inner = shape === "donut" ? 60 : 0;
                  return (
                    <path
                      key={s.id}
                      d={buildArcPath(120, 120, outer, inner, s.start, s.end)}
                      fill={s.color}
                      stroke="var(--ttdk-bg-card, #ffffff)"
                      strokeWidth={2}
                      opacity={hoveredId && !isActive ? 0.55 : 1}
                      className="transition-all duration-150 cursor-pointer"
                      onMouseEnter={() => setHoveredId(s.id)}
                      onMouseLeave={() => setHoveredId(null)}
                    />
                  );
                })}
                {shape === "donut" && (
                  <g style={{ pointerEvents: "none" }}>
                    <text
                      x={120}
                      y={114}
                      textAnchor="middle"
                      fontSize="11"
                      fill="var(--ttdk-text-icon-secondary, #62686f)"
                    >
                      {activeSlice ? activeSlice.label.split(" ")[0] : "Total Kunjungan"}
                    </text>
                    <text
                      x={120}
                      y={135}
                      textAnchor="middle"
                      fontSize="18"
                      fontWeight="800"
                      fill="var(--ttdk-text-icon-primary, #141313)"
                      style={{ fontVariantNumeric: "tabular-nums" }}
                    >
                      {(activeSlice ? activeSlice.value : total).toLocaleString("id-ID")}
                    </text>
                    {activeSlice && (
                      <text
                        x={120}
                        y={151}
                        textAnchor="middle"
                        fontSize="11"
                        fontWeight="600"
                        fill="#0d9488"
                      >
                        {activeSlice.pct.toFixed(1)}%
                      </text>
                    )}
                  </g>
                )}
              </svg>
            </div>

            <div className="space-y-2">
              {slices.map((s) => {
                const isActive = hoveredId === s.id;
                return (
                  <div
                    key={s.id}
                    onMouseEnter={() => setHoveredId(s.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className={`flex items-center justify-between gap-3 px-3 py-2 rounded-lg border transition-colors cursor-pointer ${
                      isActive
                        ? "border-teal-500 bg-teal-50/50 dark:bg-teal-950/30"
                        : "border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#18171e]"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-3 h-3 rounded-sm shrink-0"
                        style={{ background: s.color }}
                      />
                      <span className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-100 truncate">
                        {s.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 shrink-0 tabular-nums text-xs sm:text-sm">
                      <span className="font-bold text-slate-900 dark:text-white">
                        {s.value.toLocaleString("id-ID")}
                      </span>
                      <Badge size="sm" variant="neutral" label={`${s.pct.toFixed(1)}%`} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <CodeSnippet code={CODE_DONUT} lang="tsx" />
      </div>

      {/* Card 2: Anti-pattern vs Horizontal Bar Replacement */}
      <div className="ttdk-card">
        <div className="ttdk-card-head flex-wrap">
          <span className="ttdk-card-title">
            2. Penanganan Kategori &gt; 5 Segmen (Pie Padat vs Horizontal Bar Terurut)
          </span>
          <div className="flex gap-1.5">
            <Button
              size="sm"
              variant={compareMode === "good" ? "primary" : "neutral"}
              appearance={compareMode === "good" ? "solid" : "outline"}
              onClick={() => setCompareMode("good")}
            >
              Rekomendasi: Horizontal Bar
            </Button>
            <Button
              size="sm"
              variant={compareMode === "bad" ? "danger" : "neutral"}
              appearance={compareMode === "bad" ? "solid" : "outline"}
              onClick={() => setCompareMode("bad")}
            >
              Hindari: 9 Irisan Sempit
            </Button>
          </div>
        </div>
        <div className="ttdk-card-body space-y-4">
          {compareMode === "bad" ? (
            <div className="p-4 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/40 dark:bg-rose-950/20 flex flex-col sm:flex-row items-center gap-6">
              <svg viewBox="0 0 200 200" className="w-40 h-40 shrink-0">
                {(() => {
                  const sum = TOO_MANY_CATEGORIES.reduce((a, b) => a + b.value, 0);
                  let cur = 0;
                  return TOO_MANY_CATEGORIES.map((c) => {
                    const sw = (c.value / sum) * 360;
                    const path = buildArcPath(100, 100, 88, 0, cur, cur + sw);
                    cur += sw;
                    return (
                      <path
                        key={c.label}
                        d={path}
                        fill={c.color}
                        stroke="var(--ttdk-bg-card, #ffffff)"
                        strokeWidth={1.5}
                      />
                    );
                  });
                })()}
              </svg>
              <div className="space-y-1.5 text-xs sm:text-sm">
                <Badge size="sm" variant="danger" label="Anti-Pattern (> 5 Segmen)" />
                <p className="font-bold text-slate-900 dark:text-white m-0 pt-1">
                  9 Kategori Dipaksakan dalam Pie Chart
                </p>
                <p className="text-slate-600 dark:text-slate-300 m-0 leading-relaxed">
                  Irisan Poli Jantung, Saraf, Kulit, dan Lainnya menjadi terlalu sempit sehingga
                  sulit dibandingkan secara visual tanpa membaca legend berulang kali.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <Badge size="sm" variant="success" label="Rekomendasi TTDK untuk 6+ Kategori" />
                <span className="text-xs text-slate-500">Diurutkan terbesar ke terkecil</span>
              </div>
              {TOO_MANY_CATEGORIES.map((cat) => {
                const maxVal = TOO_MANY_CATEGORIES[0].value;
                const pctBar = (cat.value / maxVal) * 100;
                return (
                  <div key={cat.label} className="grid grid-cols-[135px_1fr_70px] items-center gap-3 text-xs">
                    <span className="font-medium text-slate-700 dark:text-slate-200 truncate">
                      {cat.label}
                    </span>
                    <div className="h-5 rounded-md bg-slate-100 dark:bg-[#23222e] overflow-hidden">
                      <div
                        className="h-full rounded-md transition-all"
                        style={{
                          width: `${pctBar}%`,
                          background: "var(--ttdk-chart-single-data-primary, #3899fe)",
                        }}
                      />
                    </div>
                    <span className="text-right font-bold tabular-nums text-slate-900 dark:text-white">
                      {cat.value.toLocaleString("id-ID")}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
        <CodeSnippet
          code={`// Kaidah Pemilihan Visualisasi Komposisi:
// - items.length <= 5 -> Donut Chart terurut searah jarum jam
// - items.length > 5  -> Kelompokkan menjadi top-4 + 'Lainnya' ATAU gunakan Horizontal Bar Chart`}
          lang="tsx"
        />
      </div>
    </DashboardDocLayout>
  );
}

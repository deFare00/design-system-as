export type SpasialMetricKey = "kasus" | "alert" | "klb" | "cfr" | "kematian" | "chg_minggu";

export type PointStatusKey = "klb" | "verif" | "alert" | "rumor" | "lapor" | "discarded";

export type BaseMapMode = "light" | "osm" | "satellite" | "none";

export interface SpasialMetricMeta {
  key: SpasialMetricKey;
  label: string;
  shortLabel: string;
  unit: string;
}

export interface ChoroClassBin {
  label: string;
  color: string;
  min?: number;
  max?: number;
  exact?: number;
}

export interface ProvinceGeoShape {
  name: string;
  d: string;
}

export interface IndonesiaGeoMapPayload {
  viewport: { width: number; height: number };
  bounds: { min_lon: number; max_lon: number; min_lat: -12; max_lat: 8.5 };
  provinces: ProvinceGeoShape[];
}

export interface ProvinceEpidStat {
  code: string;
  name: string;
  regionGroup: string;
  centerLon: number;
  centerLat: number;
  // Array of 5 snapshot checkpoints across M01..M49 ([M10, M20, M30, M40, M49])
  weeklyKasus: [number, number, number, number, number];
  weeklyAlert: [number, number, number, number, number];
  weeklyKlb: [number, number, number, number, number];
  weeklyDeaths: [number, number, number, number, number];
  baselinePrevKasus: number;
  hasMissingData?: boolean;
}

export interface ReportingUnitPoint {
  id: string;
  unit: string;
  kabkota: string;
  provinsi: string;
  provCode: string;
  src: "ibs" | "ebs";
  status: PointStatusKey;
  lokasi: "u" | "c"; // 'u' = koordinat fasyankes persisi, 'c' = perkiraan pusat kab/kota
  late24h: boolean; // rn > r (>24 jam)
  lon: number;
  lat: number;
  signalWeight: number; // Bobot klaster sinyal tahunan M01-M49 (memicu label seperti 1.4rb, 5.2rb, dst.)
  weeklyKasus: [number, number, number, number, number];
}

export const SKDR_OVERVIEW_METRICS: SpasialMetricMeta[] = [
  { key: "kasus", label: "Kasus", shortLabel: "Kasus", unit: "kasus" },
  { key: "alert", label: "Alert / Sinyal", shortLabel: "Alert / Sinyal", unit: "sinyal" },
  { key: "klb", label: "KLB", shortLabel: "KLB", unit: "KLB" },
  { key: "cfr", label: "CFR (%)", shortLabel: "CFR (%)", unit: "%" },
  { key: "kematian", label: "Kematian", shortLabel: "Kematian", unit: "meninggal" },
];

export const SKDR_PLAYBACK_WEEKS = [
  { idx: 0, label: "M01–M10/26", snap: 0 },
  { idx: 1, label: "M11–M20/26", snap: 1 },
  { idx: 2, label: "M21–M30/26", snap: 2 },
  { idx: 3, label: "M31–M40/26", snap: 3 },
  { idx: 4, label: "M41–M49/26", snap: 4 },
] as const;

// Official SKDR PR 018 / PR 044 5-Class Teal Quantile Palette + No Data Neutral
export const SKDR_CHORO_PALETTE = {
  zeroColor: "#E3ECEA",
  colors: ["#B9DDD6", "#7CC4B8", "#3A9E90", "#0F6E64"] as const,
  naColor: "#e5e7eb",
};

export const CFR_CLASSES: ChoroClassBin[] = [
  { label: "0%", color: "#E3ECEA", exact: 0 },
  { label: ">0–1%", color: "#fde68a", min: 0.0001, max: 1 },
  { label: ">1–5%", color: "#f59e0b", min: 1.0001, max: 5 },
  { label: ">5–10%", color: "#dc2626", min: 5.0001, max: 10 },
  { label: ">10%", color: "#7f1d1d", min: 10.0001 },
];

export const CHG_CLASSES: ChoroClassBin[] = [
  { label: "Turun ≥50%", color: "#1d4ed8", max: -50 },
  { label: "Turun 10–50%", color: "#93c5fd", min: -49.999, max: -10.001 },
  { label: "Stabil (±10%)", color: "#f1f5f9", min: -10, max: 10 },
  { label: "Naik 10–50%", color: "#fca5a5", min: 10.001, max: 49.999 },
  { label: "Naik ≥50%", color: "#dc2626", min: 50 },
];

export const POINT_STATUS_META: Record<
  PointStatusKey,
  { label: string; color: string; severityOrder: number }
> = {
  klb: { label: "KLB Terkonfirmasi", color: "#dc2626", severityOrder: 0 },
  verif: { label: "Alert Terverifikasi", color: "#ea580c", severityOrder: 1 },
  alert: { label: "Alert Aktif", color: "#f59e0b", severityOrder: 2 },
  rumor: { label: "Rumor / Media", color: "#2563eb", severityOrder: 3 },
  lapor: { label: "Laporan Rutin", color: "#0f766e", severityOrder: 4 },
  discarded: { label: "Ditutup / Non-KLB", color: "#94a3b8", severityOrder: 5 },
};

export function nf(value: number): string {
  return new Intl.NumberFormat("id-ID").format(Math.round(value));
}

export function fmtRb(value: number): string {
  if (value > 999) {
    return `${(Math.round(value / 100) / 10).toString()}rb`;
  }
  return String(Math.round(value));
}

export function fmtPct(value: number, signed = false): string {
  const rounded = Number.isFinite(value) ? value.toFixed(1).replace(".", ",") : "0,0";
  if (signed && value > 0) return `+${rounded}%`;
  return `${rounded}%`;
}

export function buildChoroClasses(
  values: (number | null | undefined)[],
  metric: SpasialMetricKey
): ChoroClassBin[] {
  if (metric === "cfr") return CFR_CLASSES;
  if (metric === "chg_minggu") return CHG_CLASSES;

  const valid = values.filter((v): v is number => v !== null && v !== undefined && Number.isFinite(v));
  const pos = valid.filter((v) => v > 0).sort((a, b) => a - b);
  const hasZero = valid.some((v) => v === 0);

  if (pos.length === 0) {
    return [{ label: "0", color: SKDR_CHORO_PALETTE.zeroColor, exact: 0 }];
  }

  const quantileAt = (q: number) => pos[Math.min(pos.length - 1, Math.floor(q * (pos.length - 1)))];
  const rawCuts = [Math.round(quantileAt(0.25)), Math.round(quantileAt(0.5)), Math.round(quantileAt(0.75))];
  const uniqueCuts = Array.from(new Set(rawCuts)).filter((c) => c > 0);

  const bins: ChoroClassBin[] = [];
  if (hasZero || metric === "klb" || metric === "kematian") {
    bins.push({ label: "0", color: SKDR_CHORO_PALETTE.zeroColor, exact: 0 });
  }

  let prev = 0;
  const { colors } = SKDR_CHORO_PALETTE;
  for (let i = 0; i <= uniqueCuts.length; i++) {
    const upper = i < uniqueCuts.length ? uniqueCuts[i] : undefined;
    const lower = prev === 0 ? 1 : prev + 1;
    if (upper !== undefined && upper < lower) continue;

    const colorIdx = Math.min(colors.length - 1, i);
    const label =
      upper === undefined
        ? `≥ ${nf(lower)}`
        : lower === upper
        ? nf(lower)
        : `${nf(lower)}–${nf(upper)}`;
    bins.push({
      label,
      color: colors[colorIdx],
      min: lower,
      max: upper,
    });
    if (upper !== undefined) prev = upper;
  }

  return bins;
}

export function classOfValue(
  value: number | null | undefined,
  bins: ChoroClassBin[],
  metric: SpasialMetricKey
): ChoroClassBin {
  if (value === null || value === undefined || !Number.isFinite(value)) {
    return { label: "Tidak ada data", color: SKDR_CHORO_PALETTE.naColor };
  }

  if (metric === "chg_minggu") {
    for (const b of bins) {
      const okMin = b.min === undefined || value >= b.min;
      const okMax = b.max === undefined || value <= b.max;
      if (okMin && okMax) return b;
    }
    return bins[bins.length - 1];
  }

  for (const b of bins) {
    if (b.exact !== undefined && value === b.exact) return b;
    const okMin = b.min === undefined || value >= b.min;
    const okMax = b.max === undefined || value <= b.max;
    if (b.exact === undefined && okMin && okMax) return b;
  }

  return bins[bins.length - 1] ?? { label: "0", color: SKDR_CHORO_PALETTE.zeroColor };
}

export function getProvinceMetricValue(
  stat: ProvinceEpidStat,
  metric: SpasialMetricKey,
  weekIdx: number
): number | null {
  if (stat.hasMissingData) return null;
  const idx = weekIdx < 0 ? 4 : Math.max(0, Math.min(4, weekIdx));
  const kasus =
    weekIdx < 0 ? stat.weeklyKasus.reduce((s, n) => s + n, 0) : stat.weeklyKasus[idx];
  const alert =
    weekIdx < 0 ? stat.weeklyAlert.reduce((s, n) => s + n, 0) : stat.weeklyAlert[idx];
  const klb =
    weekIdx < 0 ? stat.weeklyKlb.reduce((s, n) => s + n, 0) : stat.weeklyKlb[idx];
  const deaths =
    weekIdx < 0 ? stat.weeklyDeaths.reduce((s, n) => s + n, 0) : stat.weeklyDeaths[idx];

  switch (metric) {
    case "kasus":
      return kasus;
    case "alert":
      return alert;
    case "klb":
      return klb;
    case "kematian":
      return deaths;
    case "cfr":
      return kasus > 0 ? (deaths / kasus) * 100 : 0;
    case "chg_minggu": {
      const prev = idx > 0 ? stat.weeklyKasus[idx - 1] : stat.baselinePrevKasus;
      const cur = stat.weeklyKasus[idx];
      if (prev <= 0) return cur > 0 ? 100 : 0;
      return ((cur - prev) / prev) * 100;
    }
  }
}

// 38 provinsi resmi Indonesia sesuai urutan & properties indonesia-38-provinces.geojson
export const PROVINCE_EPID_STATS: ProvinceEpidStat[] = [
  { code: "11", name: "Aceh", regionGroup: "Sumatera", centerLon: 96.9119, centerLat: 4.2258, weeklyKasus: [142, 168, 195, 213, 241], weeklyAlert: [14, 18, 22, 26, 29], weeklyKlb: [1, 1, 2, 2, 2], weeklyDeaths: [1, 1, 2, 2, 3], baselinePrevKasus: 130 },
  { code: "12", name: "Sumatera Utara", regionGroup: "Sumatera", centerLon: 99.0581, centerLat: 2.1885, weeklyKasus: [318, 362, 416, 468, 529], weeklyAlert: [28, 31, 39, 44, 52], weeklyKlb: [2, 2, 3, 3, 4], weeklyDeaths: [3, 4, 4, 5, 7], baselinePrevKasus: 295 },
  { code: "13", name: "Sumatera Barat", regionGroup: "Sumatera", centerLon: 100.4655, centerLat: -0.8484, weeklyKasus: [114, 129, 141, 158, 164], weeklyAlert: [11, 14, 15, 17, 19], weeklyKlb: [0, 1, 1, 1, 1], weeklyDeaths: [1, 1, 1, 2, 1], baselinePrevKasus: 110 },
  { code: "14", name: "Riau", regionGroup: "Sumatera", centerLon: 101.815, centerLat: 0.5087, weeklyKasus: [162, 190, 218, 245, 272], weeklyAlert: [15, 19, 24, 27, 30], weeklyKlb: [1, 1, 2, 2, 2], weeklyDeaths: [1, 2, 2, 3, 3], baselinePrevKasus: 150 },
  { code: "21", name: "Kepulauan Riau", regionGroup: "Sumatera", centerLon: 105.4079, centerLat: 1.4829, weeklyKasus: [49, 58, 64, 71, 82], weeklyAlert: [4, 5, 6, 7, 8], weeklyKlb: [0, 0, 1, 1, 1], weeklyDeaths: [0, 0, 1, 1, 1], baselinePrevKasus: 46 },
  { code: "15", name: "Jambi", regionGroup: "Sumatera", centerLon: 102.7159, centerLat: -1.6988, weeklyKasus: [89, 101, 114, 120, 127], weeklyAlert: [8, 9, 10, 12, 13], weeklyKlb: [0, 0, 1, 1, 1], weeklyDeaths: [0, 1, 1, 1, 1], baselinePrevKasus: 84 },
  { code: "16", name: "Sumatera Selatan", regionGroup: "Sumatera", centerLon: 104.1703, centerLat: -3.2127, weeklyKasus: [238, 274, 306, 344, 389], weeklyAlert: [21, 25, 28, 32, 37], weeklyKlb: [1, 2, 2, 3, 3], weeklyDeaths: [2, 3, 3, 4, 5], baselinePrevKasus: 224 },
  { code: "19", name: "Kepulauan Bangka Belitung", regionGroup: "Sumatera", centerLon: 106.5557, centerLat: -2.4498, weeklyKasus: [34, 42, 45, 51, 57], weeklyAlert: [3, 4, 4, 5, 6], weeklyKlb: [0, 0, 0, 1, 1], weeklyDeaths: [0, 0, 0, 1, 1], baselinePrevKasus: 32 },
  { code: "17", name: "Bengkulu", regionGroup: "Sumatera", centerLon: 102.3425, centerLat: -3.5563, weeklyKasus: [46, 54, 62, 68, 74], weeklyAlert: [4, 5, 6, 7, 8], weeklyKlb: [0, 0, 0, 0, 1], weeklyDeaths: [0, 0, 1, 1, 1], baselinePrevKasus: 44 },
  { code: "18", name: "Lampung", regionGroup: "Sumatera", centerLon: 105.0216, centerLat: -4.9173, weeklyKasus: [198, 226, 252, 281, 314], weeklyAlert: [18, 21, 24, 28, 32], weeklyKlb: [1, 1, 2, 2, 2], weeklyDeaths: [2, 2, 3, 3, 4], baselinePrevKasus: 184 },
  { code: "31", name: "DKI Jakarta", regionGroup: "Jawa", centerLon: 106.8359, centerLat: -6.2022, weeklyKasus: [544, 610, 698, 786, 892], weeklyAlert: [54, 61, 69, 79, 92], weeklyKlb: [3, 4, 5, 5, 6], weeklyDeaths: [5, 6, 7, 8, 9], baselinePrevKasus: 510 },
  { code: "36", name: "Banten", regionGroup: "Jawa", centerLon: 106.109, centerLat: -6.4561, weeklyKasus: [292, 334, 378, 414, 459], weeklyAlert: [27, 31, 35, 41, 46], weeklyKlb: [2, 2, 3, 3, 4], weeklyDeaths: [3, 3, 4, 5, 5], baselinePrevKasus: 276 },
  { code: "32", name: "Jawa Barat", regionGroup: "Jawa", centerLon: 107.6033, centerLat: -6.9206, weeklyKasus: [764, 868, 976, 1088, 1214], weeklyAlert: [74, 86, 98, 112, 128], weeklyKlb: [5, 6, 7, 8, 9], weeklyDeaths: [8, 9, 10, 12, 14], baselinePrevKasus: 718 },
  { code: "33", name: "Jawa Tengah", regionGroup: "Jawa", centerLon: 110.2015, centerLat: -7.2594, weeklyKasus: [516, 582, 641, 715, 788], weeklyAlert: [48, 55, 62, 70, 79], weeklyKlb: [3, 4, 4, 5, 6], weeklyDeaths: [5, 6, 7, 8, 9], baselinePrevKasus: 495 },
  { code: "34", name: "Daerah Istimewa Yogyakarta", regionGroup: "Jawa", centerLon: 110.4456, centerLat: -7.8949, weeklyKasus: [118, 134, 141, 156, 172], weeklyAlert: [11, 13, 14, 16, 18], weeklyKlb: [0, 1, 1, 1, 2], weeklyDeaths: [1, 1, 1, 2, 2], baselinePrevKasus: 112 },
  { code: "35", name: "Jawa Timur", regionGroup: "Jawa", centerLon: 112.7322, centerLat: -7.7194, weeklyKasus: [638, 715, 804, 892, 996], weeklyAlert: [58, 67, 76, 88, 98], weeklyKlb: [4, 5, 5, 6, 7], weeklyDeaths: [6, 7, 9, 10, 12], baselinePrevKasus: 602 },
  { code: "51", name: "Bali", regionGroup: "Bali & Nusra", centerLon: 115.1317, centerLat: -8.3697, weeklyKasus: [138, 156, 177, 194, 213], weeklyAlert: [14, 16, 18, 21, 24], weeklyKlb: [1, 1, 2, 2, 2], weeklyDeaths: [1, 1, 2, 2, 3], baselinePrevKasus: 129 },
  { code: "52", name: "Nusa Tenggara Barat", regionGroup: "Bali & Nusra", centerLon: 117.5076, centerLat: -8.6066, weeklyKasus: [96, 112, 129, 144, 162], weeklyAlert: [9, 11, 13, 15, 17], weeklyKlb: [0, 1, 1, 2, 2], weeklyDeaths: [1, 1, 2, 2, 3], baselinePrevKasus: 90 },
  { code: "53", name: "Nusa Tenggara Timur", regionGroup: "Bali & Nusra", centerLon: 122.1821, centerLat: -9.2604, weeklyKasus: [111, 128, 149, 168, 186], weeklyAlert: [10, 12, 15, 18, 21], weeklyKlb: [1, 1, 2, 3, 3], weeklyDeaths: [2, 3, 4, 5, 6], baselinePrevKasus: 105 },
  { code: "61", name: "Kalimantan Barat", regionGroup: "Kalimantan", centerLon: 111.1208, centerLat: -0.0865, weeklyKasus: [104, 118, 131, 147, 166], weeklyAlert: [9, 11, 13, 15, 17], weeklyKlb: [1, 1, 2, 2, 2], weeklyDeaths: [1, 2, 2, 2, 3], baselinePrevKasus: 98 },
  { code: "62", name: "Kalimantan Tengah", regionGroup: "Kalimantan", centerLon: 113.4163, centerLat: -1.6062, weeklyKasus: [62, 74, 82, 91, 102], weeklyAlert: [6, 7, 8, 9, 10], weeklyKlb: [0, 0, 1, 1, 1], weeklyDeaths: [0, 1, 1, 1, 2], baselinePrevKasus: 59 },
  { code: "63", name: "Kalimantan Selatan", regionGroup: "Kalimantan", centerLon: 115.4396, centerLat: -3.002, weeklyKasus: [119, 133, 147, 163, 182], weeklyAlert: [11, 13, 14, 16, 18], weeklyKlb: [1, 1, 1, 2, 2], weeklyDeaths: [1, 1, 2, 2, 3], baselinePrevKasus: 112 },
  { code: "64", name: "Kalimantan Timur", regionGroup: "Kalimantan", centerLon: 116.4509, centerLat: 0.4547, weeklyKasus: [164, 186, 209, 232, 268], weeklyAlert: [15, 18, 21, 24, 27], weeklyKlb: [1, 1, 2, 2, 3], weeklyDeaths: [2, 2, 3, 3, 4], baselinePrevKasus: 152 },
  { code: "65", name: "Kalimantan Utara", regionGroup: "Kalimantan", centerLon: 116.2456, centerLat: 2.915, weeklyKasus: [0, 0, 19, 24, 31], weeklyAlert: [0, 0, 2, 3, 4], weeklyKlb: [0, 0, 0, 0, 0], weeklyDeaths: [0, 0, 0, 0, 1], baselinePrevKasus: 0 },
  { code: "71", name: "Sulawesi Utara", regionGroup: "Sulawesi", centerLon: 124.5223, centerLat: 1.2605, weeklyKasus: [81, 95, 108, 121, 137], weeklyAlert: [8, 9, 10, 12, 14], weeklyKlb: [0, 1, 1, 1, 2], weeklyDeaths: [1, 1, 1, 2, 2], baselinePrevKasus: 78 },
  { code: "75", name: "Gorontalo", regionGroup: "Sulawesi", centerLon: 122.3758, centerLat: 0.6863, weeklyKasus: [31, 34, 41, 46, 52], weeklyAlert: [3, 3, 4, 4, 5], weeklyKlb: [0, 0, 0, 1, 1], weeklyDeaths: [0, 0, 0, 1, 1], baselinePrevKasus: 30 },
  { code: "72", name: "Sulawesi Tengah", regionGroup: "Sulawesi", centerLon: 121.2063, centerLat: -1.0178, weeklyKasus: [84, 98, 115, 128, 141], weeklyAlert: [8, 9, 11, 13, 14], weeklyKlb: [0, 1, 1, 1, 2], weeklyDeaths: [1, 1, 2, 2, 2], baselinePrevKasus: 80 },
  { code: "76", name: "Sulawesi Barat", regionGroup: "Sulawesi", centerLon: 119.3475, centerLat: -2.4655, weeklyKasus: [33, 38, 42, 49, 56], weeklyAlert: [3, 4, 4, 5, 6], weeklyKlb: [0, 0, 0, 1, 1], weeklyDeaths: [0, 0, 1, 1, 1], baselinePrevKasus: 31 },
  { code: "73", name: "Sulawesi Selatan", regionGroup: "Sulawesi", centerLon: 120.1612, centerLat: -3.7336, weeklyKasus: [236, 268, 302, 338, 384], weeklyAlert: [22, 25, 29, 33, 39], weeklyKlb: [2, 2, 3, 3, 4], weeklyDeaths: [3, 3, 4, 5, 6], baselinePrevKasus: 221 },
  { code: "74", name: "Sulawesi Tenggara", regionGroup: "Sulawesi", centerLon: 122.0745, centerLat: -4.1363, weeklyKasus: [66, 74, 82, 91, 102], weeklyAlert: [6, 7, 8, 9, 10], weeklyKlb: [0, 0, 1, 1, 1], weeklyDeaths: [0, 1, 1, 1, 2], baselinePrevKasus: 64 },
  { code: "81", name: "Maluku", regionGroup: "Maluku & Papua", centerLon: 129.8379, centerLat: -4.7371, weeklyKasus: [41, 49, 58, 66, 78], weeklyAlert: [4, 5, 6, 7, 8], weeklyKlb: [0, 0, 1, 1, 1], weeklyDeaths: [0, 1, 1, 2, 2], baselinePrevKasus: 39 },
  { code: "82", name: "Maluku Utara", regionGroup: "Maluku & Papua", centerLon: 127.5421, centerLat: 0.2118, weeklyKasus: [35, 41, 46, 52, 58], weeklyAlert: [3, 4, 4, 5, 6], weeklyKlb: [0, 0, 0, 1, 1], weeklyDeaths: [0, 0, 1, 1, 1], baselinePrevKasus: 33 },
  { code: "92", name: "Papua Barat", regionGroup: "Maluku & Papua", centerLon: 133.6515, centerLat: -2.6555, weeklyKasus: [28, 34, 41, 48, 54], weeklyAlert: [3, 3, 4, 5, 6], weeklyKlb: [0, 0, 1, 1, 1], weeklyDeaths: [0, 1, 1, 1, 2], baselinePrevKasus: 26 },
  { code: "96", name: "Papua Barat Daya", regionGroup: "Maluku & Papua", centerLon: 131.9553, centerLat: -1.1236, weeklyKasus: [0, 12, 16, 21, 26], weeklyAlert: [0, 1, 2, 2, 3], weeklyKlb: [0, 0, 0, 0, 1], weeklyDeaths: [0, 0, 0, 1, 1], baselinePrevKasus: 0 },
  { code: "91", name: "Papua", regionGroup: "Maluku & Papua", centerLon: 138.5335, centerLat: -2.6106, weeklyKasus: [67, 78, 92, 108, 124], weeklyAlert: [7, 8, 9, 11, 13], weeklyKlb: [1, 1, 2, 2, 3], weeklyDeaths: [1, 2, 2, 3, 4], baselinePrevKasus: 63 },
  { code: "94", name: "Papua Tengah", regionGroup: "Maluku & Papua", centerLon: 136.6236, centerLat: -3.9107, weeklyKasus: [34, 42, 51, 61, 72], weeklyAlert: [3, 4, 5, 6, 7], weeklyKlb: [0, 1, 1, 2, 2], weeklyDeaths: [1, 1, 2, 3, 4], baselinePrevKasus: 31 },
  { code: "95", name: "Papua Pegunungan", regionGroup: "Maluku & Papua", centerLon: 139.4536, centerLat: -4.2289, weeklyKasus: [0, 0, 0, 0, 0], weeklyAlert: [0, 0, 0, 0, 0], weeklyKlb: [0, 0, 0, 0, 0], weeklyDeaths: [0, 0, 0, 0, 0], baselinePrevKasus: 0, hasMissingData: true },
  { code: "93", name: "Papua Selatan", regionGroup: "Maluku & Papua", centerLon: 139.547, centerLat: -6.6801, weeklyKasus: [0, 0, 16, 21, 28], weeklyAlert: [0, 0, 2, 3, 4], weeklyKlb: [0, 0, 0, 1, 1], weeklyDeaths: [0, 0, 0, 1, 1], baselinePrevKasus: 0 },
];

// Titik fasyankes & klaster sinyal surveilans berbasis koordinat WGS84 nyata (Sumatera - Jawa - Kalimantan - Sulawesi - Nusra - Maluku - Papua)
export const REPORTING_UNITS: ReportingUnitPoint[] = [
  // Aceh & Sumatera Utara -> Klaster ~1.4rb
  { id: "u-01", unit: "Puskesmas Kuta Alam", kabkota: "Kota Banda Aceh", provinsi: "Aceh", provCode: "11", src: "ibs", status: "klb", lokasi: "u", late24h: false, lon: 95.3238, lat: 5.5483, signalWeight: 420, weeklyKasus: [31, 38, 44, 52, 61] },
  { id: "u-02", unit: "RSUD dr. Zainoel Abidin", kabkota: "Kota Banda Aceh", provinsi: "Aceh", provCode: "11", src: "ebs", status: "verif", lokasi: "u", late24h: true, lon: 95.3412, lat: 5.5621, signalWeight: 260, weeklyKasus: [24, 29, 34, 41, 48] },
  { id: "u-03", unit: "RSUD dr. Pirngadi Medan", kabkota: "Kota Medan", provinsi: "Sumatera Utara", provCode: "12", src: "ibs", status: "klb", lokasi: "u", late24h: true, lon: 98.6722, lat: 3.5952, signalWeight: 720, weeklyKasus: [64, 79, 94, 111, 129] },
  { id: "u-04", unit: "PKM Siasat / Kepulauan Nias", kabkota: "Kab. Nias", provinsi: "Sumatera Utara", provCode: "12", src: "ebs", status: "verif", lokasi: "c", late24h: false, lon: 97.61, lat: 1.09, signalWeight: 5, weeklyKasus: [5, 6, 8, 9, 11] },
  // Riau, Sumbar, Sumsel, Lampung -> Klaster ~2.1rb
  { id: "u-05", unit: "RSUD Arifin Achmad", kabkota: "Kota Pekanbaru", provinsi: "Riau", provCode: "14", src: "ibs", status: "klb", lokasi: "u", late24h: false, lon: 101.4478, lat: 0.5071, signalWeight: 690, weeklyKasus: [46, 54, 64, 72, 83] },
  { id: "u-06", unit: "PKM Padang Barat", kabkota: "Kota Padang", provinsi: "Sumatera Barat", provCode: "13", src: "ibs", status: "alert", lokasi: "u", late24h: false, lon: 100.3543, lat: -0.9471, signalWeight: 420, weeklyKasus: [31, 36, 41, 46, 52] },
  { id: "u-07", unit: "PKM Sako Palembang", kabkota: "Kota Palembang", provinsi: "Sumatera Selatan", provCode: "16", src: "ebs", status: "klb", lokasi: "u", late24h: true, lon: 104.7754, lat: -2.9761, signalWeight: 680, weeklyKasus: [48, 56, 67, 74, 89] },
  { id: "u-08", unit: "RSUD dr. H. Abdul Moeloek", kabkota: "Kota Bandar Lampung", provinsi: "Lampung", provCode: "18", src: "ibs", status: "verif", lokasi: "u", late24h: false, lon: 105.258, lat: -5.4292, signalWeight: 340, weeklyKasus: [29, 34, 41, 47, 54] },
  // Jabodetabek & Jawa Barat -> Klaster ~5.2rb
  { id: "u-09", unit: "PKM Kec. Tambora", kabkota: "Jakarta Barat", provinsi: "DKI Jakarta", provCode: "31", src: "ibs", status: "klb", lokasi: "u", late24h: true, lon: 106.8038, lat: -6.1489, signalWeight: 1450, weeklyKasus: [118, 134, 152, 178, 204] },
  { id: "u-10", unit: "RSPI Prof. dr. Sulianti Saroso", kabkota: "Jakarta Utara", provinsi: "DKI Jakarta", provCode: "31", src: "ebs", status: "klb", lokasi: "u", late24h: false, lon: 106.8617, lat: -6.1297, signalWeight: 1120, weeklyKasus: [92, 107, 121, 138, 156] },
  { id: "u-11", unit: "KKP Soekarno-Hatta", kabkota: "Kota Tangerang", provinsi: "Banten", provCode: "36", src: "ebs", status: "rumor", lokasi: "u", late24h: false, lon: 106.6537, lat: -6.1256, signalWeight: 690, weeklyKasus: [54, 62, 71, 82, 95] },
  { id: "u-12", unit: "PKM Cibiru Bandung", kabkota: "Kota Bandung", provinsi: "Jawa Barat", provCode: "32", src: "ibs", status: "klb", lokasi: "u", late24h: true, lon: 107.7219, lat: -6.9344, signalWeight: 1280, weeklyKasus: [111, 128, 145, 166, 188] },
  { id: "u-13", unit: "PKM Indramayu Kota", kabkota: "Kab. Indramayu", provinsi: "Jawa Barat", provCode: "32", src: "ibs", status: "alert", lokasi: "c", late24h: true, lon: 108.32, lat: -6.3264, signalWeight: 660, weeklyKasus: [54, 62, 71, 84, 96] },
  // Jawa Tengah, DIY, Jawa Timur, Bali, NTB, NTT -> Klaster 1.8rb, 651, 168
  { id: "u-14", unit: "RSUP Dr. Kariadi Semarang", kabkota: "Kota Semarang", provinsi: "Jawa Tengah", provCode: "33", src: "ibs", status: "klb", lokasi: "u", late24h: false, lon: 110.4071, lat: -6.9932, signalWeight: 1180, weeklyKasus: [89, 103, 119, 134, 151] },
  { id: "u-15", unit: "RSUP Dr. Sardjito Sleman", kabkota: "Kab. Sleman", provinsi: "Daerah Istimewa Yogyakarta", provCode: "34", src: "ebs", status: "verif", lokasi: "u", late24h: false, lon: 110.3735, lat: -7.7686, signalWeight: 620, weeklyKasus: [44, 51, 58, 66, 74] },
  { id: "u-16", unit: "PKM Wonokromo Surabaya", kabkota: "Kota Surabaya", provinsi: "Jawa Timur", provCode: "35", src: "ibs", status: "klb", lokasi: "u", late24h: true, lon: 112.7378, lat: -7.3007, signalWeight: 1120, weeklyKasus: [96, 111, 128, 146, 168] },
  { id: "u-17", unit: "RSUD dr. Saiful Anwar", kabkota: "Kota Malang", provinsi: "Jawa Timur", provCode: "35", src: "ibs", status: "verif", lokasi: "u", late24h: false, lon: 112.6317, lat: -7.9722, signalWeight: 680, weeklyKasus: [58, 67, 75, 86, 97] },
  { id: "u-18", unit: "PKM Denpasar Barat", kabkota: "Kota Denpasar", provinsi: "Bali", provCode: "51", src: "ibs", status: "klb", lokasi: "u", late24h: false, lon: 115.2026, lat: -8.6563, signalWeight: 420, weeklyKasus: [34, 39, 46, 54, 62] },
  { id: "u-19", unit: "RSUD NTB Mataram", kabkota: "Kota Mataram", provinsi: "Nusa Tenggara Barat", provCode: "52", src: "ebs", status: "verif", lokasi: "u", late24h: false, lon: 116.1165, lat: -8.5833, signalWeight: 231, weeklyKasus: [25, 29, 34, 39, 44] },
  { id: "u-20", unit: "PKM Sikumana Kupang", kabkota: "Kota Kupang", provinsi: "Nusa Tenggara Timur", provCode: "53", src: "ibs", status: "klb", lokasi: "c", late24h: true, lon: 123.597, lat: -10.1772, signalWeight: 168, weeklyKasus: [18, 22, 26, 31, 37] },
  // Kalimantan -> Klaster 434, 729, 391, 1.3rb
  { id: "u-21", unit: "PKM Kampung Baru Pontianak", kabkota: "Kota Pontianak", provinsi: "Kalimantan Barat", provCode: "61", src: "ibs", status: "klb", lokasi: "u", late24h: false, lon: 109.3425, lat: -0.0263, signalWeight: 434, weeklyKasus: [33, 38, 44, 51, 59] },
  { id: "u-22", unit: "RSUD dr. Doris Sylvanus", kabkota: "Kota Palangka Raya", provinsi: "Kalimantan Tengah", provCode: "62", src: "ibs", status: "klb", lokasi: "u", late24h: true, lon: 113.9163, lat: -2.2161, signalWeight: 380, weeklyKasus: [26, 31, 36, 42, 48] },
  { id: "u-23", unit: "RSUD Ulin Banjarmasin", kabkota: "Kota Banjarmasin", provinsi: "Kalimantan Selatan", provCode: "63", src: "ebs", status: "verif", lokasi: "u", late24h: false, lon: 114.5908, lat: -3.3194, signalWeight: 349, weeklyKasus: [28, 33, 38, 43, 49] },
  { id: "u-24", unit: "RSUD Jusuf SK Tarakan", kabkota: "Kota Tarakan", provinsi: "Kalimantan Utara", provCode: "65", src: "ibs", status: "klb", lokasi: "u", late24h: false, lon: 117.5785, lat: 3.3274, signalWeight: 391, weeklyKasus: [18, 22, 27, 32, 38] },
  { id: "u-25", unit: "RSUD A.M. Parikesit Tenggarong", kabkota: "Kab. Kutai Kartanegara", provinsi: "Kalimantan Timur", provCode: "64", src: "ibs", status: "klb", lokasi: "c", late24h: true, lon: 116.9877, lat: -0.4408, signalWeight: 690, weeklyKasus: [38, 44, 51, 59, 68] },
  { id: "u-26", unit: "RSUD Kanujoso Balikpapan", kabkota: "Kota Balikpapan", provinsi: "Kalimantan Timur", provCode: "64", src: "ebs", status: "verif", lokasi: "u", late24h: false, lon: 116.8529, lat: -1.2379, signalWeight: 610, weeklyKasus: [34, 39, 45, 52, 60] },
  // Sulawesi -> Klaster 1.3rb & 594
  { id: "u-27", unit: "PKM Tamalate Makassar", kabkota: "Kota Makassar", provinsi: "Sulawesi Selatan", provCode: "73", src: "ibs", status: "klb", lokasi: "u", late24h: false, lon: 119.4221, lat: -5.1477, signalWeight: 820, weeklyKasus: [51, 59, 68, 76, 88] },
  { id: "u-28", unit: "RSUD Undata Palu", kabkota: "Kota Palu", provinsi: "Sulawesi Tengah", provCode: "72", src: "ebs", status: "verif", lokasi: "u", late24h: true, lon: 119.8707, lat: -0.8917, signalWeight: 480, weeklyKasus: [29, 34, 39, 45, 52] },
  { id: "u-29", unit: "RSUP Prof. dr. R.D. Kandou", kabkota: "Kota Manado", provinsi: "Sulawesi Utara", provCode: "71", src: "ibs", status: "klb", lokasi: "u", late24h: false, lon: 124.8421, lat: 1.4748, signalWeight: 594, weeklyKasus: [36, 42, 48, 54, 61] },
  // Maluku & Papua -> Klaster 120, 377, 19, 137, 20
  { id: "u-30", unit: "PKM Rijali Ambon", kabkota: "Kota Ambon", provinsi: "Maluku", provCode: "81", src: "ibs", status: "klb", lokasi: "c", late24h: true, lon: 128.1814, lat: -3.6954, signalWeight: 120, weeklyKasus: [14, 17, 21, 25, 29] },
  { id: "u-31", unit: "RSUD Sele Be Solu Sorong", kabkota: "Kota Sorong", provinsi: "Papua Barat Daya", provCode: "96", src: "ebs", status: "verif", lokasi: "u", late24h: false, lon: 131.261, lat: -0.8762, signalWeight: 19, weeklyKasus: [6, 8, 10, 12, 15] },
  { id: "u-32", unit: "PKM Nabire / Fakfak", kabkota: "Kab. Fakfak", provinsi: "Papua Barat", provCode: "92", src: "ibs", status: "verif", lokasi: "c", late24h: false, lon: 132.2994, lat: -2.9261, signalWeight: 377, weeklyKasus: [18, 22, 27, 32, 38] },
  { id: "u-33", unit: "PKM Timika Jaya", kabkota: "Kab. Mimika", provinsi: "Papua Tengah", provCode: "94", src: "ebs", status: "verif", lokasi: "c", late24h: true, lon: 136.887, lat: -4.5467, signalWeight: 19, weeklyKasus: [9, 12, 16, 20, 25] },
  { id: "u-34", unit: "RSUD Jayapura", kabkota: "Kota Jayapura", provinsi: "Papua", provCode: "91", src: "ibs", status: "verif", lokasi: "u", late24h: true, lon: 140.7181, lat: -2.5916, signalWeight: 137, weeklyKasus: [24, 28, 34, 41, 49] },
  { id: "u-35", unit: "RSUD Merauke", kabkota: "Kab. Merauke", provinsi: "Papua Selatan", provCode: "93", src: "ibs", status: "klb", lokasi: "u", late24h: true, lon: 140.4018, lat: -8.4932, signalWeight: 20, weeklyKasus: [8, 10, 12, 15, 19] },
];

"use client";

import React, { useMemo, useState } from "react";
import Button from "@ttdk-design-system/library-react/web/button";
import "@ttdk-design-system/library-react/web/button/button.css";
import Input from "@ttdk-design-system/library-react/web/input";
import "@ttdk-design-system/library-react/web/input/input.css";
import { toast } from "@ttdk-design-system/library-react/web/sonner";
import { ArrowUpDown, Calendar, CheckCircle2, Download, Info, MapPin, Moon, Trophy } from "lucide-react";

interface ProvinceStepRow {
  rank: number;
  province: string;
  points: number;
  checkIns: number;
}

const PROVINCE_CHECKINS: ProvinceStepRow[] = [
  { rank: 1, province: "Jawa Barat", points: 106, checkIns: 12425 },
  { rank: 2, province: "Jawa Tengah", points: 74, checkIns: 11432 },
  { rank: 3, province: "Jawa Timur", points: 81, checkIns: 11200 },
  { rank: 4, province: "Nusa Tenggara Barat", points: 34, checkIns: 5427 },
  { rank: 5, province: "DKI Jakarta", points: 66, checkIns: 5290 },
  { rank: 6, province: "Sumatera Utara", points: 49, checkIns: 5256 },
  { rank: 7, province: "Sumatera Barat", points: 34, checkIns: 4922 },
  { rank: 8, province: "Sulawesi Selatan", points: 37, checkIns: 4902 },
  { rank: 9, province: "Lampung", points: 31, checkIns: 4630 },
  { rank: 10, province: "Bali", points: 36, checkIns: 4400 },
  { rank: 11, province: "Kalimantan Barat", points: 28, checkIns: 4011 },
  { rank: 12, province: "Banten", points: 45, checkIns: 3860 },
  { rank: 13, province: "DI Yogyakarta", points: 36, checkIns: 3645 },
  { rank: 14, province: "Papua Pegunungan", points: 24, checkIns: 3436 },
  { rank: 15, province: "Kepulauan Riau", points: 22, checkIns: 2963 },
  { rank: 16, province: "Sumatera Selatan", points: 38, checkIns: 2875 },
  { rank: 17, province: "Kalimantan Timur", points: 37, checkIns: 2744 },
  { rank: 18, province: "Kalimantan Selatan", points: 21, checkIns: 2700 },
  { rank: 19, province: "Sulawesi Utara", points: 18, checkIns: 2696 },
  { rank: 20, province: "Papua Selatan", points: 17, checkIns: 2688 },
  { rank: 21, province: "Aceh", points: 29, checkIns: 2540 },
  { rank: 22, province: "Riau", points: 26, checkIns: 2410 },
  { rank: 23, province: "Nusa Tenggara Timur", points: 23, checkIns: 2280 },
  { rank: 24, province: "Kalimantan Tengah", points: 19, checkIns: 2150 },
  { rank: 25, province: "Jambi", points: 21, checkIns: 1980 },
  { rank: 26, province: "Sulawesi Tengah", points: 20, checkIns: 1890 },
  { rank: 27, province: "Sulawesi Tenggara", points: 18, checkIns: 1765 },
  { rank: 28, province: "Bengkulu", points: 15, checkIns: 1620 },
  { rank: 29, province: "Maluku", points: 14, checkIns: 1490 },
  { rank: 30, province: "Kepulauan Bangka Belitung", points: 13, checkIns: 1380 },
  { rank: 31, province: "Papua", points: 16, checkIns: 1310 },
  { rank: 32, province: "Kalimantan Utara", points: 12, checkIns: 1185 },
  { rank: 33, province: "Gorontalo", points: 11, checkIns: 1120 },
  { rank: 34, province: "Maluku Utara", points: 11, checkIns: 1045 },
  { rank: 35, province: "Sulawesi Barat", points: 10, checkIns: 980 },
  { rank: 36, province: "Papua Barat", points: 9, checkIns: 910 },
  { rank: 37, province: "Papua Tengah", points: 8, checkIns: 840 },
  { rank: 38, province: "Papua Barat Daya", points: 7, checkIns: 760 },
];

export default function SatuJutaLangkahPage() {
  const [program, setProgram] = useState<"juta" | "bergerak">("juta");
  const [searchProv, setSearchProv] = useState("");
  const [sortBy, setSortBy] = useState<"checkIns" | "points" | "province">("checkIns");
  const [sortAsc, setSortAsc] = useState(false);
  const [showAll38, setShowAll38] = useState(false);

  const mul = program === "juta" ? 1 : 1.32;

  const processedRows = useMemo(() => {
    const q = searchProv.trim().toLowerCase();
    const list = PROVINCE_CHECKINS.map((r) => ({
      ...r,
      points: Math.round(r.points * (program === "juta" ? 1 : 1.15)),
      checkIns: Math.round(r.checkIns * mul),
    })).filter((r) => (q ? r.province.toLowerCase().includes(q) : true));

    list.sort((a, b) => {
      let cmp = 0;
      if (sortBy === "province") cmp = a.province.localeCompare(b.province);
      else cmp = a[sortBy] - b[sortBy];
      return sortAsc ? cmp : -cmp;
    });

    return showAll38 || q ? list : list.slice(0, 20);
  }, [program, searchProv, sortBy, sortAsc, showAll38, mul]);

  const maxCheckIns = useMemo(() => Math.round(12425 * mul), [mul]);

  const toggleSort = (col: "checkIns" | "points" | "province") => {
    if (sortBy === col) setSortAsc((a) => !a);
    else {
      setSortBy(col);
      setSortAsc(col === "province");
    }
  };

  const handleDownloadCsv = () => {
    const rows = [
      "Peringkat,Provinsi,Jumlah Titik,Check-In",
      ...processedRows.map((r) => `${r.rank},"${r.province}",${r.points},${r.checkIns}`),
    ];
    const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `satu-juta-langkah-${program}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Data mentah 38 provinsi berhasil diunduh (.csv)");
  };

  return (
    <div className="-mx-4 sm:-mx-8 -my-6 sm:-my-8 min-h-full bg-[#f4f7f7] dark:bg-[#111017] text-slate-800 dark:text-slate-100">
      {/* Top Bar (Matches 06-hkn-langkah-full.webp) */}
      <div className="bg-white dark:bg-[#16151e] border-b border-slate-200/80 dark:border-[#2e2d3b] px-6 sm:px-10 h-12 flex items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 font-extrabold text-slate-900 dark:text-white">
          <img src="/design-system/icons/logo-only.svg" alt="SATUSEHAT" className="w-5 h-5" />
          <span>SATUSEHAT</span>
          <span className="text-slate-400 font-normal">· Data • Kementerian Kesehatan RI</span>
        </div>
        <div className="flex items-center gap-3 text-slate-500">
          <span>
            Dashboard / <strong className="text-slate-800 dark:text-white">Satu Juta Langkah</strong>
          </span>
          <span className="h-7 w-7 rounded-full border border-slate-200 dark:border-[#373547] flex items-center justify-center">
            <Moon className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>

      {/* Full-Bleed Soft Mint Hero */}
      <section className="bg-gradient-to-b from-[#d9eee9] via-[#e6f4f0] to-[#f4f7f7] dark:from-[#152522] dark:via-[#15201e] dark:to-[#111017] px-6 sm:px-10 pt-8 pb-6">
        <div className="max-w-[1040px] mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-2">
            <nav className="text-[11px] text-slate-500">
              Beranda / Dashboard /{" "}
              <span className="font-semibold text-slate-700 dark:text-slate-200">Pemantauan Satu Juta Langkah</span>
            </nav>
            <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#00705a] dark:text-teal-400">
              DASHBOARD PROGRAM • HKN 2026
            </p>
            <h1 className="text-2xl sm:text-[32px] font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
              {program === "juta" ? "Satu Juta Langkah" : "Indonesia Bergerak"}
            </h1>
            <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
              Pemantauan titik lokasi jalan bersama dan jumlah check-in peserta di setiap provinsi
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-0.5 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-[#1a1922] border border-slate-200 dark:border-[#373547] px-3 py-1 font-semibold">
                <MapPin className="w-3.5 h-3.5 text-[#00705a]" />
                {program === "juta" ? "1.176 titik lokasi" : "1.352 titik lokasi"}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-[#1a1922] border border-slate-200 dark:border-[#373547] px-3 py-1 font-semibold">
                <Calendar className="w-3.5 h-3.5 text-[#00705a]" />
                Periode program 1–14 November 2026
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              Terakhir diperbarui: <strong>Simulasi 3 Nov 2026</strong> · Sumber data:{" "}
              <strong>Check-in titik lokasi SATUSEHAT Mobile</strong>
            </p>
          </div>

          {/* Transparent Floating Emblem 62 */}
          <div className="flex flex-col items-center shrink-0 select-none">
            <svg viewBox="0 0 110 72" className="w-24 h-16" fill="none" aria-hidden="true">
              <path d="M40 10C22 14 14 34 20 50C26 62 44 62 48 48C51 37 40 31 32 37" stroke="#00A896" strokeWidth="8.5" strokeLinecap="round" />
              <path d="M52 24C57 12 72 10 80 18C88 26 76 42 54 56H86" stroke="#c0d737" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M84 42L96 30M96 30H88M96 30V38" stroke="#c0d737" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <p className="text-xs font-extrabold text-[#00705a] dark:text-teal-300 -mt-1">Sehat untuk Semua</p>
            <p className="text-[9px] font-semibold text-slate-500">Hari Kesehatan Nasional ke-62</p>
          </div>
        </div>
      </section>

      <div className="max-w-[1040px] mx-auto px-6 sm:px-10 pb-10 space-y-6">
        {/* Unified White Container PILIH PROGRAM matching 06-hkn-langkah-full.webp */}
        <section className="space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Pilih Program</p>
          <div className="rounded-2xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#16151e] p-2 grid grid-cols-1 sm:grid-cols-2 gap-2 shadow-2xs">
            {(
              [
                { id: "bergerak", label: "Indonesia Bergerak" },
                { id: "juta", label: "Satu Juta Langkah" },
              ] as const
            ).map((item) => {
              const active = program === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setProgram(item.id)}
                  className={`rounded-xl px-4 py-3 text-left font-bold text-sm flex items-center justify-between transition cursor-pointer ${
                    active
                      ? "border border-[#7ad3c2] bg-[#e6f5f1] dark:bg-teal-950/40 text-[#00705a] dark:text-teal-300"
                      : "text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#1e1d28]"
                  }`}
                >
                  <span>{item.label}</span>
                  {active && <CheckCircle2 className="w-4 h-4 text-[#00705a]" />}
                </button>
              );
            })}
          </div>
        </section>

        {/* Ringkasan KPI Cards with Info Icons */}
        <section className="space-y-2.5">
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Ringkasan {program === "juta" ? "Satu Juta Langkah" : "Indonesia Bergerak"}
            </h2>
            <p className="text-xs text-slate-500">Akumulasi check-in di seluruh titik lokasi</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-2xl">
            <div className="rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#16151e] p-5 shadow-2xs">
              <div className="flex items-start justify-between gap-2">
                <span className="text-xs font-medium text-slate-500">Total Check-in Peserta</span>
                <Info className="w-3.5 h-3.5 text-slate-400" />
              </div>
              <p className="text-[28px] font-extrabold text-slate-900 dark:text-white mt-2 tabular-nums leading-none">
                {new Intl.NumberFormat("id-ID").format(Math.round(135998 * mul))}
              </p>
              <p className="text-[11px] text-slate-500 mt-2">
                Di {program === "juta" ? "1.176" : "1.352"} titik lokasi • {Math.round(116 * mul)} check-in per titik
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#16151e] p-5 shadow-2xs">
              <div className="flex items-start justify-between gap-2">
                <span className="text-xs font-medium text-slate-500">Peringkat Pertama Provinsi</span>
                <Info className="w-3.5 h-3.5 text-slate-400" />
              </div>
              <p className="text-[28px] font-extrabold text-slate-900 dark:text-white mt-2 leading-none">
                Jawa Barat
              </p>
              <p className="text-[11px] text-slate-500 mt-2 tabular-nums">
                {new Intl.NumberFormat("id-ID").format(Math.round(72624 * mul))} langkah •{" "}
                {new Intl.NumberFormat("id-ID").format(maxCheckIns)} check-in
              </p>
            </div>
          </div>
        </section>

        {/* Distribution Wilayah Section */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <h2 className="font-bold text-slate-900 dark:text-white text-sm">Distribusi Wilayah</h2>
            <span className="text-slate-500">38 provinsi • berdasarkan lokasi titik check-in</span>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#16151e] p-5 space-y-4 shadow-2xs">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Papan Peringkat Lengkap Provinsi
                </h3>
                <p className="text-xs text-slate-500">
                  Peringkat ditentukan dari jumlah check-in. Klik judul kolom untuk mengurutkan tabel.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="w-56">
                  <Input
                    size="sm"
                    placeholder="Cari provinsi, mis. Jawa Barat"
                    value={searchProv}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchProv(e?.target?.value ?? "")}
                    block
                  />
                </div>
                <Button size="sm" variant="primary" appearance="solid" onClick={handleDownloadCsv}>
                  <Download className="w-3.5 h-3.5 mr-1.5" />
                  Unduh data mentah
                </Button>
              </div>
            </div>

            <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-[#2e2d3b]">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 dark:bg-[#1a1922] border-b border-slate-200 dark:border-[#2e2d3b] text-[10.5px] uppercase text-slate-500">
                  <tr>
                    <th className="py-2.5 px-4 font-bold w-24">Peringkat</th>
                    <th className="py-2.5 px-4 font-bold">
                      <button
                        type="button"
                        onClick={() => toggleSort("province")}
                        className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                      >
                        Provinsi <ArrowUpDown className="w-3 h-3" />
                      </button>
                    </th>
                    <th className="py-2.5 px-4 font-bold text-right">
                      <button
                        type="button"
                        onClick={() => toggleSort("points")}
                        className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer ml-auto"
                      >
                        Jumlah Titik <ArrowUpDown className="w-3 h-3" />
                      </button>
                    </th>
                    <th className="py-2.5 px-4 font-bold text-right">
                      <button
                        type="button"
                        onClick={() => toggleSort("checkIns")}
                        className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer ml-auto"
                      >
                        Check-in <ArrowUpDown className="w-3 h-3" />
                      </button>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-[#2e2d3b]">
                  {processedRows.map((row) => {
                    const barPct = Math.max(6, Math.round((row.checkIns / maxCheckIns) * 100));
                    return (
                      <tr key={row.province} className="hover:bg-slate-50/70 dark:hover:bg-[#1e1d28]">
                        <td className="py-2.5 px-4">
                          {row.rank <= 3 ? (
                            <span
                              className={`inline-flex h-6 w-6 items-center justify-center rounded-md border ${
                                row.rank === 1
                                  ? "bg-amber-50 border-amber-200 text-amber-600"
                                  : row.rank === 2
                                  ? "bg-slate-100 border-slate-200 text-slate-500"
                                  : "bg-orange-50 border-orange-200 text-orange-600"
                              }`}
                            >
                              <Trophy className="w-3.5 h-3.5" />
                            </span>
                          ) : (
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-slate-100 dark:bg-[#222130] text-[11px] font-bold text-slate-600 dark:text-slate-300 tabular-nums">
                              {row.rank}
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 px-4 font-semibold text-slate-900 dark:text-white">
                          {row.province}
                        </td>
                        <td className="py-2.5 px-4 text-right tabular-nums text-slate-700 dark:text-slate-200">
                          {row.points}
                        </td>
                        <td className="py-2.5 px-4">
                          <div className="flex items-center justify-end gap-3">
                            <div className="w-24 sm:w-28 h-1.5 rounded-full bg-slate-100 dark:bg-[#252434] overflow-hidden hidden sm:block">
                              <div className="h-full rounded-full bg-[#00A896]" style={{ width: `${barPct}%` }} />
                            </div>
                            <span className="font-bold tabular-nums w-14 text-right text-slate-900 dark:text-white">
                              {new Intl.NumberFormat("id-ID").format(row.checkIns)}
                            </span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex justify-end pt-1">
              <Button size="sm" variant="neutral" appearance="outline" onClick={() => setShowAll38((s) => !s)}>
                {showAll38 ? "Ringkas ke 20 teratas" : "Tampilkan semua 38 provinsi"}
              </Button>
            </div>
          </div>
        </section>

        <p className="text-center text-[11px] text-slate-500 pt-2">
          SATUSEHAT Data • Prototipe Dashboard Indonesia Bergerak • Data simulasi untuk kebutuhan desain dan validasi produk
        </p>
      </div>
    </div>
  );
}

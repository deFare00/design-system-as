"use client";

import React, { useMemo, useState } from "react";
import Button from "@ttdk-design-system/library-react/web/button";
import "@ttdk-design-system/library-react/web/button/button.css";
import Badge from "@ttdk-design-system/library-react/web/badge";
import "@ttdk-design-system/library-react/web/badge/badge.css";
import Checkbox from "@ttdk-design-system/library-react/web/checkbox";
import "@ttdk-design-system/library-react/web/checkbox/checkbox.css";
import Modal from "@ttdk-design-system/library-react/web/modal";
import "@ttdk-design-system/library-react/web/modal/modal.css";
import Radio from "@ttdk-design-system/library-react/web/radio";
import "@ttdk-design-system/library-react/web/radio/radio.css";
import Selectbox from "@ttdk-design-system/library-react/web/selectbox";
import "@ttdk-design-system/library-react/web/selectbox/selectbox.css";
import { toast } from "@ttdk-design-system/library-react/web/sonner";
import { Download, FileSpreadsheet, FileText, Image as ImageIcon } from "lucide-react";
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

type ExportFormat = "csv" | "xlsx" | "pdf";
type ExportScope = "filtered" | "all";

const SAMPLE_ROWS = [
  { kode: "RS-001", faskes: "RSUPN Dr. Cipto Mangunkusumo", nikMask: "3171********0004", kunjungan: 4280, status: "Terintegrasi" },
  { kode: "RS-002", faskes: "RSUP Dr. Hasan Sadikin", nikMask: "3273********0112", kunjungan: 3540, status: "Terintegrasi" },
  { kode: "PK-003", faskes: "Puskesmas Kebayoran Baru", nikMask: "3174********0087", kunjungan: 1120, status: "Terintegrasi" },
];

const CODE_EXPORT_MODAL = `// Pedoman Modal Konfigurasi Export dengan Kepatuhan UU PDP & Filter Aktif
import { useState } from "react";
import Button from "@ttdk-design-system/library-react/web/button";
import Checkbox from "@ttdk-design-system/library-react/web/checkbox";
import Modal from "@ttdk-design-system/library-react/web/modal";
import Radio from "@ttdk-design-system/library-react/web/radio";
import { toast } from "@ttdk-design-system/library-react/web/sonner";

export function DashboardExportModal() {
  const [open, setOpen] = useState(false);
  const [format, setFormat] = useState<"csv" | "xlsx" | "pdf">("csv");
  const [maskPii, setMaskPii] = useState(true);

  const handleDownload = () => {
    const filename = \`satusehat_kunjungan_jabar_20261207.\${format}\`;
    toast.promise(
      new Promise((res) => setTimeout(res, 1200)),
      {
        loading: \`Menyiapkan berkas \${filename}...\`,
        success: \`Berkas \${filename} siap diunduh!\`,
        error: "Gagal mengekspor data.",
      }
    );
    setOpen(false);
  };

  return (
    <>
      <Button variant="primary" size="sm" onClick={() => setOpen(true)}>Export Data</Button>
      <Modal
        open={open}
        onOpenChange={setOpen}
        title="Ekspor Laporan Dashboard"
        description="Ekspor menghormati filter periode & provinsi yang sedang aktif."
        footer={
          <div className="flex justify-end gap-2">
            <Button size="sm" variant="neutral" appearance="outline" onClick={() => setOpen(false)}>Batal</Button>
            <Button size="sm" variant="primary" onClick={handleDownload}>Unduh Berkas</Button>
          </div>
        }
      >
        <div className="space-y-3">
          <Radio label="CSV UTF-8 + BOM (Excel Compatible)" checked={format === "csv"} onChange={() => setFormat("csv")} />
          <Checkbox label="Samarkan data sensitif (Masking NIK / No. RM — UU PDP)" checked={maskPii} onChange={setMaskPii} />
        </div>
      </Modal>
    </>
  );
}`;

const CODE_EXPORT_CHART = `// Pedoman Ekspor per Kartu Grafik (PNG / SVG / Raw CSV) & Job Asinkron
// Gunakan Selectbox atau Button ringkas di pojok kanan .ttdk-card-head.
// Selalu sertakan UTF-8 BOM (\\uFEFF) pada CSV agar karakter lokal terbuka rapi di Microsoft Excel Indonesia.`;

const TOKEN_ROWS: DashboardTokenRow[] = [
  {
    token: "--ttdk-surface-action",
    role: "Tombol aksi Export primer",
    swatch: "var(--ttdk-surface-action, #0d9488)",
    usage: "Gunakan Button primary size='sm' pada konfirmasi unduh di Modal atau tombol Export toolbar utama.",
  },
  {
    token: "--ttdk-bg-status-warning-subtle",
    role: "Peringatan data sensitif (PII/PHI)",
    swatch: "var(--ttdk-bg-status-warning-subtle, #fff8d5)",
    usage: "Berikan banner/notice saat pengguna mematikan masking NIK atau mengekspor baris berlabel data klinis.",
  },
  {
    token: "--ttdk-bg-status-info-subtle",
    role: "Indikator antrean ekspor asinkron",
    swatch: "var(--ttdk-bg-status-info-subtle, #dceafe)",
    usage: "Tampilkan status progres latar belakang untuk dataset > 10.000 baris agar UI tidak membeku.",
  },
];

const SPEC_CARDS: DashboardRuleCard[] = [
  {
    title: "Format & Standar Teknis File",
    badge: "Kompatibilitas Excel",
    items: [
      "CSV wajib diawali UTF-8 BOM (\\uFEFF) agar angka dan teks tidak korup saat dibuka di Microsoft Excel Windows.",
      "Excel (.xlsx) menyertakan sheet kedua 'Metadata Filter' berisi timestamp WIB, user pengekspor, dan filter aktif.",
      "PDF/Cetak menyematkan kop SATUSEHAT, tanggal unduh WIB, serta catatan filter di footer.",
    ],
  },
  {
    title: "Konvensi Penamaan Berkas",
    badge: "Traceability",
    items: [
      "Format standar: satusehat_<modul>_<cakupan>_<YYYYMMDD-HHmm>.<ext>.",
      "Contoh valid: satusehat_kunjungan_dki-jakarta_20261207-0915.csv.",
    ],
  },
  {
    title: "Kepatuhan Privasi (UU PDP & RME)",
    badge: "Wajib Masking Default",
    items: [
      "Secara bawaan (default ON), kolom identitas sensitif seperti NIK dan Nama Pasien disamarkan (contoh: 3171********0004) pada unduhan analitik agregat.",
      "Ekspor data mentah tanpa masking wajib menyertakan audit log serta konfirmasi peringatan sebelum unduhan.",
    ],
  },
  {
    title: "Ekspor Sinkron vs Asinkron",
    badge: "Batas 10.000 Baris",
    items: [
      "<= 10.000 baris: unduh langsung di sisi klien / streaming HTTP disertai toast.promise.",
      "> 10.000 baris: arahkan ke background job asinkron dengan indikator antrean serta notifikasi tautan unduh ketika siap.",
      "Selalu nonaktifkan tombol Export ketika hasil filter kosong (0 baris).",
    ],
  },
];

const DO_DONT_ITEMS: DoDontItem[] = [
  {
    doText: "Tampilkan pilihan cakupan jelas antara 'Sesuai Filter Aktif (142 baris)' vs 'Seluruh Dataset' sebelum memicu unduhan.",
    dontText: "Mengekspor seluruh jutaan baris secara diam-diam ketika pengguna mengira hanya mengunduh data yang tersaring di layar.",
  },
  {
    doText: "Aktifkan masking kolom PII (NIK/Telepon) secara bawaan pada dashboard operasional serta sediakan timestamp WIB di nama file.",
    dontText: "Mengizinkan ekspor massal data pribadi tanpa indikator klasifikasi maupun penamaan berkas generik seperti 'export (1).csv'.",
  },
  {
    doText: "Gunakan feedback asinkron (toast.promise / progress bar) agar operator mengetahui proses penyusunan berkas.",
    dontText: "Memblokir main thread browser tanpa loading state sehingga pengguna mengklik tombol Export berkali-kali.",
  },
  {
    doText: "Nonaktifkan tombol Export (disabled) atau beri tooltip penjelasan ketika jumlah baris hasil filter sama dengan 0.",
    dontText: "Mengunduh berkas CSV/Excel kosong berisi header saja tanpa pesan peringatan.",
  },
];

const A11Y_NOTES = [
  "Tombol pemicu ikon ekspor pada kartu grafik wajib memiliki aria-label spesifik seperti 'Unduh grafik tren kunjungan'.",
  "Modal Export harus memindahkan fokus keyboard ke dialog dan dapat ditutup dengan tombol Escape.",
  "Sampaikan status perubahan proses ('Menyiapkan berkas...', 'Siap diunduh!') lewat toast Sonner yang ramah pembaca layar.",
];

export default function ExportGuidelinePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [format, setFormat] = useState<ExportFormat>("csv");
  const [scope, setScope] = useState<ExportScope>("filtered");
  const [maskPii, setMaskPii] = useState(true);
  const [rowCountState, setRowCountState] = useState("142");
  const [chartExportType, setChartExportType] = useState("png");

  const estimatedRows = rowCountState === "0" ? 0 : scope === "filtered" ? 142 : 12480;
  const generatedFilename = useMemo(() => {
    const scopeSlug = scope === "filtered" ? "filter-dki" : "nasional";
    return `satusehat_kunjungan_${scopeSlug}_20261207-0915.${format}`;
  }, [scope, format]);

  const triggerSampleExport = () => {
    setModalOpen(false);
    const runTask = () =>
      new Promise<{ file: string }>((resolve) => {
        setTimeout(() => {
          if (format === "csv") {
            const header = maskPii
              ? "Kode,Faskes,NIK_Masked,Kunjungan,Status\n"
              : "Kode,Faskes,NIK_Full,Kunjungan,Status\n";
            const body = SAMPLE_ROWS.map((r) =>
              `${r.kode},"${r.faskes}",${maskPii ? r.nikMask : "3171041205900004"},${r.kunjungan},${r.status}`
            ).join("\n");
            const blob = new Blob([`\uFEFF${header}${body}`], { type: "text/csv;charset=utf-8;" });
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = generatedFilename;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
          }
          resolve({ file: generatedFilename });
        }, 900);
      });

    toast.promise(runTask, {
      loading: `Menyiapkan ${generatedFilename} (${estimatedRows.toLocaleString("id-ID")} baris)...`,
      success: (res) => `Ekspor selesai: ${res.file}`,
      error: "Terjadi kegagalan saat mengekspor data.",
    });
  };

  return (
    <DashboardDocLayout
      title="Dashboard: Export"
      desc="Pedoman UX dan standar teknis fitur unduh laporan dashboard (CSV UTF-8 BOM, Excel, PDF, serta ekspor gambar grafik) beserta cakupan filter aktif, masking privasi UU PDP, dan pemrosesan asinkron."
      patternTag="CSV UTF-8 BOM · Scope Filter · UU PDP Masking · toast.promise"
      recommendedLib="Button + Modal + Selectbox + Checkbox + Radio + Sonner"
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
      {/* Card 1: Standardized Export Toolbar + Modal Config */}
      <div className="ttdk-card">
        <div className="ttdk-card-head flex-wrap">
          <span className="ttdk-card-title">
            1. Toolbar &amp; Modal Konfigurasi Export (Format, Scope &amp; Masking Privasi)
          </span>
          <div className="flex items-center gap-2">
            <Selectbox
              size="sm"
              value={rowCountState}
              onChange={(v) => setRowCountState(String(v))}
              options={[
                { label: "Simulasi 142 baris (Filter Aktif)", value: "142" },
                { label: "Simulasi 0 baris (Kosong)", value: "0" },
              ]}
            />
            <Button
              size="sm"
              variant="primary"
              disabled={estimatedRows === 0}
              onClick={() => setModalOpen(true)}
            >
              <Download size={14} className="mr-1.5" />
              Export Laporan
            </Button>
          </div>
        </div>
        <div className="ttdk-card-body space-y-4">
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 m-0 leading-relaxed">
            Klik tombol <strong>Export Laporan</strong> di pojok kanan atas kartu untuk mencoba
            alur konfigurasi ekspor lengkap. Jika dataset terfilter bernilai <code>0</code>,
            tombol ekspor otomatis dinonaktifkan untuk mencegah unduhan berkas kosong.
          </p>

          <div className="p-4 rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-slate-50/70 dark:bg-[#1a1922] space-y-2.5 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-slate-800 dark:text-white">
                Pratinjau Penamaan &amp; Metadata Unduhan:
              </span>
              <Badge
                size="sm"
                variant={maskPii ? "success" : "warning"}
                label={maskPii ? "Masking PII Aktif (Aman PDP)" : "Tanpa Masking (Audit Log Aktif)"}
              />
            </div>
            <div className="font-mono text-teal-700 dark:text-teal-400 break-all">
              {generatedFilename}
            </div>
            <div className="text-slate-500">
              Estimasi baris: <b>{estimatedRows.toLocaleString("id-ID")}</b> baris &middot; Format{" "}
              <b className="uppercase">{format}</b> &middot; Header: UTF-8 BOM (<code>\uFEFF</code>)
            </div>
          </div>
        </div>
        <CodeSnippet code={CODE_EXPORT_MODAL} lang="tsx" />
      </div>

      {/* Card 2: Card-level Chart Export & Async Large Dataset Banner */}
      <div className="ttdk-card">
        <div className="ttdk-card-head flex-wrap">
          <span className="ttdk-card-title">
            2. Ekspor Visual Kartu Grafik &amp; Antrean Asinkron (&gt; 10.000 Baris)
          </span>
          <div className="flex items-center gap-2">
            <Selectbox
              size="sm"
              value={chartExportType}
              onChange={(v) => setChartExportType(String(v))}
              options={[
                { label: "PNG (2x Retina)", value: "png" },
                { label: "SVG Vektor", value: "svg" },
                { label: "CSV Data Mentah", value: "csv" },
              ]}
            />
            <Button
              size="sm"
              variant="neutral"
              appearance="outline"
              onClick={() =>
                toast.info(`Memicu ekspor grafik format ${chartExportType.toUpperCase()}...`, {
                  description: "Sertakan judul metrik, periode filter, serta sumber SATUSEHAT di footer gambar.",
                })
              }
            >
              {chartExportType === "png" || chartExportType === "svg" ? (
                <ImageIcon size={14} className="mr-1.5" />
              ) : (
                <FileSpreadsheet size={14} className="mr-1.5" />
              )}
              Unduh Grafik
            </Button>
          </div>
        </div>
        <div className="ttdk-card-body space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="p-3.5 rounded-xl border border-slate-200 dark:border-[#2e2d3b] space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
                <FileSpreadsheet size={14} className="text-teal-600" />
                <span>CSV / Excel (.xlsx)</span>
              </div>
              <p className="text-slate-600 dark:text-slate-400 m-0 leading-relaxed">
                Gunakan untuk pengolahan lanjutan analis dinkes. Format angka murni tanpa teks
                satuan menempel pada sel numerik.
              </p>
            </div>
            <div className="p-3.5 rounded-xl border border-slate-200 dark:border-[#2e2d3b] space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
                <FileText size={14} className="text-blue-600" />
                <span>PDF Ringkasan Resmi</span>
              </div>
              <p className="text-slate-600 dark:text-slate-400 m-0 leading-relaxed">
                Gunakan untuk laporan pimpinan. Wajib menyertakan metadata periode, filter wilayah,
                dan stempel waktu WIB.
              </p>
            </div>
            <div className="p-3.5 rounded-xl border border-slate-200 dark:border-[#2e2d3b] space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
                <ImageIcon size={14} className="text-purple-600" />
                <span>PNG / SVG Grafik</span>
              </div>
              <p className="text-slate-600 dark:text-slate-400 m-0 leading-relaxed">
                Render latar belakang putih solid (walau sedang mode gelap) dan sisipkan legend agar
                siap masuk presentasi.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl border border-blue-200/80 dark:border-blue-900/60 bg-blue-50/50 dark:bg-blue-950/20 text-xs">
            <div className="space-y-0.5">
              <div className="font-bold text-blue-900 dark:text-blue-300">
                Pola Antrean Asinkron (&gt; 10.000 Baris)
              </div>
              <div className="text-blue-800/80 dark:text-blue-200/80">
                Dataset Nasional (12.480 baris) diproses di server latar belakang agar browser tetap responsif.
              </div>
            </div>
            <Badge size="sm" variant="info" label="Estimasi 8–12 detik" />
          </div>
        </div>
        <CodeSnippet code={CODE_EXPORT_CHART} lang="tsx" />
      </div>

      <Modal
        open={modalOpen}
        onOpenChange={setModalOpen}
        size="md"
        title="Konfigurasi Export Laporan"
        description="Pilih format berkas, cakupan baris, serta pengaturan perlindungan data pribadi."
        footer={
          <div className="flex items-center justify-end gap-2 w-full">
            <Button size="sm" variant="neutral" appearance="outline" onClick={() => setModalOpen(false)}>
              Batal
            </Button>
            <Button size="sm" variant="primary" onClick={triggerSampleExport}>
              <Download size={14} className="mr-1.5" />
              Unduh ({estimatedRows.toLocaleString("id-ID")} baris)
            </Button>
          </div>
        }
      >
        <div className="space-y-4 py-1">
          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
              1. Pilih Format Berkas
            </div>
            <div className="space-y-2">
              <Radio
                label="CSV UTF-8 + BOM (Kompatibel Excel Indonesia — Unduh Sample Nyata)"
                checked={format === "csv"}
                onChange={() => setFormat("csv")}
                size="sm"
              />
              <Radio
                label="Microsoft Excel (.xlsx) — Multi-sheet + Sheet Metadata Filter"
                checked={format === "xlsx"}
                onChange={() => setFormat("xlsx")}
                size="sm"
              />
              <Radio
                label="PDF Laporan Cetak — Kop Resmi + Timestamp WIB"
                checked={format === "pdf"}
                onChange={() => setFormat("pdf")}
                size="sm"
              />
            </div>
          </div>

          <div className="space-y-2 pt-3 border-t border-slate-200 dark:border-[#2e2d3b]">
            <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
              2. Cakupan Dataset
            </div>
            <div className="space-y-2">
              <Radio
                label="Sesuai Filter Aktif saat ini (142 baris — Sinkron)"
                checked={scope === "filtered"}
                onChange={() => setScope("filtered")}
                size="sm"
              />
              <Radio
                label="Seluruh Dataset Nasional (12.480 baris — Diproses Asinkron)"
                checked={scope === "all"}
                onChange={() => setScope("all")}
                size="sm"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200 dark:border-[#2e2d3b] space-y-2">
            <Checkbox
              label="Masking identitas sensitif (NIK / No. RM) — Rekomendasi Kepatuhan UU PDP"
              checked={maskPii}
              onChange={(val: unknown) => setMaskPii(Boolean(val))}
              size="sm"
            />
            {!maskPii && (
              <p className="text-xs text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 rounded-lg px-3 py-2 m-0">
                Peringatan: Ekspor data mentah tanpa penyamaran akan dicatat ke log audit akses faskes.
              </p>
            )}
          </div>
        </div>
      </Modal>
    </DashboardDocLayout>
  );
}

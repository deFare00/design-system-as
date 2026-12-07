"use client";

import React, { useCallback, useState } from "react";
import Calendar, { type DateRange } from "@ttdk-design-system/library-react/web/calendar";
import Dropdown from "@ttdk-design-system/library-react/web/dropdown";
import "@ttdk-design-system/library-react/web/calendar/calendar.css";
import "@ttdk-design-system/library-react/web/dropdown/dropdown.css";
import { ComponentDocPage } from "@/components/docs/ComponentDocPage";
import { CodeSnippet } from "@/components/docs/CodeSnippet";

const CODE_SINGLE = `// 1. Pemilihan Tanggal Tunggal (Single Date Selection)
import React, { useState } from "react";
import Calendar from "@ttdk-design-system/library-react/web/calendar";

export default function SingleDateDemo() {
  const [selectedDate, setSelectedDate] = useState<string>("2026-09-28");

  return (
    <div>
      <Calendar
        value={selectedDate}
        onValueChange={(val) => setSelectedDate(val)}
      />
      <p style={{ marginTop: "12px", fontSize: "14px", color: "var(--ttdk-text-secondary)" }}>
        Tanggal Terpilih: <strong>{selectedDate || "Belum dipilih"}</strong>
      </p>
    </div>
  );
}`;

const CODE_RANGE = `// 2. Pemilihan Rentang Tanggal (Date Range Selection)
import React, { useState } from "react";
import Calendar, { type DateRange } from "@ttdk-design-system/library-react/web/calendar";

export default function DateRangeDemo() {
  const [range, setRange] = useState<DateRange>({
    start: "2026-09-10",
    end: "2026-09-18",
  });

  return (
    <div>
      <Calendar
        range={true}
        value={range}
        onValueChange={(newRange) => setRange(newRange)}
      />
      <p style={{ marginTop: "12px", fontSize: "14px", color: "var(--ttdk-text-secondary)" }}>
        Rentang: <strong>{range.start || "..."}</strong> s/d <strong>{range.end || "..."}</strong>
      </p>
    </div>
  );
}`;

const CODE_TWO_MONTHS = `// 3. Tampilan 2 Bulan Berdampingan (Two Months View)
import React, { useState } from "react";
import Calendar, { type DateRange } from "@ttdk-design-system/library-react/web/calendar";

export default function TwoMonthsDemo() {
  const [range, setRange] = useState<DateRange>({
    start: "2026-09-20",
    end: "2026-10-05",
  });

  return (
    <Calendar
      range={true}
      numberOfMonths={2}
      value={range}
      onValueChange={(newRange) => setRange(newRange)}
    />
  );
}`;

const CODE_RESTRICTIONS = `// 4. Batasan Tanggal & Hari Nonaktif (Min/Max, Disabled & Unavailable)
import React, { useState } from "react";
import Calendar from "@ttdk-design-system/library-react/web/calendar";

export default function RestrictionsDemo() {
  // Hanya memperbolehkan reservasi hari kerja (Senin - Jumat)
  const isWeekend = (date: Date) => {
    const day = date.getDay();
    return day === 0 || day === 6; // 0: Minggu, 6: Sabtu
  };

  // Tanggal yang sudah penuh / tidak tersedia (dicoret strikethrough)
  const isHoliday = (date: Date) => {
    return date.getDate() === 17 && date.getMonth() === 7; // 17 Agustus
  };

  return (
    <Calendar
      defaultValue="2026-09-15"
      min="2026-09-01"
      max="2026-09-30"
      isDateDisabled={isWeekend}
      isDateUnavailable={isHoliday}
    />
  );
}`;

const CODE_MARKERS = `// 5. Penanda Acara & Jadwal Faskes (Date Markers)
import React from "react";
import Calendar, { type DateMarker } from "@ttdk-design-system/library-react/web/calendar";

const MEDICAL_SCHEDULES: DateMarker[] = [
  { date: "2026-09-08", color: "#007788", tooltip: "Poli Anak - dr. Siti" },
  { date: "2026-09-15", color: "#16a34a", tooltip: "Imunisasi BCG Balita" },
  { date: "2026-09-22", color: "#ea580c", tooltip: "Jadwal Donor Darah PMI" },
  { date: "2026-09-28", color: "#e11d48", tooltip: "Operasi Bedah Terjadwal" },
];

export default function MarkersDemo() {
  return (
    <Calendar
      defaultValue="2026-09-28"
      dateMarkers={MEDICAL_SCHEDULES}
    />
  );
}`;

const CODE_STYLING = `// 6. Kustomisasi Skala Ukuran, Rounded, & Class Tailwind
import React from "react";
import Calendar from "@ttdk-design-system/library-react/web/calendar";

export default function StylingDemo() {
  return (
    <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
      {/* 1. Ukuran Kompak (sm) dengan Rounded Full */}
      <Calendar
        size="sm"
        rounded="full"
        defaultValue="2026-09-28"
      />

      {/* 2. Kustomisasi via Tailwind Utility Classes */}
      <Calendar
        size="md"
        defaultValue="2026-09-28"
        className="!border-teal-500 !shadow-lg"
        headerClass="!bg-teal-50 dark:!bg-teal-950/40 !rounded-lg !p-2"
        navBtnClass="!text-teal-700 hover:!bg-teal-200 dark:!text-teal-300"
      />
    </div>
  );
}`;

const CODE_PICKER = `// 7. Date Picker dengan Dropdown Component
import React, { useState } from "react";
import Calendar from "@ttdk-design-system/library-react/web/calendar";
import Dropdown from "@ttdk-design-system/library-react/web/dropdown";

export default function DatePickerDropdown() {
  const [pickerDate, setPickerDate] = useState("");

  const formatDisplayDate = (val: string) => {
    if (!val) return "Pilih Tanggal";
    try {
      const [y, m, d] = val.split("-");
      return new Date(Number(y), Number(m) - 1, Number(d)).toLocaleDateString("id-ID", {
        weekday: "short",
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    } catch {
      return val;
    }
  };

  return (
    <Dropdown
      placeholder={formatDisplayDate(pickerDate)}
      value={pickerDate}
      displayValue={pickerDate ? formatDisplayDate(pickerDate) : ""}
      clearable={Boolean(pickerDate)}
      onChange={(val) => { if (!val) setPickerDate(""); }}
      listStyle={{ width: "auto" }}
      panelContent={({ close }) => (
        <Calendar
          value={pickerDate}
          onValueChange={(val) => {
            setPickerDate(String(val));
            close?.();
          }}
        />
      )}
    />
  );
}`;

const API_IMPORT = `// Impor komponen dan stylesheet
import Calendar from "@ttdk-design-system/library-react/web/calendar";
import type { CalendarProps, CalendarUiProps, DateRange, DateMarker } from "@ttdk-design-system/library-react/web/calendar";
import "@ttdk-design-system/library-react/web/calendar/calendar.css";`;

const CALENDAR_PROPS = [
  { name: "value", type: "string | Date | DateRange | string[]", def: "undefined", desc: "Nilai tanggal terpilih pada mode controlled component (mendukung tanggal tunggal, rentang { start, end }, atau multi-tanggal)." },
  { name: "defaultValue", type: "string | Date | DateRange | string[]", def: "undefined", desc: "Nilai awal tanggal terpilih pada mode uncontrolled component." },
  { name: "range", type: "boolean", def: "false", desc: "Mengaktifkan mode pemilihan rentang tanggal ({ start, end }) dengan highlight kontinu." },
  { name: "multiple", type: "boolean", def: "false", desc: "Mengizinkan pemilihan banyak tanggal sekaligus dalam bentuk array." },
  { name: "min / minValue", type: "string | Date", def: "undefined", desc: "Batas tanggal paling awal yang diizinkan untuk dipilih oleh pengguna." },
  { name: "max / maxValue", type: "string | Date", def: "undefined", desc: "Batas tanggal paling akhir yang diizinkan untuk dipilih oleh pengguna." },
  { name: "isDateDisabled", type: "(date: Date) => boolean", def: "undefined", desc: "Fungsi callback kustom untuk menonaktifkan tanggal spesifik (misal hari libur nasional atau akhir pekan)." },
  { name: "isDateUnavailable", type: "(date: Date) => boolean", def: "undefined", desc: "Fungsi callback kustom untuk menandai tanggal yang tidak tersedia / penuh dengan gaya dicoret (strikethrough)." },
  { name: "numberOfMonths", type: "number", def: "1", desc: "Jumlah bulan yang ditampilkan berdampingan (misal 2 bulan untuk kalender reservasi desktop)." },
  { name: "weekStartsOn", type: "0 | 1 | 2 | 3 | 4 | 5 | 6", def: "1", desc: "Hari awal dalam seminggu (0 = Minggu/Sunday, 1 = Senin/Monday)." },
  { name: "locale", type: "string", def: "'id-ID'", desc: "Pengaturan bahasa dan format lokal (contoh: 'id-ID' atau 'en-US')." },
  { name: "month", type: "number", def: "undefined", desc: "Bulan yang sedang dilihat (1 - 12) pada mode navigasi controlled." },
  { name: "year", type: "number", def: "undefined", desc: "Tahun yang sedang dilihat pada mode navigasi controlled." },
  { name: "yearControls", type: "boolean", def: "true", desc: "Menampilkan tombol navigasi lompat cepat tahun (<< dan >>)." },
  { name: "showOutsideDays", type: "boolean", def: "true", desc: "Menampilkan tanggal redup dari bulan sebelum dan sesudahnya pada baris tepi." },
  { name: "fixedWeeks", type: "boolean", def: "true", desc: "Menjaga kisi kalender selalu merender 6 minggu/baris agar tinggi tampilan tidak melompat-lompat antar bulan." },
  { name: "showTodayButton", type: "boolean", def: "false", desc: "Menampilkan tombol footer cepat untuk langsung kembali ke hari ini." },
  { name: "dateMarkers", type: "DateMarker[]", def: "undefined", desc: "Daftar penanda agenda medis atau kegiatan pada tanggal tertentu ({ date, color, tooltip })." },
  { name: "size", type: "'sm' | 'md' | 'lg'", def: "'md'", desc: "Skala ukuran sel kalender (sm: 32px, md: 38px, lg: 44px)." },
  { name: "rounded", type: "'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'", def: "'md'", desc: "Radius kelengkungan sudut bingkai kalender." },
  { name: "variant", type: "'default' | 'bordered' | 'card' | 'flat'", def: "'bordered'", desc: "Gaya tampilan visual kalender." },
  { name: "disabled", type: "boolean", def: "false", desc: "Menonaktifkan seluruh kalender dari interaksi klik dan fokus keyboard." },
  { name: "readOnly", type: "boolean", def: "false", desc: "Mengunci kalender agar nilainya hanya dapat dibaca." },
  { name: "onValueChange", type: "(value: any) => void", def: "undefined", desc: "Callback event saat nilai tanggal berubah (mengembalikan string 'YYYY-MM-DD' atau objek { start, end })." },
  { name: "onMonthChange", type: "(month: number, year: number) => void", def: "undefined", desc: "Callback saat pengguna berpindah navigasi ke bulan atau tahun lain." },
  { name: "headerClass / headerStyle", type: "string / UiProps", def: "undefined", desc: "Kustomisasi utility class Tailwind atau inline style pada header navigasi." },
  { name: "navBtnClass / navBtnStyle", type: "string / UiProps", def: "undefined", desc: "Kustomisasi utility class Tailwind atau inline style pada tombol panah navigasi." },
  { name: "cellClass / cellStyle", type: "string / UiProps", def: "undefined", desc: "Kustomisasi utility class Tailwind atau inline style pada sel tanggal." },
];

export default function CalendarDocPage() {
  const [singleDate, setSingleDate] = useState("2026-09-28");
  const [range, setRange] = useState<DateRange>({ start: "2026-09-10", end: "2026-09-18" });
  const [twoMonthsRange, setTwoMonthsRange] = useState<DateRange>({ start: "2026-09-20", end: "2026-10-05" });
  const [pickerRange, setPickerRange] = useState<DateRange>({ start: "", end: "" });

  const formatRangeDate = useCallback((d?: string | Date) => {
    if (!d) return "Pilih Tanggal";
    try {
      const dateObj =
        d instanceof Date
          ? d
          : (() => {
              const [y, m, day] = d.split("-");
              return new Date(Number(y), Number(m) - 1, Number(day));
            })();
      return dateObj.toLocaleDateString("id-ID", {
        weekday: "short",
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    } catch {
      return String(d);
    }
  }, []);

  const apiContent = (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <div className="ttdk-card">
        <div className="ttdk-card-head">
          <span className="ttdk-card-title">Instalasi &amp; Impor Modul</span>
        </div>
        <CodeSnippet code={API_IMPORT} />
      </div>
      <div className="ttdk-card">
        <div className="ttdk-card-head">
          <span className="ttdk-card-title">Daftar Properti API (Props Reference)</span>
        </div>
        <div className="ttdk-card-body" style={{ padding: 0, overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px", textAlign: "left" }}>
            <thead>
              <tr style={{ background: "var(--ttdk-surface-subtle, #f8fafc)", borderBottom: "1px solid var(--ttdk-stroke-default, #e2e8f0)" }}>
                <th style={{ padding: "12px 16px", fontWeight: 600 }}>Properti</th>
                <th style={{ padding: "12px 16px", fontWeight: 600 }}>Tipe Data</th>
                <th style={{ padding: "12px 16px", fontWeight: 600 }}>Default</th>
                <th style={{ padding: "12px 16px", fontWeight: 600 }}>Deskripsi</th>
              </tr>
            </thead>
            <tbody>
              {CALENDAR_PROPS.map((p, idx) => (
                <tr key={p.name} style={{ borderBottom: idx < CALENDAR_PROPS.length - 1 ? "1px solid var(--ttdk-stroke-default, #e2e8f0)" : undefined }}>
                  <td style={{ padding: "12px 16px", fontFamily: "monospace", color: "var(--ttdk-brand-600, #007788)", fontWeight: 600 }}>{p.name}</td>
                  <td style={{ padding: "12px 16px", fontFamily: "monospace", color: "#64748b" }}>{p.type}</td>
                  <td style={{ padding: "12px 16px", fontFamily: "monospace", color: "#94a3b8" }}>{p.def}</td>
                  <td style={{ padding: "12px 16px", color: "var(--ttdk-text-primary, #334155)", lineHeight: 1.5 }}>{p.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const guidelinesContent = (
    <div className="ttdk-card">
      <div className="ttdk-card-head">
        <span className="ttdk-card-title">Pedoman Desain Kalender (Design Guidelines)</span>
      </div>
      <div className="ttdk-card-body" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "20px" }}>
        <div>
          <h4 style={{ margin: "0 0 8px 0", color: "var(--ttdk-text-primary)" }}>Prinsip Penggunaan Komponen Kalender</h4>
          <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.6, color: "var(--ttdk-text-secondary)" }}>
            Calendar dirancang khusus untuk memfasilitasi seleksi waktu dalam antarmuka fasilitas kesehatan, rekam medis, dan sistem informasi rumah sakit (SIMRS). Gunakan mode <strong>Single Date</strong> untuk tanggal periksa atau tanggal lahir pasien, mode <strong>Range Date</strong> (<code>range={"{true}"}</code>) untuk estimasi rawat inap atau rentang filter laporan statistik, serta mode <strong>2 Bulan</strong> (<code>numberOfMonths={"{2}"}</code>) untuk memudahkan pemilihan tanggal antar-bulan tanpa perlu bolak-balik menekan navigasi.
          </p>
        </div>
        <div>
          <h4 style={{ margin: "0 0 8px 0", color: "var(--ttdk-text-primary)" }}>Batasan Tanggal &amp; Keamanan Data Klinis</h4>
          <ul style={{ margin: 0, paddingLeft: "20px", fontSize: "14px", lineHeight: 1.6, color: "var(--ttdk-text-secondary)" }}>
            <li>Untuk tanggal lahir pasien, selalu pasang <code>max</code> pada hari ini untuk mencegah kesalahan memasukkan tanggal di masa depan.</li>
            <li>Untuk jadwal pendaftaran berobat jalan, pasang <code>min</code> pada hari ini atau besok untuk mencegah reservasi di masa lalu.</li>
            <li>Gunakan <code>isDateDisabled</code> untuk hari libur operasional faskes dan <code>isDateUnavailable</code> ketika kuota antrean poli dokter spesialis sudah penuh.</li>
          </ul>
        </div>
        <div>
          <h4 style={{ margin: "0 0 8px 0", color: "var(--ttdk-text-primary)" }}>Aksesibilitas (WCAG 2.1 AA)</h4>
          <ul style={{ margin: 0, paddingLeft: "20px", fontSize: "14px", lineHeight: 1.6, color: "var(--ttdk-text-secondary)" }}>
            <li>Tabel grid menerapkan semantik <code>role=&quot;grid&quot;</code>, <code>role=&quot;row&quot;</code>, <code>role=&quot;columnheader&quot;</code>, dan <code>role=&quot;gridcell&quot;</code>.</li>
            <li>Status keterpilihan menggunakan atribut standar <code>aria-selected=&quot;true&quot;</code> dan hari nonaktif menggunakan <code>aria-disabled=&quot;true&quot;</code>.</li>
            <li>Kontras warna teks dan background memenuhi rasio minimal WCAG AA 4.5:1 untuk keterbacaan optimal petugas faskes.</li>
          </ul>
        </div>
      </div>
    </div>
  );

  return (
    <ComponentDocPage
      title="Calendar"
      desc="Komponen kalender interaktif serbaguna untuk pemilihan tanggal tunggal, rentang tanggal (range), tampilan dua bulan berdampingan, pembatasan klinis, dan penanda agenda faskes."
      pkg="@ttdk-design-system/library-react/web/calendar"
      apiContent={apiContent}
      guidelinesContent={guidelinesContent}
    >
      <div className="ttdk-showcase-section">
        <div className="ttdk-card" style={{ marginBottom: "28px" }}>
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">1. Pemilihan Tanggal Tunggal (Single Date Selection)</span>
          </div>
          <div className="ttdk-card-body" style={{ padding: "24px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", alignItems: "flex-start" }}>
              <Calendar
                id="calendar-single-demo"
                value={singleDate}
                onValueChange={(v) => setSingleDate(String(v))}
              />
              <div style={{ padding: "6px 14px", background: "var(--muted, #f4f4f5)", borderRadius: "6px", fontSize: "13px", border: "1px solid var(--border, #e4e4e7)" }}>
                Tanggal Terpilih: <strong style={{ color: "#0d9488" }}>{singleDate || "Belum dipilih"}</strong>
              </div>
            </div>
          </div>
          <CodeSnippet code={CODE_SINGLE} />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "28px" }}>
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">2. Pemilihan Rentang Tanggal (Date Range Selection)</span>
          </div>
          <div className="ttdk-card-body" style={{ padding: "24px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", alignItems: "flex-start" }}>
              <Calendar
                id="calendar-range-demo"
                range={true}
                value={range}
                onValueChange={(v) => setRange(v as DateRange)}
              />
              <div style={{ padding: "6px 14px", background: "var(--muted, #f4f4f5)", borderRadius: "6px", fontSize: "13px", border: "1px solid var(--border, #e4e4e7)" }}>
                Periode Rawat Inap: <strong style={{ color: "#0d9488" }}>{range.start ? String(range.start) : "..."}</strong> s/d <strong style={{ color: "#0d9488" }}>{range.end ? String(range.end) : "..."}</strong>
              </div>
            </div>
          </div>
          <CodeSnippet code={CODE_RANGE} />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "28px" }}>
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">3. Tampilan Dua Bulan Berdampingan (Two Months View)</span>
          </div>
          <div className="ttdk-card-body" style={{ padding: "24px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", alignItems: "flex-start", overflowX: "auto", maxWidth: "100%" }}>
              <Calendar
                id="calendar-two-months-demo"
                range={true}
                numberOfMonths={2}
                value={twoMonthsRange}
                onValueChange={(v) => setTwoMonthsRange(v as DateRange)}
              />
              <div style={{ padding: "6px 14px", background: "var(--muted, #f4f4f5)", borderRadius: "6px", fontSize: "13px", border: "1px solid var(--border, #e4e4e7)" }}>
                Rentang Terpilih: <strong style={{ color: "#0d9488" }}>{twoMonthsRange.start ? String(twoMonthsRange.start) : "..."}</strong> s/d <strong style={{ color: "#0d9488" }}>{twoMonthsRange.end ? String(twoMonthsRange.end) : "..."}</strong>
              </div>
            </div>
          </div>
          <CodeSnippet code={CODE_TWO_MONTHS} />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "28px" }}>
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">4. Pembatasan Tanggal (Restrictions &amp; Unavailable Dates)</span>
          </div>
          <div className="ttdk-card-body" style={{ padding: "24px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", alignItems: "flex-start" }}>
              <Calendar
                id="calendar-restrictions-demo"
                defaultValue="2026-09-28"
                min="2026-09-01"
                max="2026-10-31"
                isDateDisabled={(d) => {
                  const day = d.getDay();
                  return day === 0 || day === 6;
                }}
                isDateUnavailable={(d) => d.getDate() === 16 && d.getMonth() === 8}
              />
            </div>
          </div>
          <CodeSnippet code={CODE_RESTRICTIONS} />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "28px" }}>
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">5. Penanda Acara &amp; Jadwal Faskes (Date Markers)</span>
          </div>
          <div className="ttdk-card-body" style={{ padding: "24px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", alignItems: "flex-start" }}>
              <Calendar
                id="calendar-markers-demo"
                defaultValue="2026-09-28"
                dateMarkers={[
                  { date: "2026-09-08", color: "#007788", tooltip: "Poli Anak - dr. Siti" },
                  { date: "2026-09-15", color: "#16a34a", tooltip: "Imunisasi BCG Balita" },
                  { date: "2026-09-22", color: "#ea580c", tooltip: "Jadwal Donor Darah PMI" },
                  { date: "2026-09-28", color: "#e11d48", tooltip: "Operasi Bedah Terjadwal" },
                ]}
              />
            </div>
          </div>
          <CodeSnippet code={CODE_MARKERS} />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "28px" }}>
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">6. Kustomisasi Ukuran, Rounded &amp; Class Tailwind</span>
          </div>
          <div className="ttdk-card-body" style={{ padding: "24px" }}>
            <div style={{ display: "flex", gap: "24px", flexWrap: "wrap", alignItems: "flex-start" }}>
              <div>
                <p style={{ fontSize: "11.5px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--muted-foreground, #71717a)", marginBottom: "8px" }}>
                  sm + rounded-full
                </p>
                <Calendar size="sm" rounded="full" defaultValue="2026-09-28" />
              </div>
              <div>
                <p style={{ fontSize: "11.5px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--muted-foreground, #71717a)", marginBottom: "8px" }}>
                  md (default)
                </p>
                <Calendar size="md" defaultValue="2026-09-28" />
              </div>
              <div>
                <p style={{ fontSize: "11.5px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--muted-foreground, #71717a)", marginBottom: "8px" }}>
                  lg + Tailwind Custom
                </p>
                <Calendar
                  size="md"
                  defaultValue="2026-09-28"
                  className="!border-teal-500 !shadow-lg"
                  headerClass="!bg-teal-50 dark:!bg-teal-950/40 !rounded-lg !p-2"
                  navBtnClass="!text-teal-700 hover:!bg-teal-200 dark:!text-teal-300"
                />
              </div>
            </div>
          </div>
          <CodeSnippet code={CODE_STYLING} />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "28px" }}>
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">7. Date Picker Dropdown</span>
          </div>
          <div className="ttdk-card-body" style={{ padding: "24px" }}>
            <div>
              <Dropdown
                id="calendar-picker-dropdown"
                placeholder={
                  pickerRange.start && pickerRange.end
                    ? `${formatRangeDate(pickerRange.start)} - ${formatRangeDate(pickerRange.end)}`
                    : "Pilih Tanggal"
                }
                value={pickerRange.start}
                displayValue={
                  pickerRange.start && pickerRange.end
                    ? `${formatRangeDate(pickerRange.start)} - ${formatRangeDate(pickerRange.end)}`
                    : ""
                }
                clearable={Boolean(pickerRange.start && pickerRange.end)}
                onChange={(val) => {
                  if (!val) setPickerRange({ start: "", end: "" });
                }}
                listStyle={{ width: "auto" }}
                panelContent={({ close }: { close?: () => void }) => (
                  <Calendar
                    id="calendar-picker-demo"
                    range={true}
                    value={pickerRange}
                    numberOfMonths={2}
                    onValueChange={(val) => {
                      const next = val as DateRange;
                      setPickerRange(next);
                      if (next.start && next.end) close?.();
                    }}
                  />
                )}
              />
              <div style={{ marginTop: "16px", padding: "6px 14px", background: "var(--muted, #f4f4f5)", borderRadius: "6px", fontSize: "13px", border: "1px solid var(--border, #e4e4e7)", display: "inline-block" }}>
                Tanggal Dipilih:{" "}
                <strong style={{ color: "#0d9488" }}>
                  {pickerRange.start && pickerRange.end
                    ? `${formatRangeDate(pickerRange.start)} - ${formatRangeDate(pickerRange.end)}`
                    : "Belum dipilih"}
                </strong>
              </div>
            </div>
          </div>
          <CodeSnippet code={CODE_PICKER} />
        </div>
      </div>
    </ComponentDocPage>
  );
}

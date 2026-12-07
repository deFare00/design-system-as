"use client";

import React, { useState } from "react";
import InputNumber from "@ttdk-design-system/library-react/web/input-number";
import "@ttdk-design-system/library-react/web/input-number/input-number.css";
import { ComponentDocPage } from "@/components/docs/ComponentDocPage";
import { CodeSnippet } from "@/components/docs/CodeSnippet";

const CODE_STEPPER = `// 1. Variasi Kontrol Stepper (Right Stacked & Split Counter)
import React, { useState } from "react";
import InputNumber from "@ttdk-design-system/library-react/web/input-number";

export default function StepperVariationsDemo() {
  const [val1, setVal1] = useState<number | undefined>(1);
  const [val2, setVal2] = useState<number | undefined>(5);
  const [val3, setVal3] = useState<number | undefined>(10);
  const [val4, setVal4] = useState<number | undefined>(37.5);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
      <InputNumber
        label="Jumlah Pasien Hari Ini"
        defaultValue={1}
        min={0}
        max={100}
        onValueChange={(val) => setVal1(val)}
        helperText="Gunakan tombol panah atau tombol keyboard Up/Down"
      />
      <InputNumber
        label="Jumlah Botol Vaksin (Split Counter)"
        controlsPosition="split"
        defaultValue={5}
        min={1}
        max={50}
        onValueChange={(val) => setVal2(val)}
        helperText="Mode split ideal untuk counter kuantitas obat & stok"
      />
      <InputNumber
        label="Dosis Obat (Kelipatan 10 mg)"
        defaultValue={20}
        step={10}
        min={0}
        max={200}
        addonRight="mg"
        onValueChange={(val) => setVal3(val)}
        helperText="Setiap penekanan tombol mengubah nilai sebesar 10"
      />
      <InputNumber
        label="Suhu Tubuh Pasien (°C)"
        defaultValue={36.5}
        step={0.5}
        precision={1}
        min={34}
        max={42}
        addonRight="°C"
        onValueChange={(val) => setVal4(val)}
        helperText="Mendukung presisi desimal tanpa error floating-point"
      />
    </div>
  );
}`;

const CODE_UNITS = `// 2. Format Satuan, Prefix Mata Uang, & Addon
import React from "react";
import InputNumber from "@ttdk-design-system/library-react/web/input-number";

export default function UnitsAndAddonsDemo() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
      <InputNumber
        label="Tarif Konsultasi Rawat Jalan"
        defaultValue={150000}
        step={25000}
        min={0}
        addonLeft="Rp"
        addonRight=",00"
        helperText="Biaya dokter spesialis"
      />
      <InputNumber
        label="Berat Badan Pasien"
        defaultValue={68.4}
        step={0.1}
        precision={1}
        min={0}
        max={300}
        addonRight="kg"
        helperText="Pengukuran timbangan klinis"
      />
      <InputNumber
        label="Saturasi Oksigen (SpO2)"
        defaultValue={98}
        min={0}
        max={100}
        step={1}
        addonRight="%"
        helperText="Rentang normal: 95% - 100%"
      />
      <InputNumber
        label="Nomor Kamar Rawat Inap (withoutButton)"
        withoutButton={true}
        placeholder="Contoh: 304"
        helperText="withoutButton={true} menghilangkan button stepper, seperti input biasa"
      />
    </div>
  );
}`;

const CODE_STATES = `// 3. Status Validasi & State Visual (Normal, Error, Disabled, Loading)
import React from "react";
import InputNumber from "@ttdk-design-system/library-react/web/input-number";

export default function StatesDemo() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
      <InputNumber label="Jumlah Tablet yang Diminum" placeholder="Masukkan jumlah..." min={1} />
      <InputNumber
        label="Batas Denyut Nadi (BPM)"
        defaultValue={180}
        error={true}
        errorMessage="Nilai denyut nadi di luar batas normal pemeriksaan!"
      />
      <InputNumber
        label="Kuota Antrean Poli (Terkunci)"
        defaultValue={30}
        disabled={true}
        helperText="Field ini dinonaktifkan oleh administrator faskes"
      />
      <InputNumber
        label="Sinkronisasi Data Realtime"
        defaultValue={45}
        loading={true}
        helperText="Sedang memuat nilai terbaru dari server..."
      />
    </div>
  );
}`;

const CODE_SIZES = `// 4. Skala Ukuran (Sizes: sm, md, lg)
import React from "react";
import InputNumber from "@ttdk-design-system/library-react/web/input-number";

export default function SizesDemo() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "480px" }}>
      <InputNumber size="sm" label="Ukuran Small (sm: 36px)" defaultValue={10} addonRight="pcs" />
      <InputNumber size="md" label="Ukuran Medium (md: 48px - Standar)" defaultValue={25} addonRight="pcs" />
      <InputNumber size="lg" label="Ukuran Large (lg: 56px)" defaultValue={50} addonRight="pcs" />
    </div>
  );
}`;

const CODE_ROUNDED = `// 5. Variasi Sudut Kelengkungan (Rounded)
import React from "react";
import InputNumber from "@ttdk-design-system/library-react/web/input-number";

export default function RoundedDemo() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "20px" }}>
      <InputNumber rounded="none" label="Rounded None (0px)" defaultValue={1} />
      <InputNumber rounded="sm" label="Rounded Small (4px)" defaultValue={2} />
      <InputNumber rounded="md" label="Rounded Medium (8px - Default)" defaultValue={3} />
      <InputNumber rounded="lg" label="Rounded Large (12px)" defaultValue={4} />
      <InputNumber rounded="full" label="Rounded Full (Kapsul)" defaultValue={5} />
    </div>
  );
}`;

const CODE_STYLING = `// 6. Kustomisasi Gaya & Class Tailwind (Style & Tailwind Classes)
import React from "react";
import InputNumber from "@ttdk-design-system/library-react/web/input-number";

export default function CustomStylingDemo() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
      <InputNumber
        label="Dosis Obat dengan Tailwind Class"
        defaultValue={5}
        error
        errorMessage="Dosis melebihi rekomendasi"
        helperText="Perhatikan instruksi dokter spesialis"
        wrapperClass="!border-teal-500 focus-within:!border-teal-600 !shadow-sm"
        labelClass="!text-teal-700 dark:!text-teal-400 !font-semibold"
        inputClass="!text-teal-900 dark:!text-teal-100 !font-mono"
        controlsClass="!bg-teal-50 dark:!bg-teal-950/30"
        helperTextClass="!text-teal-600 dark:!text-teal-400"
        errorMessageClass="!text-rose-600 dark:!text-rose-400"
      />
      <InputNumber
        label="Indikator Kustom dengan Inline Styles"
        defaultValue={12}
        helperText="Warna tema spesifik kustom"
        labelStyle={{ color: "#007788", fontWeight: 600 }}
        wrapperStyle={{ borderColor: "#007788", borderRadius: "12px" }}
        inputStyle={{ color: "#004455", fontWeight: 700 }}
        controlsStyle={{ backgroundColor: "#f0fdfa" }}
        helperTextStyle={{ color: "#007788" }}
      />
    </div>
  );
}`;

const CODE_SEPARATOR = `// 7. Pemisah Ribuan (Thousand Separator) & Pembatasan Karakter
import React, { useState } from "react";
import InputNumber from "@ttdk-design-system/library-react/web/input-number";

export default function ThousandSeparatorDemo() {
  const [val1, setVal1] = useState<number | undefined>(1000);
  const [val2, setVal2] = useState<number | undefined>(2500000);
  const [val3, setVal3] = useState<number | undefined>(1250.75);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
      <InputNumber
        label="Jumlah Pasien (Auto-format)"
        thousandSeparator={true}
        value={val1}
        min={0}
        onValueChange={(val) => setVal1(val)}
        helperText={"Tampil: 1,000 | Nilai state: " + val1}
      />
      <InputNumber
        label="Tarif Pelayanan Rawat Inap"
        thousandSeparator={true}
        value={val2}
        min={0}
        step={50000}
        addonLeft="Rp"
        onValueChange={(val) => setVal2(val)}
        helperText={"Tampil: 2,500,000 | Nilai state: " + val2}
      />
      <InputNumber
        label="Dosis Ekstrak Cair (Float)"
        thousandSeparator={true}
        precision={2}
        step={0.25}
        value={val3}
        addonRight="ml"
        onValueChange={(val) => setVal3(val)}
        helperText={"Titik float, koma ribuan: " + val3}
      />
    </div>
  );
}`;

const API_IMPORT = `// Impor komponen dan stylesheet
import InputNumber from "@ttdk-design-system/library-react/web/input-number";
import type { InputNumberProps, InputNumberUiProps } from "@ttdk-design-system/library-react/web/input-number";
import "@ttdk-design-system/library-react/web/input-number/input-number.css";`;

const IN_PROPS = [
  { name: "value", type: "number | ''", def: "undefined", desc: "Nilai angka pada mode controlled component." },
  { name: "defaultValue", type: "number | ''", def: "undefined", desc: "Nilai awal input pada mode uncontrolled component." },
  { name: "min", type: "number", def: "-Infinity", desc: "Batas nilai minimum yang diizinkan untuk diinputkan atau di-stepper." },
  { name: "max", type: "number", def: "Infinity", desc: "Batas nilai maksimum yang diizinkan untuk diinputkan atau di-stepper." },
  { name: "step", type: "number", def: "1", desc: "Besaran kelipatan penambahan atau pengurangan nilai pada setiap klik tombol stepper atau tombol panah keyboard." },
  { name: "precision", type: "number", def: "undefined", desc: "Jumlah digit angka desimal di belakang koma (contoh: 1 untuk 36.5, 2 untuk 0.25)." },
  { name: "controls", type: "boolean", def: "true", desc: "Menampilkan atau menyembunyikan tombol stepper increment dan decrement." },
  { name: "withoutButton", type: "boolean", def: "false", desc: "Menghilangkan tombol stepper (+ / -) sehingga input berpenampilan dan berperilaku layaknya input teks biasa untuk angka." },
  { name: "controlsPosition", type: "'right' | 'split'", def: "'right'", desc: "Penataan tombol stepper: 'right' untuk tumpukan panah vertikal di sisi kanan, atau 'split' untuk tombol minus di sisi kiri dan plus di sisi kanan (mode counter)." },
  { name: "size", type: "'sm' | 'md' | 'lg'", def: "'md'", desc: "Skala ukuran tinggi dan kepadatan input (sm: 36px, md: 48px, lg: 56px)." },
  { name: "rounded", type: "'none' | 'xs' | 'sm' | 'md' | 'lg' | 'full'", def: "'md'", desc: "Radius kelengkungan sudut bingkai kotak input." },
  { name: "block", type: "boolean", def: "false", desc: "Menjadikan lebar input selebar 100% dari kontainer induknya." },
  { name: "label", type: "string", def: "undefined", desc: "Teks label judul di atas kotak input numerik." },
  { name: "required", type: "boolean", def: "false", desc: "Menandai field sebagai wajib diisi dengan simbol bintang merah (*)." },
  { name: "optional", type: "boolean", def: "false", desc: "Menampilkan teks penanda '(opsional)' di sebelah kanan label." },
  { name: "helperText", type: "string", def: "undefined", desc: "Teks petunjuk atau keterangan tambahan pendukung pengisian data." },
  { name: "helperTextPosition", type: "'top' | 'bottom'", def: "'bottom'", desc: "Posisi penempatan teks petunjuk bantuan (di bawah label atau di bawah kotak input)." },
  { name: "error", type: "boolean", def: "false", desc: "Menandakan status kesalahan validasi dengan bingkai border merah." },
  { name: "errorMessage", type: "string", def: "undefined", desc: "Pesan keterangan kesalahan yang muncul di bawah input saat status error aktif." },
  { name: "addonLeft", type: "ReactNode", def: "undefined", desc: "Konten tetap di sisi luar kiri input (misal simbol mata uang 'Rp')." },
  { name: "addonRight", type: "ReactNode", def: "undefined", desc: "Konten tetap di sisi luar kanan input (misal satuan 'kg', 'mg', '%', atau tombol aksi)." },
  { name: "iconLeft", type: "ReactNode", def: "undefined", desc: "Ikon dekoratif di dalam sisi kiri area pengetikan angka." },
  { name: "iconRight", type: "ReactNode", def: "undefined", desc: "Ikon dekoratif di dalam sisi kanan area pengetikan angka." },
  { name: "loading", type: "boolean", def: "false", desc: "Menampilkan spinner indikator pemuatan data di dalam input." },
  { name: "disabled", type: "boolean", def: "false", desc: "Menonaktifkan interaksi pengetikan, fokus keyboard, dan tombol stepper." },
  { name: "readOnly", type: "boolean", def: "false", desc: "Mengunci input agar nilainya tidak dapat diubah oleh pengguna namun tetap dapat disalin dan difokuskan." },
  { name: "placeholder", type: "string", def: "undefined", desc: "Teks placeholder petunjuk saat nilai input masih kosong." },
  { name: "onChange", type: "(e: ChangeEvent<HTMLInputElement>) => void", def: "undefined", desc: "Handler event native change saat nilai input berubah." },
  { name: "onValueChange", type: "(value: number | undefined) => void", def: "undefined", desc: "Callback praktis yang mengembalikan angka numerik murni yang sudah tervalidasi dan dibatasi batas min/max." },
  { name: "wrapperClass / wrapperStyle", type: "string / CSSProperties", def: "undefined", desc: "Kustomisasi utility class Tailwind atau inline style pada kotak pembungkus input." },
  { name: "inputClass / inputStyle", type: "string / CSSProperties", def: "undefined", desc: "Kustomisasi utility class Tailwind atau inline style pada elemen input field numerik." },
  { name: "controlsClass / controlsStyle", type: "string / CSSProperties", def: "undefined", desc: "Kustomisasi utility class Tailwind atau inline style pada kontainer dan tombol stepper." },
  { name: "labelClass / labelStyle", type: "string / CSSProperties", def: "undefined", desc: "Kustomisasi utility class Tailwind atau inline style pada teks label." },
  { name: "helperTextClass / helperTextStyle", type: "string / CSSProperties", def: "undefined", desc: "Kustomisasi utility class Tailwind atau inline style pada teks bantuan." },
  { name: "errorMessageClass / errorMessageStyle", type: "string / CSSProperties", def: "undefined", desc: "Kustomisasi utility class Tailwind atau inline style pada pesan error validasi." },
];

export default function InputNumberDocPage() {
  const [pasien, setPasien] = useState<number | undefined>(3);
  const [dosis, setDosis] = useState<number | undefined>(10);
  const [resep, setResep] = useState<number | undefined>(2);
  const [suhu, setSuhu] = useState<number | undefined>(36.8);
  const [sep1, setSep1] = useState<number | undefined>(1000);
  const [sep2, setSep2] = useState<number | undefined>(2500000);
  const [sep3, setSep3] = useState<number | undefined>(1250.75);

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
              {IN_PROPS.map((p, idx) => (
                <tr key={p.name} style={{ borderBottom: idx < IN_PROPS.length - 1 ? "1px solid var(--ttdk-stroke-default, #e2e8f0)" : undefined }}>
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
        <span className="ttdk-card-title">Pedoman Desain Input Number (Design Guidelines)</span>
      </div>
      <div className="ttdk-card-body" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "20px" }}>
        <div>
          <h4 style={{ margin: "0 0 8px 0", color: "var(--ttdk-text-primary)" }}>Prinsip Pemilihan Tata Letak Kontrol Stepper</h4>
          <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.6, color: "var(--ttdk-text-secondary)" }}>
            Gunakan kontrol standar <code>controlsPosition=&quot;right&quot;</code> (default) untuk nilai yang dapat diketik secara bebas namun sesekali perlu disesuaikan naik/turun bertahap (misal: usia pasien, kuota antrean, hari rawat inap). Gunakan mode split counter <code>controlsPosition=&quot;split&quot;</code> ketika nilai kuantitas sering diubah satu per satu menggunakan jari tangan pada tablet atau touch screen faskes (misal: jumlah botol infus, unit kantong darah, dosis tablet). Gunakan <code>withoutButton=true</code> untuk input numerik berdigit banyak seperti NIK, nomor rekam medis angka, atau kode pos di mana tombol stepper tidak relevan.
          </p>
        </div>
        <div>
          <h4 style={{ margin: "0 0 8px 0", color: "var(--ttdk-text-primary)" }}>Presisi Desimal &amp; Batasan Angka Klinis</h4>
          <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.6, color: "var(--ttdk-text-secondary)" }}>
            Selalu tentukan batas <code>min</code> dan <code>max</code> yang masuk akal secara klinis (misal: suhu tubuh 34°C - 42°C, saturasi oksigen 0% - 100%). Gunakan prop <code>precision</code> saat bekerja dengan angka desimal (contoh: berat badan bayi <code>precision=2</code> atau suhu tubuh <code>precision=1</code>) untuk mencegah inkonsistensi pembulatan floating point komputer.
          </p>
        </div>
        <div>
          <h4 style={{ margin: "0 0 8px 0", color: "var(--ttdk-text-primary)" }}>Aksesibilitas &amp; Interaktivitas (WCAG 2.1 AA)</h4>
          <ul style={{ margin: 0, paddingLeft: "20px", fontSize: "14px", lineHeight: 1.6, color: "var(--ttdk-text-secondary)" }}>
            <li>Elemen field menerapkan atribut semantik <code>role=&quot;spinbutton&quot;</code>, <code>aria-valuenow</code>, <code>aria-valuemin</code>, dan <code>aria-valuemax</code>.</li>
            <li>Pengguna keyboard dapat menekan tombol <strong>ArrowUp</strong> dan <strong>ArrowDown</strong> untuk menyesuaikan angka secara cepat.</li>
          </ul>
        </div>
      </div>
    </div>
  );

  return (
    <ComponentDocPage
      title="Input Number"
      desc="Bidang input numerik khusus dengan kontrol stepper bertahap (+ / -), dukungan angka desimal presisi tinggi, pemisah ribuan otomatis, serta variasi addon satuan medis/mata uang."
      pkg="@ttdk-design-system/library-react/web/input-number"
      apiContent={apiContent}
      guidelinesContent={guidelinesContent}
    >
      <div className="ttdk-showcase-section">
        <div className="ttdk-card" style={{ marginBottom: "28px" }}>
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">1. Variasi Kontrol Stepper &amp; Counter</span>
          </div>
          <div className="ttdk-card-body">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px", marginBottom: "20px" }}>
              <InputNumber
                id="input-num-demo-1"
                label="Jumlah Pasien Terdaftar"
                value={pasien}
                min={0}
                max={20}
                step={1}
                onValueChange={(v) => setPasien(v)}
                helperText={`Nilai saat ini: ${pasien ?? "-"} (Min: 0, Max: 20)`}
              />
              <InputNumber
                id="input-num-demo-2"
                label="Jumlah Resep Obat (Split Mode)"
                controlsPosition="split"
                value={resep}
                min={1}
                max={15}
                onValueChange={(v) => setResep(v)}
                helperText={`Mode split counter: ${resep ?? "-"} resep`}
              />
              <InputNumber
                id="input-num-demo-3"
                label="Dosis Terapi (Kelipatan 10 mg)"
                value={dosis}
                step={10}
                min={0}
                max={100}
                addonRight="mg"
                onValueChange={(v) => setDosis(v)}
                helperText="Kelipatan 10 dengan addon satuan 'mg'"
              />
              <InputNumber
                id="input-num-demo-4"
                label="Suhu Tubuh Pasien (°C)"
                value={suhu}
                step={0.1}
                precision={1}
                min={34}
                max={43}
                addonRight="°C"
                onValueChange={(v) => setSuhu(v)}
                helperText="Presisi 1 desimal, step 0.1 tanpa floating point error"
              />
            </div>
          </div>
          <CodeSnippet code={CODE_STEPPER} />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "28px" }}>
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">2. Addon Satuan, Prefix Mata Uang, &amp; Opsi Tanpa Kontrol</span>
          </div>
          <div className="ttdk-card-body">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
              <InputNumber
                label="Tarif Konsultasi Rawat Jalan"
                defaultValue={150000}
                step={25000}
                min={0}
                addonLeft={<span style={{ fontSize: "13px", fontWeight: 600 }}>Rp</span>}
                addonRight={<span style={{ fontSize: "13px" }}>,00</span>}
                helperText="Biaya konsultasi medis per sesi"
              />
              <InputNumber
                label="Berat Badan Pasien"
                defaultValue={68.5}
                step={0.5}
                precision={1}
                min={0}
                max={300}
                addonRight="kg"
                helperText="Timbangan klinik dewasa"
              />
              <InputNumber
                label="Kadar Saturasi Oksigen"
                defaultValue={98}
                min={0}
                max={100}
                step={1}
                addonRight="%"
                helperText="Rentang normal: 95% - 100%"
              />
              <InputNumber
                label="Nomor Kamar Pasien (withoutButton)"
                withoutButton={true}
                placeholder="Contoh: 402"
                helperText="withoutButton={true} menghilangkan button stepper, seperti input biasa"
              />
            </div>
          </div>
          <CodeSnippet code={CODE_UNITS} />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "28px" }}>
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">3. Status Validasi &amp; Kondisi Form</span>
          </div>
          <div className="ttdk-card-body">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
              <InputNumber
                label="Jumlah Kunjungan Sebelumnya"
                placeholder="Contoh: 3"
                optional={true}
                helperText="Opsional, kosongkan jika belum pernah periksa"
              />
              <InputNumber
                label="Denyut Jantung Pasien (BPM)"
                defaultValue={180}
                error={true}
                errorMessage="Nilai denyut jantung melebihi batas wajar (> 160 bpm)!"
              />
              <InputNumber
                label="Kapasitas Tempat Tidur (Disabled)"
                defaultValue={40}
                disabled={true}
                helperText="Data terkunci dan tidak dapat diubah"
              />
              <InputNumber
                label="Sinkronisasi Data Realtime (Loading)"
                defaultValue={25}
                loading={true}
                helperText="Memperbarui data antrean dari server..."
              />
            </div>
          </div>
          <CodeSnippet code={CODE_STATES} />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "28px" }}>
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">4. Skala Ukuran (Sizes: sm, md, lg)</span>
          </div>
          <div className="ttdk-card-body">
            <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "480px" }}>
              <InputNumber size="sm" label="Ukuran Small (sm: 36px)" defaultValue={10} addonRight="pcs" />
              <InputNumber size="md" label="Ukuran Medium (md: 48px - Standar)" defaultValue={25} addonRight="pcs" />
              <InputNumber size="lg" label="Ukuran Large (lg: 56px)" defaultValue={50} addonRight="pcs" />
            </div>
          </div>
          <CodeSnippet code={CODE_SIZES} />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "28px" }}>
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">5. Variasi Sudut Kelengkungan (Rounded)</span>
          </div>
          <div className="ttdk-card-body">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "20px" }}>
              <InputNumber rounded="none" label="Rounded None (0px)" defaultValue={1} />
              <InputNumber rounded="sm" label="Rounded Small (4px)" defaultValue={2} />
              <InputNumber rounded="md" label="Rounded Medium (8px - Default)" defaultValue={3} />
              <InputNumber rounded="lg" label="Rounded Large (12px)" defaultValue={4} />
              <InputNumber rounded="full" label="Rounded Full (Kapsul)" defaultValue={5} />
            </div>
          </div>
          <CodeSnippet code={CODE_ROUNDED} />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "28px" }}>
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">
              6. Kustomisasi Gaya &amp; Class Tailwind (Style &amp; Tailwind Classes)
            </span>
          </div>
          <div className="ttdk-card-body">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
              <InputNumber
                label="Kustomisasi Class Tailwind"
                defaultValue={5}
                error={true}
                errorMessage="Dosis melebihi rekomendasi faskes"
                helperText="Menggunakan class utility Tailwindcss"
                wrapperClass="!border-teal-500 focus-within:!border-teal-600 !shadow-sm"
                labelClass="!text-teal-700 dark:!text-teal-400 !font-semibold"
                inputClass="!text-teal-900 dark:!text-teal-100 !font-mono"
                controlsClass="!bg-teal-50 dark:!bg-teal-950/30"
                helperTextClass="!text-teal-600 dark:!text-teal-400"
                errorMessageClass="!text-rose-600 dark:!text-rose-400"
              />
              <InputNumber
                label="Kustomisasi Inline Styles"
                defaultValue={12}
                helperText="Menggunakan props style inline langsung"
                labelStyle={{ color: "#007788", fontWeight: 600 }}
                wrapperStyle={{ borderColor: "#007788", borderRadius: "12px" }}
                inputStyle={{ color: "#004455", fontWeight: 700 }}
                controlsStyle={{ backgroundColor: "#f0fdfa" }}
                helperTextStyle={{ color: "#007788" }}
              />
            </div>
          </div>
          <CodeSnippet code={CODE_STYLING} />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "28px" }}>
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">
              7. Pemisah Ribuan (Thousand Separator) &amp; Pembatasan Karakter
            </span>
          </div>
          <div className="ttdk-card-body">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
              <InputNumber
                id="input-num-demo-7-1"
                label="Jumlah Pasien (Auto-format Ribuan)"
                thousandSeparator={true}
                value={sep1}
                min={-100000}
                onValueChange={(v) => setSep1(v)}
                helperText={`Display: 1,000 | State: ${sep1 ?? "-"} (${typeof sep1})`}
              />
              <InputNumber
                id="input-num-demo-7-2"
                label="Tarif Pelayanan Rawat Inap"
                thousandSeparator={true}
                value={sep2}
                min={0}
                step={50000}
                addonLeft="Rp"
                onValueChange={(v) => setSep2(v)}
                helperText={`Display: 2,500,000 | State: ${sep2 ?? "-"} (${typeof sep2})`}
              />
              <InputNumber
                id="input-num-demo-7-3"
                label="Dosis Ekstrak Cair (Float)"
                thousandSeparator={true}
                precision={2}
                step={0.25}
                value={sep3}
                addonRight="ml"
                onValueChange={(v) => setSep3(v)}
                helperText={`Titik desimal, koma ribuan | State: ${sep3 ?? "-"}`}
              />
            </div>
          </div>
          <CodeSnippet code={CODE_SEPARATOR} />
        </div>
      </div>
    </ComponentDocPage>
  );
}

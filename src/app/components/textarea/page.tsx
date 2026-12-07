"use client";

import React from "react";
import { ComponentDocPage } from "@/components/docs/ComponentDocPage";
import { CodeSnippet } from "@/components/docs/CodeSnippet";
import Textarea from "@ttdk-design-system/library-react/web/textarea";
import "@ttdk-design-system/library-react/web/textarea/textarea.css";

const CODE_ANATOMY = `// 1. Anatomi Textarea, Label Wajib & Tag (Opsional)
import React from "react";
import Textarea from "@ttdk-design-system/library-react/web/textarea";

export default function TextareaAnatomyDemo() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
      <Textarea
        label="Keluhan Utama Pasien"
        optional={true}
        placeholder="Deskripsikan gejala yang dirasakan..."
        helperText="Informasi tambahan untuk dokter pemeriksa"
      />
      <Textarea
        label="Riwayat Alergi Obat"
        required={true}
        placeholder="Tuliskan daftar obat atau zat pemicu alergi..."
        helperText="Wajib diisi sebelum tindakan medis"
      />
    </div>
  );
}`;

const CODE_STATES = `// 2. Ragam Status Visual (Default, Filled, Error, Disabled)
import React from "react";
import Textarea from "@ttdk-design-system/library-react/web/textarea";

export default function TextareaStatesDemo() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
      <Textarea
        label="Status Default"
        placeholder="Placeholder teks awal..."
      />
      <Textarea
        label="Status Terisi (Filled)"
        defaultValue="Pasien mengeluhkan demam tinggi sejak 3 hari lalu disertai batuk kering."
      />
      <Textarea
        label="Status Validasi Gagal (Error)"
        defaultValue="Singkat"
        error={true}
        errorMessage="Deskripsi minimal berisi 20 karakter untuk rekam medis valid."
      />
      <Textarea
        label="Status Dinonaktifkan (Disabled)"
        defaultValue="Data anamnesis telah diverifikasi dan dikunci oleh dokter DPJP."
        disabled={true}
      />
    </div>
  );
}`;

const CODE_COUNT = `// 3. Penghitung Karakter (showCount) & Utilitas Tailwind
import React from "react";
import Textarea from "@ttdk-design-system/library-react/web/textarea";

export default function TextareaAdvancedDemo() {
  return (
    <Textarea
      label="Catatan Perkembangan Pasien Terintegrasi (CPPT)"
      placeholder="Ketik catatan SOAP secara rinci..."
      showCount={true}
      maxLength={500}
      wrapperClass="!border-teal-500"
      labelClass="!text-teal-800 !font-semibold"
      charCountClass="!text-slate-500"
      helperText="Pembaruan otomatis tersimpan ke server SatuSehat"
    />
  );
}`;

function TextareaShowcase() {
  return (
    <div className="ttdk-showcase-section">
      <div className="ttdk-card" style={{ marginBottom: "28px" }}>
        <div className="ttdk-card-head">
          <span className="ttdk-card-title">
            1. Anatomi Textarea, Label Wajib &amp; Tag (Opsional)
          </span>
        </div>
        <div className="ttdk-card-body" style={{ padding: "24px" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "20px",
            }}
          >
            <Textarea
              label="Keluhan Utama Pasien"
              optional
              placeholder="Deskripsikan gejala yang dirasakan..."
              helperText="Informasi tambahan untuk dokter pemeriksa"
            />
            <Textarea
              label="Riwayat Alergi Obat"
              required
              placeholder="Tuliskan daftar obat atau zat pemicu alergi..."
              helperText="Wajib diisi sebelum tindakan medis"
            />
          </div>
        </div>
        <CodeSnippet code={CODE_ANATOMY} />
      </div>

      <div className="ttdk-card" style={{ marginBottom: "28px" }}>
        <div className="ttdk-card-head">
          <span className="ttdk-card-title">
            2. Variasi Status Visual (Default, Filled, Error, Disable)
          </span>
        </div>
        <div className="ttdk-card-body" style={{ padding: "24px" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "20px",
            }}
          >
            <Textarea label="Status Default" placeholder="Placeholder teks awal..." />
            <Textarea
              label="Status Terisi (Filled)"
              defaultValue="Pasien mengeluhkan demam tinggi sejak 3 hari lalu disertai batuk kering."
            />
            <Textarea
              label="Status Validasi Gagal (Error)"
              defaultValue="Singkat"
              error
              errorMessage="Deskripsi minimal berisi 20 karakter untuk rekam medis valid."
            />
            <Textarea
              label="Status Dinonaktifkan (Disabled)"
              defaultValue="Data anamnesis telah diverifikasi dan dikunci oleh dokter DPJP."
              disabled
            />
          </div>
        </div>
        <CodeSnippet code={CODE_STATES} />
      </div>

      <div className="ttdk-card" style={{ marginBottom: "28px" }}>
        <div className="ttdk-card-head">
          <span className="ttdk-card-title">
            3. Penghitung Karakter (showCount) &amp; Kustomisasi Class / Tailwind
          </span>
        </div>
        <div className="ttdk-card-body" style={{ padding: "24px" }}>
          <div style={{ maxWidth: "640px", margin: "0 auto" }}>
            <Textarea
              label="Catatan Perkembangan Pasien Terintegrasi (CPPT)"
              placeholder="Ketik catatan SOAP secara rinci..."
              showCount
              maxLength={500}
              wrapperClass="!border-teal-500"
              labelClass="!text-teal-800 !font-semibold"
              charCountClass="!text-slate-500"
              helperText="Pembaruan otomatis tersimpan ke server SatuSehat"
            />
          </div>
        </div>
        <CodeSnippet code={CODE_COUNT} />
      </div>
    </div>
  );
}

export default function TextareaPage() {
  return (
    <ComponentDocPage
      title="Textarea"
      desc="Bidang masukan teks multi-baris dengan auto-expand dinamis, batas karakter maksimum, dan indikator error validasi."
      pkg="@ttdk-design-system/library-react/web/textarea"
    >
      <TextareaShowcase />
    </ComponentDocPage>
  );
}

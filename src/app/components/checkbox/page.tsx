"use client";

import React, { useState } from "react";
import Checkbox from "@ttdk-design-system/library-react/web/checkbox";
import "@ttdk-design-system/library-react/web/checkbox/checkbox.css";
import { ComponentDocPage } from "@/components/docs/ComponentDocPage";
import { CodeSnippet } from "@/components/docs/CodeSnippet";

const CODE_STATES = `// 1. Status Pilihan (Unchecked, Checked, Indeterminate, Disabled)
import React, { useState } from "react";
import Checkbox from "@ttdk-design-system/library-react/web/checkbox";
import "@ttdk-design-system/library-react/web/checkbox/checkbox.css";

export default function StatesDemo() {
  const [val1, setVal1] = useState(false);
  const [val2, setVal2] = useState(true);
  const [val3, setVal3] = useState(false);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <Checkbox label="Kondisi Kosong (Unchecked)" checked={val1} onChange={setVal1} />
      <Checkbox label="Kondisi Terpilih (Checked)" checked={val2} onChange={setVal2} />
      <Checkbox label="Kondisi Parsial (Indeterminate)" indeterminate={true} checked={val3} onChange={setVal3} />
      <Checkbox label="Kondisi Nonaktif (Indeterminate)" indeterminate={true} checked={false} disabled={true} />
      <Checkbox label="Kondisi Nonaktif (Disabled Checked)" disabled={true} checked={true} />
      <Checkbox label="Kondisi Nonaktif (Disabled Unchecked)" disabled={true} checked={false} />
    </div>
  );
}`;

const CODE_VARIANTS = `// 2. Varian Warna Semantik
import React from "react";
import Checkbox from "@ttdk-design-system/library-react/web/checkbox";
import "@ttdk-design-system/library-react/web/checkbox/checkbox.css";

export default function VariantsDemo() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px" }}>
      <Checkbox variant="primary" label="Primer (Teal)" checked={true} />
      <Checkbox variant="success" label="Sukses (Hijau)" checked={true} />
      <Checkbox variant="info" label="Info (Biru)" checked={true} />
      <Checkbox variant="warning" label="Peringatan (Kuning)" checked={true} />
      <Checkbox variant="danger" label="Bahaya (Merah)" checked={true} />
      <Checkbox variant="neutral" label="Netral (Abu-abu)" checked={true} />
    </div>
  );
}`;

const CODE_SIZES = `// 3. Skala Ukuran & Validasi Form Error
import React from "react";
import Checkbox from "@ttdk-design-system/library-react/web/checkbox";
import "@ttdk-design-system/library-react/web/checkbox/checkbox.css";

export default function SizesDemo() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <Checkbox size="sm" label="Ukuran Kecil (sm - 16px)" checked={true} />
      <Checkbox
        size="md"
        label="Ukuran Sedang (md - 20px) dengan Keterangan"
        description="Keterangan deskripsi tambahan membantu pengguna memahami implikasi pilihan ini."
        checked={true}
      />
      <Checkbox size="lg" label="Ukuran Besar (lg - 24px)" checked={true} />
      <Checkbox
        label="Persetujuan Kebijakan Privasi & Rekam Medis"
        required={true}
        error={true}
        errorMessage="Kolom ini wajib dicentang untuk memproses data rekam medis pasien."
        checked={false}
      />
    </div>
  );
}`;

export default function CheckboxDocPage() {
  const [val1, setVal1] = useState(false);
  const [val2, setVal2] = useState(true);
  const [val3, setVal3] = useState(false);

  return (
    <ComponentDocPage
      title="Checkbox"
      desc="Elemen kontrol pemilihan biner dan status parsial (indeterminate) dengan aksesibilitas keyboard dan tema terstandar."
      pkg="@ttdk-design-system/library-react/web/checkbox"
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">
              1. Status Pilihan (Unchecked, Checked, Indeterminate, Disabled)
            </div>
          </div>
          <div className="ttdk-card-body">
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <Checkbox label="Kondisi Kosong (Unchecked)" checked={val1} onChange={setVal1} />
              <Checkbox label="Kondisi Terpilih (Checked)" checked={val2} onChange={setVal2} />
              <Checkbox label="Kondisi Parsial (Indeterminate)" indeterminate={true} checked={val3} onChange={setVal3} />
              <Checkbox label="Kondisi Nonaktif (Indeterminate)" indeterminate={true} checked={false} disabled={true} />
              <Checkbox label="Kondisi Nonaktif (Disabled Checked)" disabled={true} checked={true} />
              <Checkbox label="Kondisi Nonaktif (Disabled Unchecked)" disabled={true} checked={false} />
            </div>
          </div>
          <CodeSnippet code={CODE_STATES} />
        </div>

        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">2. Varian Warna Semantik</div>
          </div>
          <div className="ttdk-card-body">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px" }}>
              <Checkbox variant="primary" label="Primer (Teal)" checked={true} />
              <Checkbox variant="success" label="Sukses (Hijau)" checked={true} />
              <Checkbox variant="info" label="Info (Biru)" checked={true} />
              <Checkbox variant="warning" label="Peringatan (Kuning)" checked={true} />
              <Checkbox variant="danger" label="Bahaya (Merah)" checked={true} />
              <Checkbox variant="neutral" label="Netral (Abu-abu)" checked={true} />
            </div>
          </div>
          <CodeSnippet code={CODE_VARIANTS} />
        </div>

        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">3. Skala Ukuran &amp; Validasi Form Error</div>
          </div>
          <div className="ttdk-card-body">
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <Checkbox size="sm" label="Ukuran Kecil (sm - 16px)" checked={true} />
              <Checkbox
                size="md"
                label="Ukuran Sedang (md - 20px) dengan Keterangan"
                description="Keterangan deskripsi tambahan membantu pengguna memahami implikasi pilihan ini."
                checked={true}
              />
              <Checkbox size="lg" label="Ukuran Besar (lg - 24px)" checked={true} />
              <Checkbox
                label="Persetujuan Kebijakan Privasi & Rekam Medis"
                required={true}
                error={true}
                errorMessage="Kolom ini wajib dicentang untuk memproses data rekam medis pasien."
                checked={false}
              />
            </div>
          </div>
          <CodeSnippet code={CODE_SIZES} />
        </div>
      </div>
    </ComponentDocPage>
  );
}

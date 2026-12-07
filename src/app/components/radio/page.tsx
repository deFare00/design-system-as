"use client";

import React, { useState } from "react";
import Radio from "@ttdk-design-system/library-react/web/radio";
import "@ttdk-design-system/library-react/web/radio/radio.css";
import { ComponentDocPage } from "@/components/docs/ComponentDocPage";
import { CodeSnippet } from "@/components/docs/CodeSnippet";

const PAYMENT_OPTIONS = [
  { value: "bpjs", label: "BPJS Kesehatan", description: "Layanan jaminan kesehatan nasional." },
  { value: "mandiri", label: "Mandiri / Umum", description: "Pembayaran mandiri atau asuransi swasta." },
  { value: "asuransi", label: "Asuransi Swasta", description: "Kerjasama dengan asuransi swasta tertentu." },
];

const CODE_STATES = `// 1. Status Pilihan (Unchecked, Checked, Disabled)
import React, { useState } from "react";
import Radio from "@ttdk-design-system/library-react/web/radio";
import "@ttdk-design-system/library-react/web/radio/radio.css";

export default function StatesDemo() {
  const [selected, setSelected] = useState("b");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <Radio name="demo" value="a" label="Kondisi Kosong (Unchecked)" checked={selected === "a"} onChange={() => setSelected("a")} />
      <Radio name="demo" value="b" label="Kondisi Terpilih (Checked)" checked={selected === "b"} onChange={() => setSelected("b")} />
      <Radio name="demo" value="c" label="Kondisi Nonaktif Terpilih (Disabled Checked)" checked={true} disabled={true} />
      <Radio name="demo" value="d" label="Kondisi Nonaktif (Disabled Unchecked)" checked={false} disabled={true} />
    </div>
  );
}`;

const CODE_VARIANTS = `// 2. Varian Warna Semantik
import React from "react";
import Radio from "@ttdk-design-system/library-react/web/radio";
import "@ttdk-design-system/library-react/web/radio/radio.css";

export default function VariantsDemo() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px" }}>
      <Radio variant="primary" name="v" value="primary" label="Primer (Teal)" checked={true} />
      <Radio variant="success" name="v" value="success" label="Sukses (Hijau)" checked={true} />
      <Radio variant="info" name="v" value="info" label="Info (Biru)" checked={true} />
      <Radio variant="warning" name="v" value="warning" label="Peringatan (Kuning)" checked={true} />
      <Radio variant="danger" name="v" value="danger" label="Bahaya (Merah)" checked={true} />
      <Radio variant="neutral" name="v" value="neutral" label="Netral (Abu-abu)" checked={true} />
    </div>
  );
}`;

const CODE_SIZES = `// 3. Skala Ukuran & Validasi Form Error
import React from "react";
import Radio from "@ttdk-design-system/library-react/web/radio";
import "@ttdk-design-system/library-react/web/radio/radio.css";

export default function SizesDemo() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <Radio name="sz" value="sm" size="sm" label="Ukuran Kecil (sm - 16px)" checked={true} />
      <Radio
        name="sz"
        value="md"
        size="md"
        label="Ukuran Sedang (md - 18px) dengan Keterangan"
        description="Keterangan deskripsi tambahan membantu pengguna memahami pilihan ini."
        checked={true}
      />
      <Radio name="sz" value="lg" size="lg" label="Ukuran Besar (lg - 22px)" checked={true} />
      <Radio
        name="sz"
        value="err"
        label="Persetujuan Kebijakan Privasi & Rekam Medis"
        required={true}
        error={true}
        errorMessage="Pilihan ini wajib dipilih untuk memproses data rekam medis pasien."
        checked={false}
      />
    </div>
  );
}`;

const CODE_GROUP = `// 4. Radio Group (Satu Pilihan dari Beberapa Opsi)
import React, { useState } from "react";
import Radio from "@ttdk-design-system/library-react/web/radio";
import "@ttdk-design-system/library-react/web/radio/radio.css";

const options = [
  { value: "bpjs", label: "BPJS Kesehatan", description: "Layanan jaminan kesehatan nasional." },
  { value: "mandiri", label: "Mandiri / Umum", description: "Pembayaran mandiri atau asuransi swasta." },
  { value: "asuransi", label: "Asuransi Swasta", description: "Kerjasama dengan asuransi swasta tertentu." },
];

export default function RadioGroupDemo() {
  const [selected, setSelected] = useState("bpjs");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      {options.map((opt) => (
        <Radio
          key={opt.value}
          name="pembayaran"
          value={opt.value}
          label={opt.label}
          description={opt.description}
          checked={selected === opt.value}
          onChange={() => setSelected(opt.value)}
        />
      ))}
    </div>
  );
}`;

export default function RadioDocPage() {
  const [stateSel, setStateSel] = useState("b");
  const [groupSel, setGroupSel] = useState("bpjs");

  return (
    <ComponentDocPage
      title="Radio"
      desc="Elemen kontrol pemilihan tunggal dari sekumpulan opsi dengan aksesibilitas keyboard, grouping via name, dan tema terstandar."
      pkg="@ttdk-design-system/library-react/web/radio"
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">
              1. Status Pilihan (Unchecked, Checked, Disabled)
            </div>
          </div>
          <div className="ttdk-card-body">
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <Radio
                name="demo-states"
                value="a"
                label="Kondisi Kosong (Unchecked)"
                checked={stateSel === "a"}
                onChange={() => setStateSel("a")}
              />
              <Radio
                name="demo-states"
                value="b"
                label="Kondisi Terpilih (Checked)"
                checked={stateSel === "b"}
                onChange={() => setStateSel("b")}
              />
              <Radio
                name="demo-states"
                value="c"
                label="Kondisi Nonaktif Terpilih (Disabled Checked)"
                checked={true}
                disabled={true}
              />
              <Radio
                name="demo-states"
                value="d"
                label="Kondisi Nonaktif (Disabled Unchecked)"
                checked={false}
                disabled={true}
              />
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
              <Radio variant="primary" name="variants" value="primary" label="Primer (Teal)" checked={true} />
              <Radio variant="success" name="variants" value="success" label="Sukses (Hijau)" checked={true} />
              <Radio variant="info" name="variants" value="info" label="Info (Biru)" checked={true} />
              <Radio variant="warning" name="variants" value="warning" label="Peringatan (Kuning)" checked={true} />
              <Radio variant="danger" name="variants" value="danger" label="Bahaya (Merah)" checked={true} />
              <Radio variant="neutral" name="variants" value="neutral" label="Netral (Abu-abu)" checked={true} />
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
              <Radio name="sizes" value="sm" size="sm" label="Ukuran Kecil (sm - 16px)" checked={true} />
              <Radio
                name="sizes"
                value="md"
                size="md"
                label="Ukuran Sedang (md - 18px) dengan Keterangan"
                description="Keterangan deskripsi tambahan membantu pengguna memahami pilihan ini."
                checked={true}
              />
              <Radio name="sizes" value="lg" size="lg" label="Ukuran Besar (lg - 22px)" checked={true} />
              <Radio
                name="sizes"
                value="err"
                label="Persetujuan Kebijakan Privasi & Rekam Medis"
                required={true}
                error={true}
                errorMessage="Pilihan ini wajib dipilih untuk memproses data rekam medis pasien."
                checked={false}
              />
            </div>
          </div>
          <CodeSnippet code={CODE_SIZES} />
        </div>

        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">
              4. Radio Group (Satu Pilihan dari Beberapa Opsi)
            </div>
          </div>
          <div className="ttdk-card-body">
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {PAYMENT_OPTIONS.map((opt) => (
                <Radio
                  key={opt.value}
                  name="pembayaran"
                  value={opt.value}
                  label={opt.label}
                  description={opt.description}
                  checked={groupSel === opt.value}
                  onChange={() => setGroupSel(opt.value)}
                />
              ))}
            </div>
          </div>
          <CodeSnippet code={CODE_GROUP} />
        </div>
      </div>
    </ComponentDocPage>
  );
}

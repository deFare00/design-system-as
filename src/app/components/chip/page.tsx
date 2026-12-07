"use client";

import React, { useState } from "react";
import Chip from "@ttdk-design-system/library-react/web/chip";
import "@ttdk-design-system/library-react/web/chip/chip.css";
import { ComponentDocPage } from "@/components/docs/ComponentDocPage";
import { CodeSnippet } from "@/components/docs/CodeSnippet";

const CODE_FILTER = `// 1. Filter Chips Interaktif (Klik untuk Memilih)
import React, { useState } from "react";
import Chip from "@ttdk-design-system/library-react/web/chip";
import "@ttdk-design-system/library-react/web/chip/chip.css";

export default function FilterDemo() {
  const [selectedPoli, setSelectedPoli] = useState<string[]>(["umum", "anak"]);

  const toggle = (val: string) => {
    setSelectedPoli(prev =>
      prev.includes(val) ? prev.filter(x => x !== val) : [...prev, val]
    );
  };

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
      <Chip label="Poli Umum" selected={selectedPoli.includes("umum")} onClick={() => toggle("umum")} />
      <Chip label="Poli Gigi & Mulut" selected={selectedPoli.includes("gigi")} onClick={() => toggle("gigi")} />
      <Chip label="Poli Anak" selected={selectedPoli.includes("anak")} onClick={() => toggle("anak")} />
      <Chip label="Poli Jantung" selected={selectedPoli.includes("jantung")} onClick={() => toggle("jantung")} />
      <Chip label="Laboratorium" selected={selectedPoli.includes("lab")} onClick={() => toggle("lab")} />
    </div>
  );
}`;

const CODE_VARIANTS = `// 2. Varian Warna Semantik (Kondisi Terpilih)
import React from "react";
import Chip from "@ttdk-design-system/library-react/web/chip";
import "@ttdk-design-system/library-react/web/chip/chip.css";

export default function VariantsDemo() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center" }}>
      <Chip variant="primary" label="Primer (Teal)" selected={true} />
      <Chip variant="success" label="Sukses (Hijau)" selected={true} />
      <Chip variant="info" label="Info (Biru)" selected={true} />
      <Chip variant="warning" label="Peringatan (Kuning)" selected={true} />
      <Chip variant="danger" label="Bahaya (Merah)" selected={true} />
      <Chip variant="neutral" label="Netral (Abu-abu)" selected={true} />
    </div>
  );
}`;

const CODE_CLOSABLE = `// 3. Input Tags / Closable (Tombol Hapus ✕)
import React, { useState } from "react";
import Chip from "@ttdk-design-system/library-react/web/chip";
import "@ttdk-design-system/library-react/web/chip/chip.css";

export default function ClosableDemo() {
  const [tags, setTags] = useState(["BPJS Kesehatan", "Rawat Jalan", "Faskes Tingkat 1", "Rujukan"]);

  const removeTag = (t: string) => setTags(tags.filter(x => x !== t));

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
      {tags.map(t => (
        <Chip key={t} label={t} closable={true} onClose={() => removeTag(t)} />
      ))}
    </div>
  );
}`;

const INITIAL_TAGS = ["BPJS Kesehatan", "Rawat Jalan", "Faskes Tingkat 1", "Rujukan"];

export default function ChipDocPage() {
  const [selectedPoli, setSelectedPoli] = useState<string[]>(["umum", "anak"]);
  const [tags, setTags] = useState<string[]>(INITIAL_TAGS);

  const toggle = (val: string) => {
    setSelectedPoli((prev) =>
      prev.includes(val) ? prev.filter((x) => x !== val) : [...prev, val]
    );
  };

  return (
    <ComponentDocPage
      title="Chip"
      desc="Elemen interaktif kompak untuk filter pilihan ganda, tag data terpilih, dan input entitas yang dapat dihapus."
      pkg="@ttdk-design-system/library-react/web/chip"
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">
              1. Filter Chips Interaktif (Klik untuk Memilih)
            </div>
          </div>
          <div className="ttdk-card-body">
            <div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                <Chip label="Poli Umum" selected={selectedPoli.includes("umum")} onClick={() => toggle("umum")} />
                <Chip label="Poli Gigi & Mulut" selected={selectedPoli.includes("gigi")} onClick={() => toggle("gigi")} />
                <Chip label="Poli Anak" selected={selectedPoli.includes("anak")} onClick={() => toggle("anak")} />
                <Chip label="Poli Jantung" selected={selectedPoli.includes("jantung")} onClick={() => toggle("jantung")} />
                <Chip label="Laboratorium" selected={selectedPoli.includes("lab")} onClick={() => toggle("lab")} />
              </div>
              <div style={{ marginTop: "12px", fontSize: "12px", color: "var(--ttdk-text-secondary, #666)" }}>
                Filter Aktif: <strong>{selectedPoli.join(", ") || "Tidak ada"}</strong>
              </div>
            </div>
          </div>
          <CodeSnippet code={CODE_FILTER} />
        </div>

        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">
              2. Varian Warna Semantik (Kondisi Terpilih)
            </div>
          </div>
          <div className="ttdk-card-body">
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center" }}>
              <Chip variant="primary" label="Primer (Teal)" selected={true} />
              <Chip variant="success" label="Sukses (Hijau)" selected={true} />
              <Chip variant="info" label="Info (Biru)" selected={true} />
              <Chip variant="warning" label="Peringatan (Kuning)" selected={true} />
              <Chip variant="danger" label="Bahaya (Merah)" selected={true} />
              <Chip variant="neutral" label="Netral (Abu-abu)" selected={true} />
            </div>
          </div>
          <CodeSnippet code={CODE_VARIANTS} />
        </div>

        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">
              3. Input Tags / Closable (Tombol Hapus ✕)
            </div>
          </div>
          <div className="ttdk-card-body">
            <div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                {tags.map((t) => (
                  <Chip
                    key={t}
                    label={t}
                    closable={true}
                    onClose={() => setTags((prev) => prev.filter((x) => x !== t))}
                  />
                ))}
              </div>
              {tags.length === 0 && (
                <div style={{ marginTop: "12px" }}>
                  <button
                    type="button"
                    className="ttdk-tab-btn"
                    onClick={() => setTags(INITIAL_TAGS)}
                  >
                    Reset Daftar Tag
                  </button>
                </div>
              )}
            </div>
          </div>
          <CodeSnippet code={CODE_CLOSABLE} />
        </div>
      </div>
    </ComponentDocPage>
  );
}

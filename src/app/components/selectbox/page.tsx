"use client";

import * as React from "react";
import { useState } from "react";
import { ComponentDocPage } from "@/components/docs/ComponentDocPage";
import { CodeSnippet } from "@/components/docs/CodeSnippet";
import Selectbox from "@ttdk-design-system/library-react/web/selectbox";
import "@ttdk-design-system/library-react/web/selectbox/selectbox.css";

const singleOptions = [
  { label: "Rawat Jalan Tingkat Pertama (RJTP)", value: "1" },
  { label: "Rawat Inap Tingkat Lanjutan (RITL)", value: "2" },
  { label: "Instalasi Gawat Darurat (IGD 24 Jam)", value: "3" },
  { label: "Pemeriksaan Medical Check Up (MCU)", value: "4" },
  { label: "Layanan Farmasi & Pengambilan Resep", value: "5" },
];

const multiOptions = [
  { label: "BPJS Kesehatan / JKN", value: "1" },
  { label: "Asuransi Swasta Komersial", value: "2" },
  { label: "Pasien Umum / Mandiri", value: "3" },
  { label: "Jaminan Perusahaan Mitra", value: "4" },
  { label: "Program Bantuan Pemerintah", value: "5" },
];

const searchOptions = [
  { label: "Pemeriksaan Kesehatan Umum", value: "umum" },
  { label: "Poli Spesialis Gigi & Mulut", value: "gigi" },
  { label: "Laboratorium & Tes Darah", value: "lab" },
  { label: "Radiologi & Diagnostik Digital", value: "radiologi" },
  { label: "Fisioterapi & Rehabilitasi Medis", value: "fisioterapi" },
];

const CODE_SINGLE = `// 1. Single Select (Pilihan Tunggal)
import * as React from 'react';
import Selectbox from '@ttdk-design-system/library-react/selectbox';
import '@ttdk-design-system/library-react/selectbox/selectbox.css';

const options = [
  { label: 'Rawat Jalan Tingkat Pertama (RJTP)', value: '1' },
  { label: 'Rawat Inap Tingkat Lanjutan (RITL)', value: '2' },
  { label: 'Instalasi Gawat Darurat (IGD 24 Jam)', value: '3' },
  { label: 'Pemeriksaan Medical Check Up (MCU)', value: '4' },
  { label: 'Layanan Farmasi & Pengambilan Resep', value: '5' },
];

export default function SingleSelectDemo() {
  const [selected, setSelected] = React.useState('4');

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
      {/* Kondisi Tertutup (Closed) */}
      <Selectbox
        label="Jenis Layanan Faskes"
        placeholder="Pilih jenis layanan..."
        options={options}
        block={true}
      />

      {/* Dengan Opsi Terpilih & Indikator Centang */}
      <Selectbox
        label="Jenis Layanan Terpilih"
        placeholder="Pilih jenis layanan..."
        options={options}
        value={selected}
        onChange={(val) => setSelected(val)}
        block={true}
      />
    </div>
  );
}`;

const CODE_MULTI = `// 2. Multi-Select (Pilihan Jamak dengan Chips, Checkbox & Action Footer)
import * as React from 'react';
import Selectbox from '@ttdk-design-system/library-react/selectbox';
import '@ttdk-design-system/library-react/selectbox/selectbox.css';

const options = [
  { label: 'BPJS Kesehatan / JKN', value: '1' },
  { label: 'Asuransi Swasta Komersial', value: '2' },
  { label: 'Pasien Umum / Mandiri', value: '3' },
  { label: 'Jaminan Perusahaan Mitra', value: '4' },
  { label: 'Program Bantuan Pemerintah', value: '5' },
];

export default function MultiSelectDemo() {
  const [selectedItems, setSelectedItems] = React.useState(['1', '2', '3']);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
      {/* Multi-Select dengan Chips Terpilih */}
      <Selectbox
        label="Metode Penjaminan Pasien"
        placeholder="Pilih penjamin..."
        multiple={true}
        options={options}
        value={selectedItems}
        onChange={(val) => setSelectedItems(val)}
        applyText="Terapkan"
        resetText="Reset"
        block={true}
      />

      {/* Multi-Select Kosong (Placeholder) */}
      <Selectbox
        label="Kategori Penjamin Tambahan"
        placeholder="Pilih penjamin..."
        multiple={true}
        options={options}
        applyText="Terapkan"
        resetText="Reset"
        block={true}
      />
    </div>
  );
}`;

const CODE_SEARCH = `// 3. Searchable Select (Pencarian Filter Dropdown)
import * as React from 'react';
import Selectbox from '@ttdk-design-system/library-react/selectbox';
import '@ttdk-design-system/library-react/selectbox/selectbox.css';

const options = [
  { label: 'Pemeriksaan Kesehatan Umum', value: 'umum' },
  { label: 'Poli Spesialis Gigi & Mulut', value: 'gigi' },
  { label: 'Laboratorium & Tes Darah', value: 'lab' },
  { label: 'Radiologi & Diagnostik Digital', value: 'radiologi' },
  { label: 'Fisioterapi & Rehabilitasi Medis', value: 'fisioterapi' },
];

export default function SearchableSelectDemo() {
  const [selectedService, setSelectedService] = React.useState('gigi');

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
      {/* Searchable Single Select */}
      <Selectbox
        label="Poli / Layanan Medis"
        placeholder="Pilih poli spesialis..."
        searchable={true}
        searchPlaceholder="Ketik untuk mencari poli..."
        options={options}
        value={selectedService}
        onChange={(val) => setSelectedService(val)}
        block={true}
      />

      {/* Searchable Multi-Select */}
      <Selectbox
        label="Pemeriksaan Lanjutan"
        placeholder="Pilih beberapa layanan..."
        searchable={true}
        multiple={true}
        searchPlaceholder="Cari layanan..."
        options={options}
        block={true}
      />
    </div>
  );
}`;

const CODE_STATES = `// 4. Visual States (Default, Error, Disabled, Loading, Clearable)
import * as React from 'react';
import Selectbox from '@ttdk-design-system/library-react/selectbox';
import '@ttdk-design-system/library-react/selectbox/selectbox.css';

const options = [
  { label: 'Rawat Jalan Tingkat Pertama (RJTP)', value: '1' },
  { label: 'Rawat Inap Tingkat Lanjutan (RITL)', value: '2' },
];

export default function SelectboxStatesDemo() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
      {/* 1. Default State */}
      <Selectbox label="Status Default" placeholder="Pilih opsi..." options={options} block={true} />

      {/* 2. Error State */}
      <Selectbox
        label="Status Validasi Gagal"
        placeholder="Pilih opsi..."
        error={true}
        errorMessage="Wajib memilih opsi layanan faskes"
        options={options}
        block={true}
      />

      {/* 3. Disabled State */}
      <Selectbox
        label="Status Nonaktif"
        placeholder="Pilih opsi..."
        disabled={true}
        options={options}
        block={true}
      />

      {/* 4. Loading State */}
      <Selectbox
        label="Status Memuat"
        placeholder="Memuat data faskes..."
        loading={true}
        options={options}
        block={true}
      />

      {/* 5. Clearable State */}
      <Selectbox
        label="Bisa Dihapus (Clearable)"
        placeholder="Pilih opsi..."
        clearable={true}
        defaultValue="2"
        options={options}
        block={true}
      />

      {/* 6. Label Opsional & Helper Text */}
      <Selectbox
        label="Layanan Pendamping"
        optional={true}
        helperText="Pilihan ini bersifat opsional"
        placeholder="Pilih jika diperlukan..."
        options={options}
        block={true}
      />
    </div>
  );
}`;

function SelectboxShowcase() {
  const [singleVal, setSingleVal] = useState("4");
  const [multiVal, setMultiVal] = useState<string[]>(["1", "2", "3"]);
  const [searchVal, setSearchVal] = useState("gigi");

  return (
    <div className="ttdk-showcase-section">
      <div className="ttdk-card" style={{ marginBottom: "28px" }}>
        <div className="ttdk-card-head">
          <span className="ttdk-card-title">1. Single Select (Pilihan Tunggal)</span>
        </div>
        <div className="ttdk-card-body" style={{ padding: "24px" }}>
          <div className="ttdk-preview-grid">
            <div className="ttdk-card-demo">
              <div className="ttdk-demo-label">Kondisi Tertutup (Closed)</div>
              <Selectbox
                label="Jenis Layanan Faskes"
                placeholder="Pilih jenis layanan..."
                options={singleOptions}
                block
              />
            </div>
            <div className="ttdk-card-demo">
              <div className="ttdk-demo-label">Dengan Opsi Terpilih &amp; Indikator Centang</div>
              <Selectbox
                label="Jenis Layanan Terpilih"
                placeholder="Pilih jenis layanan..."
                options={singleOptions}
                value={singleVal}
                onChange={(val) => setSingleVal(val)}
                block
              />
            </div>
          </div>
        </div>
        <CodeSnippet code={CODE_SINGLE} />
      </div>

      <div className="ttdk-card" style={{ marginBottom: "28px" }}>
        <div className="ttdk-card-head">
          <span className="ttdk-card-title">
            2. Multi-Select (Pilihan Jamak dengan Chips, Checkbox &amp; Action Footer)
          </span>
        </div>
        <div className="ttdk-card-body" style={{ padding: "24px" }}>
          <div className="ttdk-preview-grid">
            <div className="ttdk-card-demo">
              <div className="ttdk-demo-label">Multi-Select dengan Chips Terpilih</div>
              <Selectbox
                label="Metode Penjaminan Pasien"
                placeholder="Pilih penjamin..."
                multiple
                options={multiOptions}
                value={multiVal}
                onChange={(val) => setMultiVal(val)}
                applyText="Terapkan"
                resetText="Reset"
                block
              />
            </div>
            <div className="ttdk-card-demo">
              <div className="ttdk-demo-label">Multi-Select Kosong (Placeholder)</div>
              <Selectbox
                label="Kategori Penjamin Tambahan"
                placeholder="Pilih penjamin..."
                multiple
                options={multiOptions}
                applyText="Terapkan"
                resetText="Reset"
                block
              />
            </div>
          </div>
        </div>
        <CodeSnippet code={CODE_MULTI} />
      </div>

      <div className="ttdk-card" style={{ marginBottom: "28px" }}>
        <div className="ttdk-card-head">
          <span className="ttdk-card-title">3. Searchable Select (Pencarian Filter Dropdown)</span>
        </div>
        <div className="ttdk-card-body" style={{ padding: "24px" }}>
          <div className="ttdk-preview-grid">
            <div className="ttdk-card-demo">
              <div className="ttdk-demo-label">Searchable Single Select</div>
              <Selectbox
                label="Poli / Layanan Medis"
                placeholder="Pilih poli spesialis..."
                searchable
                searchPlaceholder="Ketik untuk mencari poli..."
                options={searchOptions}
                value={searchVal}
                onChange={(val) => setSearchVal(val)}
                block
              />
            </div>
            <div className="ttdk-card-demo">
              <div className="ttdk-demo-label">Searchable Multi-Select</div>
              <Selectbox
                label="Pemeriksaan Lanjutan"
                placeholder="Pilih beberapa layanan..."
                searchable
                multiple
                searchPlaceholder="Cari layanan..."
                options={searchOptions}
                block
              />
            </div>
          </div>
        </div>
        <CodeSnippet code={CODE_SEARCH} />
      </div>

      <div className="ttdk-card" style={{ marginBottom: "28px" }}>
        <div className="ttdk-card-head">
          <span className="ttdk-card-title">
            4. Visual States (Default, Filled, Error, Disabled, Loading)
          </span>
        </div>
        <div className="ttdk-card-body" style={{ padding: "24px" }}>
          <div
            className="ttdk-preview-grid"
            style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}
          >
            <div className="ttdk-card-demo">
              <div className="ttdk-demo-label">1. Default State (Placeholder)</div>
              <Selectbox
                label="Status Default"
                placeholder="Pilih opsi..."
                options={singleOptions}
                block
              />
            </div>
            <div className="ttdk-card-demo">
              <div className="ttdk-demo-label">2. Error State (#FF3A39)</div>
              <Selectbox
                label="Status Validasi Gagal"
                placeholder="Pilih opsi..."
                error
                errorMessage="Wajib memilih opsi layanan faskes"
                options={singleOptions}
                block
              />
            </div>
            <div className="ttdk-card-demo">
              <div className="ttdk-demo-label">3. Disabled State (#E4E5E7)</div>
              <Selectbox
                label="Status Nonaktif"
                placeholder="Pilih opsi..."
                disabled
                options={singleOptions}
                block
              />
            </div>
            <div className="ttdk-card-demo">
              <div className="ttdk-demo-label">4. Loading State (Spinner)</div>
              <Selectbox
                label="Status Memuat"
                placeholder="Memuat data faskes..."
                loading
                options={singleOptions}
                block
              />
            </div>
            <div className="ttdk-card-demo">
              <div className="ttdk-demo-label">5. Clearable State (Tombol Hapus ✕)</div>
              <Selectbox
                label="Bisa Dihapus (Clearable)"
                placeholder="Pilih opsi..."
                clearable
                options={singleOptions}
                defaultValue="2"
                block
              />
            </div>
            <div className="ttdk-card-demo">
              <div className="ttdk-demo-label">6. Label Opsional &amp; Helper Text</div>
              <Selectbox
                label="Layanan Pendamping"
                optional
                helperText="Pilihan ini bersifat opsional"
                placeholder="Pilih jika diperlukan..."
                options={singleOptions}
                block
              />
            </div>
          </div>
        </div>
        <CodeSnippet code={CODE_STATES} />
      </div>

      <style>{`
        .ttdk-preview-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 24px;
          align-items: flex-start;
        }
        .ttdk-card-demo {
          display: flex;
          flex-direction: column;
          gap: 8px;
          width: 100%;
        }
        .ttdk-demo-label {
          font-size: 12px;
          font-weight: 600;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .dark .ttdk-demo-label {
          color: #94a3b8;
        }
      `}</style>
    </div>
  );
}

export default function SelectboxPage() {
  return (
    <ComponentDocPage
      title="Selectbox / Dropdown"
      desc="Dropdown seleksi canggih dengan pencarian live search, auto-flip viewport, multi-select chip responsif, dan tombol clear terintegrasi."
      pkg="@ttdk-design-system/library-react/web/selectbox"
    >
      <SelectboxShowcase />
    </ComponentDocPage>
  );
}

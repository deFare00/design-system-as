"use client";

import React, { useState } from "react";
import Dropdown from "@ttdk-design-system/library-react/web/dropdown";
import Button from "@ttdk-design-system/library-react/web/button";
import "@ttdk-design-system/library-react/web/dropdown/dropdown.css";
import "@ttdk-design-system/library-react/web/button/button.css";
import { ComponentDocPage } from "@/components/docs/ComponentDocPage";
import { CodeSnippet } from "@/components/docs/CodeSnippet";

const DATASET_OPTIONS = [
  { label: "Unduh File CSV (.csv)", value: "csv", description: "Cocok untuk analisis data & Python/Pandas" },
  { label: "Unduh Lembar Kerja Excel (.xlsx)", value: "xlsx", description: "Kompatibel dengan Microsoft Excel & Google Sheets" },
  { label: "Unduh Dokumen Laporan (.pdf)", value: "pdf", description: "Format siap cetak ringkasan visual" },
  { label: "Ekspor Data JSON (.json)", value: "json", description: "Data mentah terstruktur untuk integrasi API" },
];

const ACTION_MENU_OPTIONS = [
  {
    label: "Lihat Detail Data",
    value: "view",
    description: "Buka pratinjau dataset lengkap",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}>
        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    label: "Sunting Metadata",
    value: "edit",
    description: "Ubah judul, tags, dan deskripsi publik",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}>
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
      </svg>
    ),
  },
  {
    label: "Duplikasi Dataset",
    value: "duplicate",
    description: "Buat salinan baru di workspace pribadi",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}>
        <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
        <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
      </svg>
    ),
  },
  {
    label: "Hapus Dataset",
    value: "delete",
    description: "Data akan dihapus secara permanen dari server",
    danger: true,
    divider: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}>
        <path d="M3 6h18" />
        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
      </svg>
    ),
  },
];

const CODE_TRIGGER = `// 1. Tombol Aksi Dropdown (Custom Trigger Slot Button)
import * as React from 'react';
import Dropdown from '@ttdk-design-system/library-react/dropdown';
import Button from '@ttdk-design-system/library-react/button';
import '@ttdk-design-system/library-react/dropdown/dropdown.css';
import '@ttdk-design-system/library-react/button/button.css';

const datasetOptions = [
  { label: 'Unduh File CSV (.csv)', value: 'csv', description: 'Cocok untuk analisis data & Python/Pandas' },
  { label: 'Unduh Lembar Kerja Excel (.xlsx)', value: 'xlsx', description: 'Kompatibel dengan Microsoft Excel & Google Sheets' },
  { label: 'Unduh Dokumen Laporan (.pdf)', value: 'pdf', description: 'Format siap cetak ringkasan visual' },
  { label: 'Ekspor Data JSON (.json)', value: 'json', description: 'Data mentah terstruktur untuk integrasi API' },
];

export default function ActionDropdownDemo() {
  const [selectedFormat, setSelectedFormat] = React.useState('csv');

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
      {/* 1. Custom Trigger dengan Button Primary */}
      <Dropdown
        options={datasetOptions}
        onSelect={(opt) => setSelectedFormat(String(opt.value))}
      >
        <Button variant="primary" size="md">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18, marginRight: 6 }}>
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          <span>Unduh Data</span>
        </Button>
      </Dropdown>

      {/* 2. Custom Trigger dengan Button Outline */}
      <Dropdown
        options={datasetOptions}
        onSelect={(opt) => setSelectedFormat(String(opt.value))}
      >
        <Button variant="primary" size="md">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18, marginRight: 6 }}>
            <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
            <polyline points="16 6 12 2 8 6" />
            <line x1="12" y1="2" x2="12" y2="15" />
          </svg>
          <span>Ekspor Format</span>
        </Button>
      </Dropdown>

      {/* 3. Custom Trigger dengan Button Text */}
      <Dropdown
        options={datasetOptions}
        onSelect={(opt) => setSelectedFormat(String(opt.value))}
      >
        <Button appearance="ghost" variant="primary" size="md">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18, marginRight: 6 }}>
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          <span>Unduh Berkas</span>
        </Button>
      </Dropdown>
    </div>
  );
}`;

const CODE_FORM = `// 2. Dropdown Form Standar (Gaya Selectbox)
import * as React from 'react';
import Dropdown from '@ttdk-design-system/library-react/dropdown';
import '@ttdk-design-system/library-react/dropdown/dropdown.css';

const datasetOptions = [
  { label: 'Unduh File CSV (.csv)', value: 'csv', description: 'Cocok untuk analisis data & Python/Pandas' },
  { label: 'Unduh Lembar Kerja Excel (.xlsx)', value: 'xlsx', description: 'Kompatibel dengan Microsoft Excel & Google Sheets' },
  { label: 'Unduh Dokumen Laporan (.pdf)', value: 'pdf', description: 'Format siap cetak ringkasan visual' },
  { label: 'Ekspor Data JSON (.json)', value: 'json', description: 'Data mentah terstruktur untuk integrasi API' },
];

export default function FormDropdownDemo() {
  const [singleVal, setSingleVal] = React.useState('csv');

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
      {/* Form Field dengan Nilai Default */}
      <Dropdown
        label="Format Ekspor Utama"
        required={true}
        clearable={true}
        placeholder="Pilih format berkas"
        helperText="Pilih format dataset yang sesuai dengan aplikasi tujuan"
        options={datasetOptions}
        value={singleVal}
        onChange={(val) => setSingleVal(val)}
        block={true}
      />

      {/* Form Field Kosong (Placeholder) */}
      <Dropdown
        label="Format Alternatif"
        optional={true}
        clearable={true}
        placeholder="Pilih format berkas"
        helperText="Format ini bersifat opsional untuk pengarsipan"
        options={datasetOptions}
        block={true}
      />
    </div>
  );
}`;

const CODE_SEARCH = `// 3. Pencarian Live Search (searchable)
import * as React from 'react';
import Dropdown from '@ttdk-design-system/library-react/dropdown';
import '@ttdk-design-system/library-react/dropdown/dropdown.css';

const datasetOptions = [
  { label: 'Unduh File CSV (.csv)', value: 'csv', description: 'Cocok untuk analisis data & Python/Pandas' },
  { label: 'Unduh Lembar Kerja Excel (.xlsx)', value: 'xlsx', description: 'Kompatibel dengan Microsoft Excel & Google Sheets' },
  { label: 'Unduh Dokumen Laporan (.pdf)', value: 'pdf', description: 'Format siap cetak ringkasan visual' },
  { label: 'Ekspor Data JSON (.json)', value: 'json', description: 'Data mentah terstruktur untuk integrasi API' },
];

export default function SearchDropdownDemo() {
  const [searchVal, setSearchVal] = React.useState('');

  return (
    <div style={{ maxWidth: '420px', width: '100%' }}>
      <Dropdown
        label="Cari Dokumen & Format"
        placeholder="Ketik kata kunci pencarian..."
        searchable={true}
        searchPlaceholder="Cari format atau deskripsi..."
        options={datasetOptions}
        value={searchVal}
        onChange={(val) => setSearchVal(val)}
        block={true}
      />
    </div>
  );
}`;

const CODE_MULTI = `// 4. Multi-Select dengan Chips & Tombol Terapkan
import * as React from 'react';
import Dropdown from '@ttdk-design-system/library-react/dropdown';
import '@ttdk-design-system/library-react/dropdown/dropdown.css';

const datasetOptions = [
  { label: 'Unduh File CSV (.csv)', value: 'csv', description: 'Cocok untuk analisis data & Python/Pandas' },
  { label: 'Unduh Lembar Kerja Excel (.xlsx)', value: 'xlsx', description: 'Kompatibel dengan Microsoft Excel & Google Sheets' },
  { label: 'Unduh Dokumen Laporan (.pdf)', value: 'pdf', description: 'Format siap cetak ringkasan visual' },
  { label: 'Ekspor Data JSON (.json)', value: 'json', description: 'Data mentah terstruktur untuk integrasi API' },
];

export default function MultiSelectDropdownDemo() {
  const [multiVal, setMultiVal] = React.useState(['csv', 'xlsx']);

  return (
    <div style={{ maxWidth: '460px', width: '100%' }}>
      <Dropdown
        label="Pilih Beberapa Format Sekaligus"
        optional={true}
        multiple={true}
        searchable={true}
        placeholder="Pilih format-format berkas"
        options={datasetOptions}
        value={multiVal}
        onChange={(val) => setMultiVal(val)}
        block={true}
      />
    </div>
  );
}`;

const CODE_CONTEXT = `// 5. Context Menu (Ikon, Deskripsi, Divider & Danger Item)
import * as React from 'react';
import Dropdown from '@ttdk-design-system/library-react/dropdown';
import '@ttdk-design-system/library-react/dropdown/dropdown.css';

export default function ContextMenuDropdownDemo() {
  return (
    <div style={{ maxWidth: '280px' }}>
      <Dropdown
        placeholder="Tindakan Dataset"
        options={actionMenuOptions}
        ui={{ dropdownWidth: '300px' }}
        onSelect={(opt) => console.log('Aksi:', opt.label)}
      />
    </div>
  );
}`;

const CODE_SIZES = `// 6. Skala Ukuran (Size) & Bentuk Sudut (Rounded)
import * as React from 'react';
import Dropdown from '@ttdk-design-system/library-react/dropdown';
import '@ttdk-design-system/library-react/dropdown/dropdown.css';

const datasetOptions = [
  { label: 'Unduh File CSV (.csv)', value: 'csv' },
  { label: 'Unduh Lembar Kerja Excel (.xlsx)', value: 'xlsx' },
  { label: 'Unduh Dokumen Laporan (.pdf)', value: 'pdf' },
];

export default function SizesDropdownDemo() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
      {/* Ukuran Small (36px, rounded full) */}
      <Dropdown size="sm" rounded="full" placeholder="Ukuran sm (36px)" options={datasetOptions} />
      {/* Ukuran Medium (48px, rounded md) */}
      <Dropdown size="md" rounded="md" placeholder="Ukuran md (standar)" options={datasetOptions} />
      {/* Ukuran Large (56px, rounded lg) */}
      <Dropdown size="lg" rounded="lg" placeholder="Ukuran lg (56px)" options={datasetOptions} />
    </div>
  );
}`;

export default function DropdownDocPage() {
  const [singleVal, setSingleVal] = useState<string>("csv");
  const [searchVal, setSearchVal] = useState<string>("");
  const [multiVal, setMultiVal] = useState<string[]>(["csv", "xlsx"]);

  return (
    <ComponentDocPage
      title="Dropdown Menu"
      desc="Komponen Dropdown menu serbaguna dengan UI & props selaras Selectbox. Mendukung menu aksi unduh, varian tombol teal/outline, pencarian instan, multi-select chip, divider, dan custom trigger."
      pkg="@ttdk-design-system/library-react/web/dropdown"
    >
      <div className="ttdk-showcase-section">
        <div className="ttdk-card" style={{ marginBottom: "28px" }}>
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">
              1. Tombol Aksi Dropdown (Custom Trigger Slot Button)
            </span>
          </div>
          <div className="ttdk-card-body" style={{ padding: "24px" }}>
            <div className="ttdk-dd-preview-grid">
              <div className="ttdk-dd-card-demo">
                <div className="ttdk-dd-demo-label">Custom Trigger (Button Outline)</div>
                <div style={{ display: "inline-flex" }}>
                  <Dropdown
                    options={DATASET_OPTIONS}
                    placement="bottom-end"
                    style={{ width: "100%" }}
                    controlStyle={{ width: "100%", lg: { width: "auto" } }}
                    listStyle={{ width: "100%", lg: { width: "auto" } }}
                  >
                    <Button variant="primary" size="md">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18, marginRight: 6 }}>
                        <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                        <polyline points="16 6 12 2 8 6" />
                        <line x1="12" y1="2" x2="12" y2="15" />
                      </svg>
                      <span>Ekspor Format</span>
                    </Button>
                  </Dropdown>
                </div>
              </div>
            </div>
          </div>
          <CodeSnippet code={CODE_TRIGGER} />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "28px" }}>
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">2. Dropdown Form Standar (Gaya Selectbox)</span>
          </div>
          <div className="ttdk-card-body" style={{ padding: "24px" }}>
            <div className="ttdk-dd-preview-grid">
              <div className="ttdk-dd-card-demo" style={{ maxWidth: "420px" }}>
                <div className="ttdk-dd-demo-label">Form Field dengan Nilai Default</div>
                <Dropdown
                  label="Format Ekspor Utama"
                  required={true}
                  clearable={true}
                  placeholder="Pilih format berkas"
                  helperText="Pilih format dataset yang sesuai dengan aplikasi tujuan"
                  options={DATASET_OPTIONS}
                  value={singleVal}
                  onChange={(val) => setSingleVal(String(val))}
                  block={true}
                />
              </div>
              <div className="ttdk-dd-card-demo" style={{ maxWidth: "420px" }}>
                <div className="ttdk-dd-demo-label">Form Field Kosong (Placeholder)</div>
                <Dropdown
                  label="Format Alternatif"
                  optional={true}
                  clearable={true}
                  placeholder="Pilih format berkas"
                  helperText="Format ini bersifat opsional untuk pengarsipan"
                  options={DATASET_OPTIONS}
                  block={true}
                />
              </div>
            </div>
          </div>
          <CodeSnippet code={CODE_FORM} />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "28px" }}>
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">3. Pencarian Live Search (searchable)</span>
          </div>
          <div className="ttdk-card-body" style={{ padding: "24px" }}>
            <div className="ttdk-dd-preview-grid">
              <div className="ttdk-dd-card-demo" style={{ maxWidth: "420px" }}>
                <div className="ttdk-dd-demo-label">Searchable Dropdown</div>
                <Dropdown
                  label="Cari Dokumen & Format"
                  placeholder="Ketik kata kunci pencarian..."
                  searchable={true}
                  searchPlaceholder="Cari format atau deskripsi..."
                  options={DATASET_OPTIONS}
                  value={searchVal}
                  onChange={(val) => setSearchVal(String(val))}
                  block={true}
                />
              </div>
            </div>
          </div>
          <CodeSnippet code={CODE_SEARCH} />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "28px" }}>
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">4. Multi-Select dengan Chips &amp; Tombol Terapkan</span>
          </div>
          <div className="ttdk-card-body" style={{ padding: "24px" }}>
            <div className="ttdk-dd-preview-grid">
              <div className="ttdk-dd-card-demo" style={{ maxWidth: "460px" }}>
                <div className="ttdk-dd-demo-label">Multi-Select dengan Pilihan Awal Terpilih</div>
                <Dropdown
                  label="Pilih Beberapa Format Sekaligus"
                  optional={true}
                  multiple={true}
                  searchable={true}
                  placeholder="Pilih format-format berkas"
                  options={DATASET_OPTIONS}
                  value={multiVal}
                  onChange={(val) => setMultiVal(Array.isArray(val) ? val.map(String) : [])}
                  block={true}
                />
              </div>
            </div>
          </div>
          <CodeSnippet code={CODE_MULTI} />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "28px" }}>
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">5. Context Menu (Ikon, Deskripsi, Divider &amp; Danger Item)</span>
          </div>
          <div className="ttdk-card-body" style={{ padding: "24px" }}>
            <div className="ttdk-dd-preview-grid">
              <div className="ttdk-dd-card-demo" style={{ maxWidth: "280px" }}>
                <div className="ttdk-dd-demo-label">Menu Aksi Trigger</div>
                <Dropdown
                  placeholder="Tindakan Dataset"
                  options={ACTION_MENU_OPTIONS}
                  ui={{ dropdownWidth: "300px" }}
                />
              </div>
            </div>
          </div>
          <CodeSnippet code={CODE_CONTEXT} />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "28px" }}>
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">6. Skala Ukuran (Size) &amp; Bentuk Sudut (Rounded)</span>
          </div>
          <div className="ttdk-card-body" style={{ padding: "24px" }}>
            <div className="ttdk-dd-preview-grid">
              <div className="ttdk-dd-card-demo">
                <div className="ttdk-dd-demo-label">Ukuran Small (36px, rounded full)</div>
                <Dropdown size="sm" rounded="full" placeholder="Ukuran sm (36px)" options={DATASET_OPTIONS} />
              </div>
              <div className="ttdk-dd-card-demo">
                <div className="ttdk-dd-demo-label">Ukuran Medium (48px, rounded md)</div>
                <Dropdown size="md" rounded="md" placeholder="Ukuran md (standar)" options={DATASET_OPTIONS} />
              </div>
              <div className="ttdk-dd-card-demo">
                <div className="ttdk-dd-demo-label">Ukuran Large (56px, rounded lg)</div>
                <Dropdown size="lg" rounded="lg" placeholder="Ukuran lg (56px)" options={DATASET_OPTIONS} />
              </div>
            </div>
          </div>
          <CodeSnippet code={CODE_SIZES} />
        </div>

        <style>{`
          .ttdk-dd-preview-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 24px;
            align-items: flex-start;
          }
          .ttdk-dd-card-demo {
            display: flex;
            flex-direction: column;
            gap: 8px;
            width: 100%;
          }
          .ttdk-dd-demo-label {
            font-size: 12px;
            font-weight: 600;
            color: #64748b;
            text-transform: uppercase;
            letter-spacing: 0.05em;
          }
          .dark .ttdk-dd-demo-label {
            color: #94a3b8;
          }
        `}</style>
      </div>
    </ComponentDocPage>
  );
}

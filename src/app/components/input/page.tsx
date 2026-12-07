"use client";

import React, { useEffect, useRef, useState } from "react";
import Input from "@ttdk-design-system/library-react/web/input";
import "@ttdk-design-system/library-react/web/input/input.css";
import { ComponentDocPage } from "@/components/docs/ComponentDocPage";
import { CodeSnippet } from "@/components/docs/CodeSnippet";

const CalendarIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const ChevronDownIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const COUNTRIES = [
  { code: "+62", flag: "🇮🇩", name: "Indonesia" },
  { code: "+60", flag: "🇲🇾", name: "Malaysia" },
  { code: "+65", flag: "🇸🇬", name: "Singapura" },
  { code: "+1", flag: "🇺🇸", name: "Amerika Serikat" },
  { code: "+81", flag: "🇯🇵", name: "Jepang" },
  { code: "+44", flag: "🇬🇧", name: "Inggris" },
];

const CODE_TYPES = `// 1. Tipe Input: Tanggal, Nomor Telepon, Prefix Mata Uang, & Tombol Aksi
import React, { useState } from "react";
import Input from "@ttdk-design-system/library-react/web/input";

export default function InputTypesDemo() {
  const [selectedCountry, setSelectedCountry] = useState({ code: "+62", flag: "🇮🇩" });
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
      {/* 1. Ikon Tanggal (Kiri & Kanan) */}
      <Input
        label="Jadwal Kunjungan Poli"
        placeholder="Pilih tanggal periksa"
        iconLeft={<CalendarIcon />}
        iconRight={<ChevronDownIcon />}
      />

      {/* 2. Nomor Telepon dengan Dropdown Kode Negara */}
      <Input
        label="Nomor WhatsApp Pasien"
        placeholder="812-3456-7890"
        addonLeft={
          <div className="ttdk-input-addon-dropdown">
            <button
              type="button"
              className="ttdk-input-addon-btn"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              <span>{selectedCountry.flag}</span>
              <span>{selectedCountry.code}</span>
              <ChevronDownIcon />
            </button>
          </div>
        }
      />

      {/* 3. Prefix & Suffix Mata Uang */}
      <Input
        label="Tarif Konsultasi Dokter"
        placeholder="150.000"
        addonLeft={<span style={{ fontSize: "13px", fontWeight: 600, color: "#64748b" }}>Rp</span>}
        addonRight={<span style={{ fontSize: "13px", color: "#64748b" }}>,00</span>}
      />

      {/* 4. Input dengan Tombol Aksi Kanan */}
      <Input
        label="Nomor Induk Kependudukan (NIK)"
        placeholder="Masukkan 16 digit NIK"
        addonRight={
          <button
            type="button"
            style={{
              border: "none",
              background: "#14a39d",
              color: "#ffffff",
              padding: "0 16px",
              height: "100%",
              fontWeight: 600,
              fontSize: "13px",
              cursor: "pointer",
            }}
          >
            Cek Data
          </button>
        }
      />
    </div>
  );
}`;

const CODE_STATES = `// 2. Status Visual (Default, Terisi, Validasi Error, Nonaktif)
import React from "react";
import Input from "@ttdk-design-system/library-react/web/input";

export default function InputStatesDemo() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
      {/* 1. Default Kosong */}
      <Input label="Nama Lengkap Pasien" placeholder="Contoh: Budi Santoso" />

      {/* 2. Terisi (Filled) */}
      <Input label="Nama Dokter Spesialis" defaultValue="dr. Siti Aminah, Sp.A" />

      {/* 3. Status Validasi Error */}
      <Input
        label="Nomor Rekam Medis (RM)"
        defaultValue="RM-99"
        error={true}
        errorMessage="Format nomor RM minimal 6 karakter (contoh: RM-001234)"
      />

      {/* 4. Status Nonaktif (Disabled) */}
      <Input label="ID Registrasi Sistem" defaultValue="REG-2026-X8911" disabled={true} />
    </div>
  );
}`;

const CODE_CUSTOM = `// 3. Label Opsional, Helper Text, dan Kustomisasi Tailwind
import React from "react";
import Input from "@ttdk-design-system/library-react/web/input";

export default function InputCustomUiDemo() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
      {/* 1. Label Opsional dengan Helper Text */}
      <Input
        label="Tanggal Kontrol Lanjutan"
        optional={true}
        placeholder="Pilih tanggal jika ada"
        helperText="Diisi jika dokter menyarankan kontrol ulang"
        iconLeft={<CalendarIcon />}
        iconRight={<ChevronDownIcon />}
      />

      {/* 2. Wajib Diisi (Required) */}
      <Input
        label="Surat Rujukan Faskes Asal"
        required={true}
        defaultValue="SR-JKT-2026-4412"
        helperText="Nomor surat rujukan dari Puskesmas / Faskes 1"
        iconLeft={<CalendarIcon />}
        iconRight={<ChevronDownIcon />}
      />

      {/* 3. Kustomisasi via Utility Class Tailwind */}
      <Input
        label="Catatan Khusus Apoteker (Tailwind)"
        required={true}
        placeholder="Masukkan aturan pakai obat..."
        wrapperClass="!border-teal-500 focus-within:!border-teal-600 !shadow-sm"
        labelClass="!text-teal-700 dark:!text-teal-400 !font-semibold"
        inputClass="!text-teal-900 dark:!text-teal-100"
        helperText="Instruksi khusus alergi atau dosis antibiotik"
        helperTextPosition="bottom"
        helperTextClass="!text-teal-600 dark:!text-teal-400"
      />
    </div>
  );
}`;

export default function InputDocPage() {
  const [country, setCountry] = useState(COUNTRIES[0]);
  const [ddOpen, setDdOpen] = useState(false);
  const ddRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (ddRef.current && !ddRef.current.contains(e.target as Node)) {
        setDdOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  return (
    <ComponentDocPage
      title="Input Field"
      desc="Bidang input teks serbaguna dengan dukungan slot ikon prefix/suffix, label status, pesan bantuan, dan validasi interaktif."
      pkg="@ttdk-design-system/library-react/web/input"
    >
      <div className="ttdk-showcase-section">
        <div className="ttdk-card" style={{ marginBottom: "28px" }}>
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">
              1. Tipe Input: Tanggal, Nomor Telepon, Prefix Mata Uang, &amp; Tombol Aksi
            </span>
          </div>
          <div className="ttdk-card-body" style={{ padding: "24px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
              <Input
                label="Jadwal Kunjungan Poli"
                placeholder="Pilih tanggal periksa"
                iconLeft={<CalendarIcon />}
                iconRight={<ChevronDownIcon />}
              />
              <div ref={ddRef}>
                <Input
                  label="Nomor WhatsApp Pasien"
                  placeholder="812-3456-7890"
                  addonLeft={
                    <div className="ttdk-input-addon-dropdown">
                      <button
                        type="button"
                        className="ttdk-input-addon-btn"
                        onClick={() => setDdOpen(!ddOpen)}
                        aria-expanded={ddOpen}
                      >
                        <span>{country.flag}</span>
                        <span>{country.code}</span>
                        <ChevronDownIcon />
                      </button>
                      {ddOpen && (
                        <div className="ttdk-input-dropdown-menu">
                          {COUNTRIES.map((c) => (
                            <button
                              key={c.code}
                              type="button"
                              className={`ttdk-input-dropdown-item ${country.code === c.code ? "active" : ""}`}
                              onClick={() => {
                                setCountry(c);
                                setDdOpen(false);
                              }}
                            >
                              <span>
                                {c.flag} {c.name}
                              </span>
                              <span style={{ color: "#64748b" }}>{c.code}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  }
                />
              </div>
              <Input
                label="Tarif Konsultasi Dokter"
                placeholder="150.000"
                addonLeft={
                  <span style={{ fontSize: "13px", fontWeight: 600, color: "var(--ttdk-text-secondary, #64748b)" }}>
                    Rp
                  </span>
                }
                addonRight={
                  <span style={{ fontSize: "13px", color: "var(--ttdk-text-secondary, #64748b)" }}>
                    ,00
                  </span>
                }
              />
              <Input
                label="Nomor Induk Kependudukan (NIK)"
                placeholder="Masukkan 16 digit NIK"
                addonRight={
                  <button
                    type="button"
                    style={{
                      border: "none",
                      background: "#14a39d",
                      color: "#ffffff",
                      padding: "0 16px",
                      height: "100%",
                      fontWeight: 600,
                      fontSize: "13px",
                      cursor: "pointer",
                    }}
                  >
                    Cek Data
                  </button>
                }
              />
            </div>
          </div>
          <CodeSnippet code={CODE_TYPES} />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "28px" }}>
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">
              2. Status Visual (Default, Terisi, Validasi Error, Nonaktif)
            </span>
          </div>
          <div className="ttdk-card-body" style={{ padding: "24px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
              <Input label="Nama Lengkap Pasien" placeholder="Contoh: Budi Santoso" />
              <Input label="Nama Dokter Spesialis" defaultValue="dr. Siti Aminah, Sp.A" />
              <Input
                label="Nomor Rekam Medis (RM)"
                defaultValue="RM-99"
                error={true}
                errorMessage="Format nomor RM minimal 6 karakter (contoh: RM-001234)"
              />
              <Input label="ID Registrasi Sistem" defaultValue="REG-2026-X8911" disabled={true} />
            </div>
          </div>
          <CodeSnippet code={CODE_STATES} />
        </div>

        <div className="ttdk-card" style={{ marginBottom: "28px" }}>
          <div className="ttdk-card-head">
            <span className="ttdk-card-title">
              3. Label Opsional, Helper Text, dan Kustomisasi Tailwind
            </span>
          </div>
          <div className="ttdk-card-body" style={{ padding: "24px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
              <Input
                label="Tanggal Kontrol Lanjutan"
                optional={true}
                placeholder="Pilih tanggal jika ada"
                helperText="Diisi jika dokter menyarankan kontrol ulang"
                iconLeft={<CalendarIcon />}
                iconRight={<ChevronDownIcon />}
              />
              <Input
                label="Surat Rujukan Faskes Asal"
                required={true}
                defaultValue="SR-JKT-2026-4412"
                helperText="Nomor surat rujukan dari Puskesmas / Faskes 1"
                iconLeft={<CalendarIcon />}
                iconRight={<ChevronDownIcon />}
              />
              <Input
                label="Catatan Khusus Apoteker (Tailwind)"
                required={true}
                placeholder="Masukkan aturan pakai obat..."
                wrapperClass="!border-teal-500 focus-within:!border-teal-600 !shadow-sm"
                labelClass="!text-teal-700 dark:!text-teal-400 !font-semibold"
                inputClass="!text-teal-900 dark:!text-teal-100"
                helperText="Instruksi khusus alergi atau dosis antibiotik"
                helperTextPosition="bottom"
                helperTextClass="!text-teal-600 dark:!text-teal-400"
              />
            </div>
          </div>
          <CodeSnippet code={CODE_CUSTOM} />
        </div>
      </div>
    </ComponentDocPage>
  );
}

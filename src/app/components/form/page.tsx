"use client";

import React, { useState } from "react";
import { useForm } from "@tanstack/react-form";
import Input from "@ttdk-design-system/library-react/web/input";
import Textarea from "@ttdk-design-system/library-react/web/textarea";
import Selectbox from "@ttdk-design-system/library-react/web/selectbox";
import Dropdown from "@ttdk-design-system/library-react/web/dropdown";
import Checkbox from "@ttdk-design-system/library-react/web/checkbox";
import Button from "@ttdk-design-system/library-react/web/button";
import Alert from "@ttdk-design-system/library-react/web/alert";
import "@ttdk-design-system/library-react/web/input/input.css";
import "@ttdk-design-system/library-react/web/textarea/textarea.css";
import "@ttdk-design-system/library-react/web/selectbox/selectbox.css";
import "@ttdk-design-system/library-react/web/dropdown/dropdown.css";
import "@ttdk-design-system/library-react/web/checkbox/checkbox.css";
import "@ttdk-design-system/library-react/web/button/button.css";
import "@ttdk-design-system/library-react/web/alert/alert.css";
import { ComponentDocPage } from "@/components/docs/ComponentDocPage";
import { CodeSnippet } from "@/components/docs/CodeSnippet";

const FASKES_OPTIONS = [
  { label: "RSUP Dr. Cipto Mangunkusumo (RSCM)", value: "rscm" },
  { label: "RSUP Persahabatan", value: "persahabatan" },
  { label: "RSUP Fatmawati", value: "fatmawati" },
  { label: "RS Penyakit Infeksi Prof. Dr. Sulianti Saroso", value: "sulianti" },
];

const POLI_OPTIONS = [
  { label: "Poli Spesialis Penyakit Dalam", value: "penyakit-dalam" },
  { label: "Poli Spesialis Jantung & Pembuluh Darah", value: "jantung" },
  { label: "Poli Spesialis Paru", value: "paru" },
  { label: "Poli Spesialis Anak (Pediatri)", value: "anak" },
];

const CODE_ERROR_DEMO = `// Contoh Penggunaan Props error & errorMessage pada Komponen Form TTDK
import React, { useState } from "react";
import Input from "@ttdk-design-system/library-react/web/input";
import Textarea from "@ttdk-design-system/library-react/web/textarea";
import Selectbox from "@ttdk-design-system/library-react/web/selectbox";
import Dropdown from "@ttdk-design-system/library-react/web/dropdown";
import Checkbox from "@ttdk-design-system/library-react/web/checkbox";

export default function FormErrorDemo() {
  const [isError, setIsError] = useState(true);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      {/* 1. Input dengan Status Error */}
      <Input
        label="Nomor Induk Kependudukan (NIK)"
        placeholder="Masukkan 16 digit NIK"
        defaultValue="317101"
        required={true}
        error={isError}
        errorMessage={isError ? "Format NIK tidak valid (harus 16 digit angka)" : undefined}
      />

      {/* 2. Selectbox dengan Status Error */}
      <Selectbox
        label="Fasilitas Pelayanan Kesehatan (Faskes)"
        placeholder="Pilih Faskes rujukan..."
        options={[
          { label: "RSUP Dr. Cipto Mangunkusumo (RSCM)", value: "rscm" },
          { label: "RSUP Persahabatan", value: "persahabatan" },
          { label: "RSUP Fatmawati", value: "fatmawati" },
        ]}
        required={true}
        error={isError}
        errorMessage={isError ? "Fasilitas kesehatan rujukan wajib dipilih" : undefined}
        block={true}
      />

      {/* 3. Dropdown dengan Status Error */}
      <Dropdown
        label="Poli / Unit Spesialisasi"
        placeholder="Pilih poli spesialis..."
        options={[
          { label: "Poli Spesialis Penyakit Dalam", value: "penyakit-dalam" },
          { label: "Poli Spesialis Jantung & Pembuluh Darah", value: "jantung" },
          { label: "Poli Spesialis Paru", value: "paru" },
        ]}
        required={true}
        error={isError}
        errorMessage={isError ? "Silakan tentukan poli spesialisasi rujukan" : undefined}
        block={true}
      />

      {/* 4. Textarea dengan Status Error */}
      <Textarea
        label="Catatan Diagnosa Medis"
        placeholder="Tuliskan keluhan lengkap pasien..."
        defaultValue="Keluhan batuk"
        required={true}
        rows={3}
        error={isError}
        errorMessage={isError ? "Deskripsi diagnosa awal wajib diisi minimal 20 karakter" : undefined}
      />

      {/* 5. Checkbox dengan Status Error */}
      <Checkbox
        label="Persetujuan Pemrosesan Rekam Medis Elektronik (RME)"
        description="Data medis akan diproses sesuai ketentuan UU Perlindungan Data Pribadi."
        required={true}
        error={isError}
        errorMessage={isError ? "Persetujuan pemrosesan rekam medis wajib dicentang untuk melanjutkan" : undefined}
        checked={false}
      />
    </div>
  );
}`;

function FormErrorSection() {
  const [isError, setIsError] = useState(true);
  const [nik, setNik] = useState("317101");
  const [email, setEmail] = useState("budi@gmail.com");
  const [faskes, setFaskes] = useState("");
  const [poli, setPoli] = useState("");
  const [notes, setNotes] = useState("Keluhan batuk");
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="ttdk-card">
      <div
        className="ttdk-card-head"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <div>
          <div className="ttdk-card-title">Komponen Form dengan Props Error</div>
          <div style={{ fontSize: "12.5px", color: "var(--muted-foreground)", marginTop: "3px" }}>
            Seluruh komponen input formulir TTDK mendukung visualisasi validasi terintegrasi: label merah, border field merah, dan pesan error kontekstual di bawah kontrol.
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span
            style={{
              fontSize: "12px",
              fontWeight: 600,
              padding: "4px 10px",
              borderRadius: "6px",
              background: isError ? "rgba(239, 68, 68, 0.12)" : "rgba(16, 185, 129, 0.12)",
              color: isError ? "#ef4444" : "#10b981",
              border: `1px solid ${isError ? "rgba(239, 68, 68, 0.25)" : "rgba(16, 185, 129, 0.25)"}`,
            }}
          >
            {isError ? "error={true}" : "error={false}"}
          </span>
          <Button variant={isError ? "danger" : "primary"} size="sm" onClick={() => setIsError(!isError)}>
            {isError ? "Matikan Status Error" : "Aktifkan Status Error"}
          </Button>
        </div>
      </div>

      <div className="ttdk-card-body" style={{ padding: "24px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "24px",
            marginBottom: "24px",
          }}
        >
          <Input
            label="Nomor Induk Kependudukan (NIK)"
            placeholder="Masukkan 16 digit NIK"
            required={true}
            value={nik}
            onChange={(e) => setNik(e.target.value)}
            error={isError}
            errorMessage={isError ? "Format NIK tidak valid (harus 16 digit angka)" : undefined}
            helperText="NIK wajib sesuai data KTP elektronik"
          />
          <Input
            type="email"
            label="Alamat Email Kedinasan"
            placeholder="nama@kemenkes.go.id"
            required={true}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={isError}
            errorMessage={isError ? "Alamat email tidak valid (harus domain @kemenkes.go.id)" : undefined}
            helperText="Gunakan akun email resmi institusi kesehatan"
          />
          <Selectbox
            label="Fasilitas Pelayanan Kesehatan (Faskes)"
            placeholder="Pilih Faskes rujukan..."
            options={FASKES_OPTIONS}
            required={true}
            value={faskes}
            onChange={(v) => setFaskes(String(v))}
            error={isError}
            errorMessage={isError ? "Fasilitas kesehatan rujukan wajib dipilih" : undefined}
            helperText="Pilih rumah sakit rujukan tingkat lanjutan"
            block={true}
          />
          <Dropdown
            label="Poli / Unit Spesialisasi"
            placeholder="Pilih poli spesialis..."
            options={POLI_OPTIONS}
            required={true}
            value={poli}
            onChange={(v) => setPoli(String(v))}
            error={isError}
            errorMessage={isError ? "Silakan tentukan poli spesialisasi rujukan" : undefined}
            helperText="Unit layanan rujukan dokter faskes pertama"
            block={true}
          />
        </div>

        <div style={{ marginBottom: "24px" }}>
          <Textarea
            label="Catatan Diagnosa Medis & Keluhan Pasien"
            placeholder="Tuliskan keluhan lengkap dan riwayat pengobatan pasien..."
            required={true}
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            error={isError}
            errorMessage={isError ? "Deskripsi diagnosa awal wajib diisi minimal 20 karakter" : undefined}
            helperText="Maksimum 500 karakter"
          />
        </div>

        <Checkbox
          label="Persetujuan Pemrosesan Rekam Medis Elektronik (RME)"
          description="Dengan mencentang, Anda menyatakan setuju atas pengelolaan data rekam medis pasien sesuai UU PDP dan regulasi Kementerian Kesehatan."
          required={true}
          checked={agreed}
          onChange={setAgreed}
          error={isError}
          errorMessage={isError ? "Persetujuan pemrosesan rekam medis wajib dicentang untuk melanjutkan proses" : undefined}
        />
      </div>

      <div style={{ borderTop: "1px solid var(--border)" }}>
        <CodeSnippet code={CODE_ERROR_DEMO} lang="tsx" />
      </div>
    </div>
  );
}

function TanStackFormSection() {
  const [submitted, setSubmitted] = useState<Record<string, unknown> | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);

  const form = useForm({
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      faskes: "",
      organization: "",
      notes: "",
      agreement: false,
    },
    onSubmit: async ({ value }) => {
      setSubmitting(true);
      await new Promise((r) => setTimeout(r, 800));
      setSubmitted(value);
      setSubmitting(false);
    },
  });

  return (
    <div className="ttdk-card" style={{ width: "100%", margin: "0 auto" }}>
      <div className="ttdk-card-head">
        <div>
          <div className="ttdk-card-title">Demo Form Validation (TanStack Form + TTDK)</div>
          <div style={{ fontSize: "12px", color: "#64748b", marginTop: "2px" }}>
            Formulir pendaftaran terintegrasi validasi realtime, touched &amp; dirty checking, pesan error kontekstual, dan state management.
          </div>
        </div>
      </div>
      <div style={{ padding: "24px" }}>
        {submitted && (
          <div style={{ marginBottom: "20px" }}>
            <Alert
              variant="success"
              title="Form Berhasil Dikirim!"
              description="Data berhasil divalidasi dan diproses oleh TanStack Form."
            />
            <pre
              style={{
                marginTop: "12px",
                padding: "12px",
                borderRadius: "6px",
                background: "#0f172a",
                color: "#38bdf8",
                fontSize: "12px",
                overflowX: "auto",
              }}
            >
              {JSON.stringify(submitted, null, 2)}
            </pre>
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setAttemptedSubmit(true);
            form.handleSubmit();
          }}
          style={{ display: "flex", flexDirection: "column", gap: "20px" }}
        >
          <form.Field
            name="fullName"
            validators={{
              onChange: ({ value }) =>
                !value.trim()
                  ? "Nama lengkap wajib diisi"
                  : value.trim().length < 3
                  ? "Nama lengkap minimal 3 karakter"
                  : undefined,
            }}
          >
            {(field) => {
              const showErr = field.state.meta.errors.length > 0 && (field.state.meta.isTouched || attemptedSubmit);
              return (
                <Input
                  label="Nama Lengkap"
                  placeholder="Masukkan nama lengkap Anda"
                  required={true}
                  value={field.state.value}
                  error={showErr}
                  errorMessage={showErr ? String(field.state.meta.errors[0]) : undefined}
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                />
              );
            }}
          </form.Field>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
            <form.Field
              name="email"
              validators={{
                onChange: ({ value }) =>
                  !value.trim()
                    ? "Email wajib diisi"
                    : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
                    ? "Format alamat email tidak valid"
                    : undefined,
              }}
            >
              {(field) => {
                const showErr = field.state.meta.errors.length > 0 && (field.state.meta.isTouched || attemptedSubmit);
                return (
                  <Input
                    type="email"
                    label="Alamat Email"
                    placeholder="nama@kemenkes.go.id"
                    required={true}
                    value={field.state.value}
                    error={showErr}
                    errorMessage={showErr ? String(field.state.meta.errors[0]) : undefined}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                  />
                );
              }}
            </form.Field>

            <form.Field
              name="phone"
              validators={{
                onChange: ({ value }) =>
                  !value.trim()
                    ? "Nomor telepon wajib diisi"
                    : !/^[0-9]{8,13}$/.test(value.replace(/\s+/g, ""))
                    ? "Nomor telepon harus berupa 8-13 digit angka"
                    : undefined,
              }}
            >
              {(field) => {
                const showErr = field.state.meta.errors.length > 0 && (field.state.meta.isTouched || attemptedSubmit);
                return (
                  <Input
                    type="tel"
                    label="Nomor WhatsApp / Kontak"
                    placeholder="81234567890"
                    addonLeft="+62 (IDN) ⌵"
                    required={true}
                    value={field.state.value}
                    error={showErr}
                    errorMessage={showErr ? String(field.state.meta.errors[0]) : undefined}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                  />
                );
              }}
            </form.Field>
          </div>

          <form.Field
            name="faskes"
            validators={{
              onChange: ({ value }) => (!value ? "Fasilitas kesehatan rujukan wajib dipilih" : undefined),
            }}
          >
            {(field) => {
              const showErr = field.state.meta.errors.length > 0 && (field.state.meta.isTouched || attemptedSubmit);
              return (
                <Selectbox
                  label="Fasilitas Pelayanan Kesehatan (Faskes)"
                  placeholder="Pilih Faskes tujuan..."
                  options={FASKES_OPTIONS}
                  required={true}
                  value={field.state.value}
                  error={showErr}
                  errorMessage={showErr ? String(field.state.meta.errors[0]) : undefined}
                  onChange={(val) => field.handleChange(String(val))}
                  block={true}
                />
              );
            }}
          </form.Field>

          <form.Field name="organization">
            {(field) => (
              <Input
                label="Instansi / Unit Kerja"
                placeholder="misal: Pusdatin Kementerian Kesehatan RI"
                addonLeft="Institusi"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                onBlur={field.handleBlur}
              />
            )}
          </form.Field>

          <form.Field
            name="notes"
            validators={{
              onChange: ({ value }) =>
                value.length > 0 && value.length < 10 ? "Catatan minimal 10 karakter bila diisi" : undefined,
            }}
          >
            {(field) => {
              const showErr = field.state.meta.errors.length > 0 && (field.state.meta.isTouched || attemptedSubmit);
              return (
                <Textarea
                  label="Keterangan / Keperluan Akses"
                  placeholder="Tuliskan tujuan permohonan akses data kesehatan..."
                  rows={4}
                  value={field.state.value}
                  helperText="Maksimum 500 karakter"
                  error={showErr}
                  errorMessage={showErr ? String(field.state.meta.errors[0]) : undefined}
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                />
              );
            }}
          </form.Field>

          <form.Field
            name="agreement"
            validators={{
              onChange: ({ value }) =>
                !value ? "Anda wajib menyetujui pernyataan pengolahan rekam medis" : undefined,
            }}
          >
            {(field) => {
              const showErr = field.state.meta.errors.length > 0 && (field.state.meta.isTouched || attemptedSubmit);
              return (
                <Checkbox
                  label="Saya menyatakan bahwa data yang diisi adalah benar dan sah"
                  description="Persetujuan ini diperlukan untuk otorisasi akses rekam medis sesuai regulasi Kementerian Kesehatan RI."
                  required={true}
                  checked={Boolean(field.state.value)}
                  error={showErr}
                  errorMessage={showErr ? String(field.state.meta.errors[0]) : undefined}
                  onChange={(checked) => field.handleChange(checked)}
                />
              );
            }}
          </form.Field>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: "12px", marginTop: "10px" }}>
            <Button
              variant="primary"
              appearance="outline"
              onClick={() => {
                form.reset();
                setAttemptedSubmit(false);
                setSubmitted(null);
              }}
            >
              Reset Formulir
            </Button>
            <form.Subscribe selector={(state) => [state.canSubmit, state.isSubmitting]}>
              {([canSubmit, formSubmitting]) => (
                <Button
                  variant="primary"
                  disabled={!canSubmit || Boolean(formSubmitting) || submitting}
                  onClick={() => {
                    setAttemptedSubmit(true);
                    form.handleSubmit();
                  }}
                >
                  {formSubmitting || submitting ? "Memproses..." : "Kirim Formulir"}
                </Button>
              )}
            </form.Subscribe>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function FormDocPage() {
  return (
    <ComponentDocPage
      title="Form & Validasi Input"
      desc="Koleksi lengkap komponen formulir TTDK (Input, Textarea, Selectbox, Dropdown, Checkbox) dengan penanganan status error visual terpadu dan integrasi validasi TanStack Form."
      pkg="@ttdk-design-system/library-react"
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
        <FormErrorSection />
        <TanStackFormSection />
      </div>
    </ComponentDocPage>
  );
}

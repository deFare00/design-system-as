"use client";

import { ComponentDocPage } from "@/components/docs/ComponentDocPage";
import { CodeSnippet } from "@/components/docs/CodeSnippet";
import Button from "@ttdk-design-system/library-react/web/button";
import "@ttdk-design-system/library-react/web/button/button.css";
import { toast } from "@ttdk-design-system/library-react/web/sonner";
import "@ttdk-design-system/library-react/web/sonner/sonner.css";

const CODE_LAYOUT = `// 1. Pasang komponen <Sonner /> di root layout (app/layout.tsx atau App.tsx)
import Sonner, { toast } from "@ttdk-design-system/library-react/web/sonner";
import "@ttdk-design-system/library-react/web/sonner/sonner.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body>
        {children}

        {/* Kustomisasi posisi, warna semantik, durasi, dan tema lewat props */}
        <Sonner
          position="bottom-right"
          richColors={true}
          closeButton={true}
          duration={4000}
          visibleToasts={3}
          theme="system"
        />
      </body>
    </html>
  );
}`;

const CODE_SEMANTIC = `// 2. Pemanggilan Toast Status Semantik
import { toast } from "@ttdk-design-system/library-react/web/sonner";

// Sukses
toast.success("Data Pasien Berhasil Disimpan", {
  description: "Rekam medis telah disinkronkan ke server SATUSEHAT.",
});

// Error / Bahaya
toast.error("Gagal Memuat Data Fasyankes", {
  description: "Terjadi kesalahan jaringan atau server sedang sibuk.",
});

// Info
toast.info("Pembaruan Sistem Tersedia", {
  description: "Versi 2.1.0 menghadirkan fitur interoperabilitas terbaru.",
});

// Peringatan
toast.warning("Batas Percobaan Autentikasi", {
  description: "Tersisa 1 kali percobaan login sebelum akun terkunci.",
});`;

const CODE_INTERACTIVE = `// 2. Aksi Interaktif & Operasi Asinkron (Promise)
import { toast } from "@ttdk-design-system/library-react/web/sonner";

// Tombol Aksi (Action Toast)
toast("Data resep obat telah dihapus", {
  description: "Item dapat dipulihkan dalam 30 hari.",
  action: {
    label: "Urungkan",
    onClick: () => toast.success("Tindakan berhasil dibatalkan!"),
  },
});

// Asinkron (Promise Toast)
const uploadTask = () =>
  new Promise<{ filename: string }>((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > 0.15) {
        resolve({ filename: "hasil_laboratorium.pdf" });
      } else {
        reject(new Error("Gagal mengunggah"));
      }
    }, 2000);
  });

toast.promise(uploadTask, {
  loading: "Mengunggah berkas rekam medis...",
  success: (data) => \`Berkas \${data?.filename || "data"} siap diunduh!\`,
  error: "Gagal mengunggah berkas. Silakan coba kembali.",
});`;

function SonnerShowcase() {
  return (
    <div
      className="ttdk-showcase-section"
      style={{ display: "flex", flexDirection: "column", gap: "24px" }}
    >
      <div className="ttdk-card">
        <div className="ttdk-card-head">
          <div className="ttdk-card-title">
            1. Pemasangan Komponen &lt;Sonner /&gt; di Root Layout
          </div>
        </div>
        <div className="ttdk-card-body">
          <p
            style={{
              margin: "0 0 14px",
              fontSize: "13.5px",
              color: "var(--ttdk-text-secondary, #6b7280)",
              lineHeight: 1.5,
            }}
          >
            Pasang komponen <code>&lt;Sonner /&gt;</code> satu kali di tingkat root aplikasi
            (misalnya pada <code>app/layout.tsx</code>). Anda dapat menyesuaikan posisi tampilan,
            batas durasi, tema, dan warna status secara langsung melalui props komponen.
          </p>
        </div>
        <CodeSnippet code={CODE_LAYOUT} />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(420px, 1fr))",
          gap: "20px",
        }}
      >
        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">2. Varian Status Semantik</div>
          </div>
          <div
            className="ttdk-card-body"
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              <Button
                variant="primary"
                onClick={() => {
                  toast.success("Data Pasien Berhasil Disimpan", {
                    description: "Rekam medis telah disinkronkan ke server SATUSEHAT.",
                  });
                }}
              >
                Toast Sukses
              </Button>
              <Button
                variant="danger"
                onClick={() => {
                  toast.error("Gagal Memuat Data Fasyankes", {
                    description: "Terjadi kesalahan jaringan atau server sedang sibuk.",
                  });
                }}
              >
                Toast Error
              </Button>
              <Button
                variant="info"
                onClick={() => {
                  toast.info("Pembaruan Sistem Tersedia", {
                    description: "Versi 2.1.0 menghadirkan fitur interoperabilitas terbaru.",
                  });
                }}
              >
                Toast Info
              </Button>
              <Button
                variant="warning"
                onClick={() => {
                  toast.warning("Batas Percobaan Autentikasi", {
                    description: "Tersisa 1 kali percobaan login sebelum akun terkunci.",
                  });
                }}
              >
                Toast Peringatan
              </Button>
            </div>
            <p
              style={{
                margin: "12px 0 0",
                fontSize: "13px",
                color: "var(--ttdk-text-secondary, #6b7280)",
              }}
            >
              Klik tombol di atas untuk melihat animasi notifikasi muncul secara mulus di sudut
              layar.
            </p>
          </div>
          <CodeSnippet code={CODE_SEMANTIC} />
        </div>

        <div className="ttdk-card">
          <div className="ttdk-card-head">
            <div className="ttdk-card-title">3. Aksi Interaktif &amp; Operasi Asinkron</div>
          </div>
          <div
            className="ttdk-card-body"
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              <Button
                variant="primary"
                appearance="outline"
                onClick={() => {
                  toast("Data resep obat telah dihapus", {
                    description: "Item dapat dipulihkan dalam 30 hari.",
                    action: {
                      label: "Urungkan",
                      onClick: () => toast.success("Tindakan berhasil dibatalkan!"),
                    },
                  });
                }}
              >
                Toast dengan Aksi (Urungkan)
              </Button>
              <Button
                variant="neutral"
                onClick={() => {
                  toast.promise<{ filename: string }>(
                    () =>
                      new Promise((resolve, reject) => {
                        setTimeout(() => {
                          if (Math.random() > 0.15) {
                            resolve({ filename: "hasil_laboratorium.pdf" });
                          } else {
                            reject(new Error("Gagal mengunggah"));
                          }
                        }, 2000);
                      }),
                    {
                      loading: "Mengunggah berkas rekam medis...",
                      success: (data) => `Berkas ${data?.filename || "data"} siap diunduh!`,
                      error: "Gagal mengunggah berkas. Silakan coba kembali.",
                    }
                  );
                }}
              >
                Toast Promise (Asinkron)
              </Button>
            </div>
            <p
              style={{
                margin: "12px 0 0",
                fontSize: "13px",
                color: "var(--ttdk-text-secondary, #6b7280)",
              }}
            >
              Mendukung callback aksi pemulihan dan penanganan siklus{" "}
              <em>memuat &rarr; sukses / error</em> otomatis.
            </p>
          </div>
          <CodeSnippet code={CODE_INTERACTIVE} />
        </div>
      </div>
    </div>
  );
}

export default function SonnerPage() {
  return (
    <ComponentDocPage
      title="Toast / Sonner"
      desc="Notifikasi mengambang (toast) dengan transisi animasi halus, status semantik kaya warna (richColors), dan penanganan operasi asinkron (Promise)."
      pkg="@ttdk-design-system/library-react/web/sonner"
    >
      <SonnerShowcase />
    </ComponentDocPage>
  );
}

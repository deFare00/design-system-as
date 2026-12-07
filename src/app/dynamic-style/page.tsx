"use client";

import Button from "@ttdk-design-system/library-react/web/button";
import "@ttdk-design-system/library-react/web/button/button.css";
import { CodeXml, Cpu, Info, Moon, Server, SlidersVertical, Sparkles } from "lucide-react";
import { CodeSnippet } from "@/components/docs/CodeSnippet";

const buttonUiCode = `import Button from "@ttdk-design-system/library-react/web/button";

export default function Example() {
  return (
    <Button
      variant="primary"
      ui={{
        background: "var(--ttdk-color-brand-green-500)",
        color: "#ffffff",
        borderRadius: "8px",
        padding: "10px 20px",
        fontWeight: 500,
        fontSize: "14px",
        minHeight: "44px",
        boxShadow: "0 1px 2px rgba(0, 0, 0, 0.05)",
        transition: "background-color 0.15s ease, transform 0.15s ease",
        hover: {
          background: "var(--ttdk-color-brand-green-600)",
          transform: "translateY(-3px)",
        },
        active: {
          transform: "translateY(0)",
        },
        focus: {
          backgroundColor: "var(--ttdk-color-green-700)",
          outline: "2px solid var(--ttdk-color-green-700)",
          outlineOffset: "2px",
        },
        dark: {
          background: "var(--ttdk-color-brand-green-600)",
          hover: { background: "var(--ttdk-color-brand-green-500)" },
        },
      }}
    >
      Simpan Perubahan
    </Button>
  );
}`;

const accordionStyleCode = `import Accordion from "@ttdk-design-system/library-react/web/accordion";

export default function AccordionCustomDemo() {
  return (
    <Accordion
      items={items}
      titleStyle={{
        color: "#0f172a",
        letterSpacing: "0.2px",
        hover: { color: "#0d6b67" },
        dark: { color: "#f8fafc" },
        lg: { fontSize: "18px" },
      }}
      contentStyle={{
        lineHeight: "1.75",
        dark: { backgroundColor: "#1e293b", color: "#cbd5e1" },
      }}
      iconStyle={{
        color: "#0d9488",
        dark: { color: "#2dd4bf" },
      }}
    />
  );
}`;

const runtimeCssCode = `/* Aturan breakpoint responsif yang didaftarkan ke <head> */
@media (min-width: 768px) {
  [style*="--ttdk-ui-padding-md:"] {
    padding: var(--ttdk-ui-padding-md) !important;
  }
  [style*="--ttdk-ui-font-size-md:"] {
    font-size: var(--ttdk-ui-font-size-md) !important;
  }
}

/* Aturan dark mode dan listener pseudo-state berbasis custom properties */
.dark [style*="--ttdk-ui-dark-background:"],
[data-theme="dark"] [style*="--ttdk-ui-dark-background:"] {
  background: var(--ttdk-ui-dark-background) !important;
}

[style*="--ttdk-ui-hover-background:"]:hover {
  background: var(--ttdk-ui-hover-background) !important;
}`;

export default function DynamicStylePage() {
  return (
    <div className="ttdk-theming-page max-w-6xl mx-auto pb-16">
      <header className="border-b border-slate-200 dark:border-zinc-800 pb-8">
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Styling Dinamis &amp; Runtime Engine
        </h1>
        <p className="text-sm md:text-base text-slate-600 dark:text-zinc-400 mt-3 leading-relaxed">
          TTDK Design System menyertakan engine injeksi CSS dinamis pada runtime untuk
          memfasilitasi penyesuaian gaya langsung pada komponen. Melalui prop{" "}
          <kbd>ui</kbd> dan properti styling sub-elemen, Anda dapat menulis deklarasi CSS
          lengkap, pseudo-class (<kbd>hover</kbd>, <kbd>focus</kbd>, <kbd>active</kbd>),
          breakpoint responsif, serta mode gelap secara deklaratif tanpa stylesheet
          terpisah.
        </p>
      </header>

      <section className="mt-10">
        <h2 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Cpu size={18} className="text-teal-700 dark:text-teal-400" />
          Arsitektur Hybrid: Direct Inline Style dan CSS Variables Bridge
        </h2>
        <p className="text-xs md:text-sm text-slate-600 dark:text-zinc-400 mt-2 mb-6 leading-relaxed">
          Berbeda dari CSS-in-JS konvensional yang mengompilasi style menjadi nama class
          acak (hashing), TTDK Styling Engine menempatkan deklarasi style langsung ke
          atribut <kbd>style</kbd> elemen HTML serta memetakannya ke CSS Custom Properties{" "}
          <kbd>--ttdk-ui-*</kbd>. Pendekatan ini dipilih berdasarkan pertimbangan berikut:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-zinc-900/60 border border-slate-200 dark:border-zinc-800">
            <span className="text-xs font-bold text-teal-700 dark:text-teal-400 block mb-1">
              Evaluasi Native Browser
            </span>
            <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
              Browser langsung memproses nilai style dari atribut HTML tanpa jeda
              komputasi hashing string di setiap siklus render ulang.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-zinc-900/60 border border-slate-200 dark:border-zinc-800">
            <span className="text-xs font-bold text-teal-700 dark:text-teal-400 block mb-1">
              Isolasi Lingkup Lokal
            </span>
            <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
              Deklarasi terikat langsung pada elemen lokal lewat namespace{" "}
              <code>--ttdk-ui-*</code>, sehingga mencegah benturan nama class antar
              komponen.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-zinc-900/60 border border-slate-200 dark:border-zinc-800">
            <span className="text-xs font-bold text-teal-700 dark:text-teal-400 block mb-1">
              Jembatan CSS Custom Properties
            </span>
            <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
              Pseudo-state seperti <code>:hover</code> dan <code>:active</code> yang tidak
              didukung inline style standar dijembatani melalui variabel reaktif dan
              listener CSS bawaan komponen.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-zinc-900/60 border border-slate-200 dark:border-zinc-800">
            <span className="text-xs font-bold text-teal-700 dark:text-teal-400 block mb-1">
              Transparansi Inspeksi DevTools
            </span>
            <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
              Nama token dan nilai CSS terbaca langsung di panel Elements DevTools tanpa
              tertutup class hash acak, mempermudah inspeksi dan debugging langsung.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-xs">
          <div className="px-4 py-2.5 border-b border-slate-200 dark:border-zinc-800 bg-slate-50/70 dark:bg-zinc-900/60 flex items-center justify-between">
            <span className="text-xs text-slate-600 dark:text-zinc-400">
              Output Rule CSS yang Didaftarkan ke &lt;head&gt;
            </span>
          </div>
          <CodeSnippet code={runtimeCssCode} lang="css" defaultMode="code" />
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Server size={18} className="text-teal-700 dark:text-teal-400" />
          Dukungan Server-Side Rendering (SSR)
        </h2>
        <p className="text-xs md:text-sm text-slate-600 dark:text-zinc-400 mt-2 mb-6 leading-relaxed">
          TTDK Styling Engine kompatibel secara native dengan lingkungan SSR (seperti
          Next.js App Router dan Pages Router, Remix, Astro, dan Nuxt) tanpa konfigurasi
          tambahan:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-zinc-900/60 border border-slate-200 dark:border-zinc-800">
            <span className="text-xs font-bold text-teal-700 dark:text-teal-400 block mb-1">
              Zero FOUC
            </span>
            <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
              Markup HTML yang dikirim server sudah menyertakan atribut style dan variabel
              CSS lengkap. Halaman langsung tampil terformat sebelum berkas JavaScript
              selesai diunduh.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-zinc-900/60 border border-slate-200 dark:border-zinc-800">
            <span className="text-xs font-bold text-teal-700 dark:text-teal-400 block mb-1">
              Bebas Hydration Mismatch
            </span>
            <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
              Transformasi objek style menghasilkan nilai deterministik yang identik di
              server dan client, menghindari peringatan ketidaksesuaian markup saat proses
              hidrasi.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-zinc-900/60 border border-slate-200 dark:border-zinc-800">
            <span className="text-xs font-bold text-teal-700 dark:text-teal-400 block mb-1">
              Pelindung Runtime Server
            </span>
            <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
              Operasi DOM dipagari dengan pengecekan lingkungan{" "}
              <kbd>typeof document === &quot;undefined&quot;</kbd>. Aturan media query
              didaftarkan saat komponen terpasang di browser tanpa memicu error di server.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <CodeXml size={18} className="text-teal-700 dark:text-teal-400" />
          Penggunaan pada Komponen Utama (Prop ui)
        </h2>
        <p className="text-xs md:text-sm text-slate-600 dark:text-zinc-400 mt-1 mb-4 leading-relaxed">
          Prop <code>ui</code> tersedia pada seluruh komponen individual seperti{" "}
          <code>Button</code>, <code>Badge</code>, <code>Card</code>, dan <code>Alert</code>:
        </p>
        <div className="mb-4 p-6 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50/60 dark:bg-zinc-950/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-slate-800 dark:text-zinc-200 block">
              Pratinjau Komponen Langsung
            </span>
            <span className="text-xs text-slate-500 dark:text-zinc-400">
              Arahkan kursor atau klik tombol untuk menguji reaktivitas hover dan active
            </span>
          </div>
          <Button
            variant="primary"
            ui={{
              background: "var(--ttdk-color-brand-green-500)",
              color: "#ffffff",
              borderRadius: "8px",
              padding: "10px 20px",
              fontWeight: 500,
              fontSize: "14px",
              minHeight: "44px",
              boxShadow: "0 1px 2px rgba(0, 0, 0, 0.05)",
              transition: "background-color 0.15s ease, transform 0.15s ease",
              hover: {
                background: "var(--ttdk-color-brand-green-600)",
                transform: "translateY(-3px)",
              },
              active: {
                transform: "translateY(0)",
              },
              focus: {
                backgroundColor: "var(--ttdk-color-green-700)",
                outline: "2px solid var(--ttdk-color-green-700)",
                outlineOffset: "2px",
              },
              dark: {
                background: "var(--ttdk-color-brand-green-600)",
                hover: { background: "var(--ttdk-color-brand-green-500)" },
              },
            }}
          >
            Simpan Perubahan
          </Button>
        </div>
        <CodeSnippet code={buttonUiCode} lang="tsx" defaultMode="code" />
      </section>

      <section className="mt-12">
        <h2 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <SlidersVertical size={18} className="text-teal-700 dark:text-teal-400" />
          Kustomisasi Sub-Elemen Anatomi
        </h2>
        <p className="text-xs md:text-sm text-slate-600 dark:text-zinc-400 mt-1 mb-4 leading-relaxed">
          Komponen komposit yang memiliki struktur anatomi berjenjang (seperti{" "}
          <kbd>Accordion</kbd>, <kbd>Dropdown</kbd>, dan <kbd>Table</kbd>) menyediakan prop
          styling terarah untuk masing-masing bagian, misalnya <kbd>titleStyle</kbd>,{" "}
          <kbd>contentStyle</kbd>, dan <kbd>iconStyle</kbd>:
        </p>
        <CodeSnippet code={accordionStyleCode} lang="tsx" defaultMode="code" />
      </section>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-5 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 shadow-xs">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-3">
            <Sparkles size={16} className="text-teal-700 dark:text-teal-400" />
            Standar Breakpoint Mobile-First
          </h3>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mb-3">
            Gunakan key berikut sebagai modifier bersarang untuk mengatur layout responsif:
          </p>
          <div className="space-y-1.5 text-xs font-mono">
            {[
              ["sm", "min-width: 640px"],
              ["md", "min-width: 768px"],
              ["lg", "min-width: 1024px"],
              ["xl", "min-width: 1280px"],
              ["2xl", "min-width: 1536px"],
            ].map(([bp, media]) => (
              <div
                key={bp}
                className="flex justify-between p-2 rounded-lg bg-slate-50 dark:bg-zinc-800/60 border border-slate-100 dark:border-zinc-800"
              >
                <span className="font-bold text-teal-700 dark:text-teal-400">{bp}</span>
                <span className="text-slate-500 dark:text-zinc-400">{media}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-5 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 shadow-xs">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-3">
            <Moon size={16} className="text-teal-700 dark:text-teal-400" />
            Integrasi Mode Gelap (dark modifier)
          </h3>
          <p className="text-xs text-slate-600 dark:text-zinc-400 mb-3 leading-relaxed">
            Deklarasikan penyesuaian di dalam objek <code>dark: {"{ ... }"}</code>. Aturan
            akan aktif otomatis ketika elemen root atau kontainer memiliki class{" "}
            <code>.dark</code> atau atribut <code>[data-theme=&quot;dark&quot;]</code>:
          </p>
          <pre className="p-3 rounded-lg bg-slate-900 text-teal-300 font-mono text-xs overflow-x-auto leading-relaxed">
{`dark: {
  backgroundColor: "#1e293b",
  color: "#f8fafc",
  hover: {
    backgroundColor: "#334155"
  }
}`}
          </pre>
        </div>
      </div>

      <section className="mt-12 p-5 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 flex items-start gap-3.5">
        <div className="p-2 rounded-lg bg-teal-700 text-white shrink-0">
          <Info size={16} />
        </div>
        <div className="text-xs md:text-sm leading-relaxed text-slate-700 dark:text-zinc-300">
          <strong className="text-slate-900 dark:text-white block mb-0.5">
            Panduan Penggunaan Varian Bawaan vs Styling Dinamis
          </strong>
          Gunakan varian bawaan komponen (seperti <kbd>variant=&quot;primary&quot;</kbd>{" "}
          dan <kbd>size=&quot;md&quot;</kbd>) sebagai dasar untuk menjaga konsistensi
          visual SatuSehat. Manfaatkan styling dinamis (melalui prop <kbd>ui</kbd> atau{" "}
          <kbd>*Style</kbd>) untuk kebutuhan tata letak kontekstual, responsivitas khusus,
          atau penyesuaian mikro per halaman tanpa merusak isolasi modul CSS komponen.
        </div>
      </section>
    </div>
  );
}

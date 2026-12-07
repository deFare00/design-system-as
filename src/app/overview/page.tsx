"use client";

import Accordion from "@ttdk-design-system/library-react/web/accordion";
import "@ttdk-design-system/library-react/web/accordion/accordion.css";

const faqItems = [
  {
    value: "faq-1",
    title: "Mengapa menggunakan TTDK Design System daripada pustaka pihak ketiga?",
    content: (
      <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
        Pustaka ini adalah acuan resmi dari TTDK Kementerian Kesehatan RI. Menggunakannya
        memastikan aplikasi Anda selaras dengan panduan visual SATUSEHAT, memenuhi standar
        kepatuhan regulasi data kesehatan, serta menghemat waktu pengembangan antarmuka.
      </p>
    ),
  },
  {
    value: "faq-2",
    title: "Bagaimana cara agen AI memanfaatkan fitur AI-Ready di proyek saya?",
    content: (
      <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
        Anda dapat mengarahkan agen AI koding (seperti Cursor, Claude Code, atau
        Antigravity) ke berkas{" "}
        <kbd className="text-xs sm:text-sm px-1.5 py-0.5 rounded bg-slate-100 dark:bg-zinc-800 text-teal-700 dark:text-teal-400 font-mono">
          node_modules/@ttdk-design-system/library-react/llms.txt
        </kbd>{" "}
        atau{" "}
        <kbd className="text-xs sm:text-sm px-1.5 py-0.5 rounded bg-slate-100 dark:bg-zinc-800 text-teal-700 dark:text-teal-400 font-mono">
          AI_GUIDE.md
        </kbd>
        . Agen akan langsung memahami struktur impor, varian, dan prop yang valid tanpa
        melakukan halusinasi kode.
      </p>
    ),
  },
  {
    value: "faq-3",
    title: "Bagaimana cara menginstal dan mengonfigurasinya?",
    content: (
      <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
        Anda cukup menginstal paket melalui manajer paket npm, mengimpor stylesheet token
        di berkas entri aplikasi, dan menambahkan preset Tailwind CSS ke dalam konfigurasi
        proyek Anda (Opsional).
      </p>
    ),
  },
  {
    value: "faq-4",
    title: "Apakah komponen mendukung mode gelap?",
    content: (
      <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
        Ya, seluruh komponen otomatis beradaptasi dengan mode gelap saat kelas{" "}
        <kbd className="text-xs sm:text-sm px-1.5 py-0.5 rounded bg-slate-100 dark:bg-zinc-800 text-teal-700 dark:text-teal-400 font-mono">
          dark
        </kbd>{" "}
        diterapkan pada elemen induk dokumen (HTML atau Body).
      </p>
    ),
  },
];

export default function OverviewPage() {
  return (
    <div className="space-y-10 pb-16">
      <div className="space-y-3">
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Pengenalan
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            Fondasi visual dan komponen antarmuka resmi untuk membangun produk layanan
            kesehatan digital Kementerian Kesehatan Republik Indonesia. Aksesibel, modular,
            dan siap pakai.
          </p>
        </div>
      </div>

      <div className="border-t border-slate-200/80 dark:border-zinc-800" />

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Tentang TTDK Design System
        </h2>
        <div className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          <p>
            TTDK Design System adalah sistem desain resmi yang dikembangkan oleh TTDK
            Kementerian Kesehatan RI. Pustaka ini dirancang untuk memastikan keselarasan
            pengalaman visual, keterbacaan data klinis, dan interoperabilitas pada seluruh
            aplikasi di ekosistem SATUSEHAT.
          </p>
          <p>
            Berbeda dengan pustaka UI umum, setiap token warna, spasi, tipografi, dan pola
            komponen di sini telah disesuaikan dengan kebutuhan aplikasi kesehatan, mulai
            dari aplikasi rekam medis elektronik (RME), dashboard faskes, hingga portal
            layanan masyarakat umum.
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Karakteristik Utama
        </h2>
        <ul className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed list-disc pl-5">
          <li>
            <strong className="text-slate-900 dark:text-white font-semibold">
              Aksesibilitas Standar WCAG 2.1 AA:
            </strong>{" "}
            Semua elemen interaktif, kontras warna teks, dan hierarki visual diuji secara
            ketat agar mudah dibaca dan dioperasikan oleh tenaga medis maupun pasien,
            termasuk navigasi keyboard penuh.
          </li>
          <li>
            <strong className="text-slate-900 dark:text-white font-semibold">
              Arsitektur Token Semantik 2 Tingkat:
            </strong>{" "}
            Menggunakan pembagian token primitif dan semantik. Mendukung tema terang dan
            gelap secara bawaan melalui CSS variable dan kelas <kbd>.dark</kbd>.
          </li>
          <li>
            <strong className="text-slate-900 dark:text-white font-semibold">
              AI-Ready Secara Bawaan:
            </strong>{" "}
            Menyertakan berkas <kbd>llms.txt</kbd>, <kbd>AI_GUIDE.md</kbd>, dan{" "}
            <kbd>ttdk-manifest.json</kbd> langsung di dalam paket npm agar asisten AI
            koding (seperti Cursor, Claude Code, GitHub Copilot, Antigravity) dapat
            mengimpor dan menulis komponen tanpa halusinasi sintaksis.
          </li>
          <li>
            <strong className="text-slate-900 dark:text-white font-semibold">
              Kustomisasi Prop <kbd>:ui</kbd> :
            </strong>{" "}
            Setiap komponen menyediakan prop <kbd>:ui</kbd> bertipe data ketat untuk
            kustomisasi visual per elemen tanpa perlu menulis aturan CSS manual yang
            berisiko menimpa gaya global.
          </li>
          <li>
            <strong className="text-slate-900 dark:text-white font-semibold">
              Kompresi CSS dengan Lightning CSS:
            </strong>{" "}
            Memanfaatkan <kbd>lightningcss</kbd> untuk kompresi dan minifikasi berkas CSS,
            menghasilkan ukuran stylesheet yang ringkas dan efisiensi pemuatan halaman.
          </li>
          <li>
            <strong className="text-slate-900 dark:text-white font-semibold">
              Dukungan Formulir Kompleks:
            </strong>{" "}
            Dirancang agar dapat bekerja harmonis dengan skema validasi modern untuk
            menangani formulir klinis berjenjang dan status error secara rapi.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Dukungan Penuh AI Coding Assistant (AI-Ready)
        </h2>
        <div className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          <p>
            TTDK Design System dirancang dengan mempertimbangkan alur kerja modern bersama
            asisten koding berbasis kecerdasan buatan. Setiap paket pustaka npm secara
            bawaan menyertakan metadata dan dokumentasi terstruktur yang dioptimalkan
            untuk Large Language Models (LLM):
          </p>
          <ul className="space-y-2.5 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed list-disc pl-5">
            <li>
              <strong className="text-slate-900 dark:text-white font-semibold">
                Berkas llms.txt &amp; AI_GUIDE.md:
              </strong>{" "}
              Dokumentasi komprehensif berisi seluruh daftar komponen, path impor subpath,
              tabel props lengkap dengan tipe datanya, serta contoh penggunaan praktis
              yang siap dimuat ke dalam instruksi konteks AI (Cursor rules, Claude Code,
              Antigravity).
            </li>
            <li>
              <strong className="text-slate-900 dark:text-white font-semibold">
                Manifest Mesin (ttdk-manifest.json):
              </strong>{" "}
              Struktur data JSON terstandarisasi yang memetakan seluruh komponen, nama
              props, varian, dan stylesheet pendukung. Hal ini memungkinkan agen AI
              memvalidasi kode secara otomatis dan menghindari halusinasi properti palsu.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-white font-semibold">
                Arsitektur Pure CSS &amp; Prop :ui:
              </strong>{" "}
              Gaya komponen diisolasi dalam berkas CSS murni tanpa ketergantungan CLI yang
              rumit, sehingga agen AI dapat dengan mudah memodifikasi tampilan komponen
              menggunakan prop <kbd>:ui</kbd> dengan autocompletion TypeScript yang
              akurat.
            </li>
          </ul>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Dukungan Framework
        </h2>
        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          Pustaka ini bersifat modular dan agnostik, tersedia dalam bentuk paket resmi
          untuk berbagai ekosistem modern:
        </p>
        <ul className="space-y-2 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed list-disc pl-5">
          <li>
            <strong className="text-slate-900 dark:text-white font-semibold">React:</strong>{" "}
            Mendukung React 19, Next.js (App Router dan Pages Router), serta Vite via
            paket <kbd>@ttdk-design-system/library-react</kbd>.
          </li>
          <li>
            <strong className="text-slate-900 dark:text-white font-semibold">Vue:</strong>{" "}
            Mendukung Vue 3 dan Nuxt via paket <kbd>@ttdk-design-system/library-vue</kbd>.
          </li>
          <li>
            <strong className="text-slate-900 dark:text-white font-semibold">Svelte:</strong>{" "}
            Mendukung Svelte 5 dan SvelteKit via paket{" "}
            <kbd>@ttdk-design-system/library-svelte</kbd>.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Pertanyaan yang Sering Diajukan
        </h2>
        <Accordion items={faqItems} variant="default" size="md" />
      </section>
    </div>
  );
}

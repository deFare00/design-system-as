"use client";

import { CodeSnippet } from "@/components/docs/CodeSnippet";

const reactInstall = `npm install @ttdk-design-system/library-react
yarn add @ttdk-design-system/library-react # jika menggunakan yarn
pnpm add @ttdk-design-system/library-react # jika menggunakan pnpm
bun add @ttdk-design-system/library-react  # jika menggunakan bun`;

const vueInstall = `npm install @ttdk-design-system/library-vue
yarn add @ttdk-design-system/library-vue # jika menggunakan yarn
pnpm add @ttdk-design-system/library-vue # jika menggunakan pnpm
bun add @ttdk-design-system/library-vue  # jika menggunakan bun`;

const svelteInstall = `npm install @ttdk-design-system/library-svelte
yarn add @ttdk-design-system/library-svelte # jika menggunakan yarn
pnpm add @ttdk-design-system/library-svelte # jika menggunakan pnpm
bun add @ttdk-design-system/library-svelte  # jika menggunakan bun`;

const fontSnippet = `<!-- index.html -->
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap"
  rel="stylesheet"
/>`;

const cssSnippet = `// letakkan di globals.css
import "@ttdk-design-system/library-react/web/theme/tokens.css";

// bisa diletakkan bersama file komponen atau diletakkan di globals.css
import "@ttdk-design-system/library-react/web/button/button.css";
import "@ttdk-design-system/library-react/web/input/input.css";
import "@ttdk-design-system/library-react/web/selectbox/selectbox.css";
import "@ttdk-design-system/library-react/web/sonner/sonner.css";`;

const tailwindSnippet = `// tailwind.config.ts / tailwind.config.js
import ttdkPreset from "@ttdk-design-system/library-react/web/tailwind-preset";

export default {
  presets: [ttdkPreset],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@ttdk-design-system/**/*.{js,ts,jsx,tsx}"
  ],
};`;

export default function InstallationPage() {
  return (
    <div className="ttdk-install-page">
      <div className="ttdk-page-head">
        <h1 className="ttdk-page-title">Panduan Instalasi</h1>
        <p className="ttdk-page-desc">
          Cara menginstal dan mengonfigurasi @ttdk-design-system/library-react pada proyek
          React 19, Next.js, atau Vite Anda.
        </p>
      </div>

      <div className="ttdk-card" style={{ marginBottom: "24px" }}>
        <div className="ttdk-card-head">
          <div className="ttdk-card-title">1. Instal Paket Pustaka</div>
        </div>
        <div className="ttdk-card-body">
          <div className="border border-t-0 border-(--border) rounded-lg overflow-hidden mb-4">
            <CodeSnippet code={reactInstall} lang="bash" />
          </div>
          <div className="border border-t-0 border-(--border) rounded-lg overflow-hidden mb-4">
            <CodeSnippet code={vueInstall} lang="bash" />
          </div>
          <div className="border border-t-0 border-(--border) rounded-lg overflow-hidden">
            <CodeSnippet code={svelteInstall} lang="bash" />
          </div>
        </div>
      </div>

      <div className="ttdk-card" style={{ marginBottom: "24px" }}>
        <div className="ttdk-card-head">
          <div className="ttdk-card-title">2. Pasang Font (Manrope)</div>
        </div>
        <CodeSnippet code={fontSnippet} lang="html" defaultMode="code" />
      </div>

      <div className="ttdk-card" style={{ marginBottom: "24px" }}>
        <div className="ttdk-card-head">
          <div className="ttdk-card-title">3. Impor Stylesheet &amp; Token Desain</div>
        </div>
        <CodeSnippet code={cssSnippet} lang="typescript" defaultMode="code" />
      </div>

      <div className="ttdk-card">
        <div className="ttdk-card-head">
          <div className="ttdk-card-title">4. Konfigurasi Tailwind CSS (Opsional)</div>
        </div>
        <CodeSnippet code={tailwindSnippet} lang="typescript" defaultMode="code" />
      </div>
    </div>
  );
}

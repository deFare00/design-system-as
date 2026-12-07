import type { Metadata, Viewport } from "next";
import { Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { RootShellWrapper } from "@/components/docs/RootShellWrapper";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#00A896",
};

export const metadata: Metadata = {
  title: "SATUSEHAT Design System | TTDK Kementerian Kesehatan RI",
  description:
    "Satu sumber token, komponen, dan pola untuk semua produk SATUSEHAT.",
  authors: [{ name: "TTDK Kementerian Kesehatan RI", url: "https://dto.kemkes.go.id" }],
  keywords: [
    "SATUSEHAT",
    "Design System",
    "TTDK",
    "INA DIGITAL HEALTH",
    "Kementerian Kesehatan RI",
    "DTO Kemenkes",
    "Healthcare UI",
    "UI Kit",
    "Design Tokens",
    "React Components",
    "Tailwind CSS",
    "Medical Design System",
  ],
  creator: "Digital Transformation Office - Kementerian Kesehatan RI",
  publisher: "Kementerian Kesehatan Republik Indonesia",
  icons: {
    icon: "/design-system/icons/logo-only.svg",
    shortcut: "/design-system/icons/logo-only.svg",
    apple: "/design-system/icons/logo-only.svg",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://satusehat.kemkes.go.id/design-system/#website",
      url: "https://satusehat.kemkes.go.id/design-system",
      name: "SATUSEHAT Design System",
      description:
        "Dokumentasi resmi SATUSEHAT Design System oleh DTO Kementerian Kesehatan RI",
      publisher: {
        "@type": "GovernmentOrganization",
        name: "Kementerian Kesehatan Republik Indonesia",
        url: "https://kemkes.go.id",
      },
      inLanguage: ["id", "en"],
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": "https://satusehat.kemkes.go.id/design-system/#software",
      name: "SATUSEHAT Design System Components",
      programmingLanguage: ["TypeScript", "React", "Tailwind CSS"],
      description:
        "Koleksi komponen UI, token desain, dan pedoman desain untuk aplikasi kesehatan SATUSEHAT.",
      author: {
        "@type": "GovernmentOrganization",
        name: "TTDK Kementerian Kesehatan RI",
      },
    },
  ],
};

const themeInitScript = `
  try {
    var t = localStorage.getItem('ssds-theme') || localStorage.getItem('theme');
    var isD = t === 'dark' || (!t && window.matchMedia('(prefers-color-scheme: dark)').matches);
    if (isD) {
      document.documentElement.classList.add('dark');
      document.documentElement.setAttribute('data-theme', 'dark');
      document.documentElement.style.colorScheme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.setAttribute('data-theme', 'light');
      document.documentElement.style.colorScheme = 'light';
    }
  } catch (_) {}
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${manrope.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className="antialiased bg-[#F4F5F7] text-slate-800 dark:bg-[#0e0d12] dark:text-[#ececf1]"
        suppressHydrationWarning
      >
        <RootShellWrapper>{children}</RootShellWrapper>
      </body>
    </html>
  );
}

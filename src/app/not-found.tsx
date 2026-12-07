"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useTranslation } from "react-i18next";
import "@/lib/i18n";
import { useMounted } from "@/lib/use-mounted";

export default function NotFound() {
  const { t } = useTranslation();
  const mounted = useMounted();
  const tr = (key: string, fallback: string) => (mounted ? t(key, fallback) : fallback);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6 py-16">
      <h1 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-slate-50 tracking-tight mb-3">
        404
      </h1>
      <p className="text-lg font-semibold text-slate-700 dark:text-slate-50 mb-2">
        {tr("ds.notFound.title", "Halaman Tidak Ditemukan")}
      </p>
      <p className="text-sm text-slate-500 dark:text-slate-100 max-w-md mb-8">
        {tr(
          "ds.notFound.content",
          "Halaman dokumentasi yang Anda tuju tidak ditemukan atau telah dipindahkan."
        )}
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-(--ttdk-brand-default) text-white! text-sm font-semibold hover:bg-(--ttdk-brand-strong) transition-all shadow-sm no-underline!"
      >
        <ArrowLeft size={16} />
        <span>{tr("ds.notFound.back_btn", "Kembali ke Dokumentasi")}</span>
      </Link>
    </div>
  );
}

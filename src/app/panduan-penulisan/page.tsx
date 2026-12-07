"use client";

import { useState } from "react";
import Tabs from "@ttdk-design-system/library-react/web/tabs";
import "@ttdk-design-system/library-react/web/tabs/tabs.css";

const WRITING_TABS = [
  { id: "tone", label: "1. Tone of voice" },
  { id: "principles", label: "2. Writing Principles" },
  { id: "components", label: "3. Writing for Components" },
];

export default function PanduanPenulisanPage() {
  const [tab, setTab] = useState("tone");

  return (
    <div className="ttdk-writing-page mx-auto space-y-6 pb-20">
      <div className="ttdk-page-head space-y-3">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Panduan Penulisan
        </h1>
      </div>

      <div className="my-5">
        <Tabs
          value={tab}
          onChange={(v) => setTab(v)}
          items={WRITING_TABS.map((t) => ({ value: t.id, label: t.label }))}
        />
      </div>

      {tab === "tone" && (
        <section className="space-y-6 pt-2">
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              1. Tone of voice
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Seluruh produk Kemenkes akan memiliki tone yang sama. Ada beberapa tone of
              voice yang akan ditemukan di keseluruhan produk-produk di bawah DTO Kemenkes:
            </p>
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 list-disc list-inside">
              <li>
                <strong>
                  <em>Trustworthy</em>
                </strong>{" "}
                (dapat dipercaya) → Terpercaya untuk memberikan informasi kesehatan
                terhadap pengguna.
              </li>
              <li>
                <strong>
                  <em>Solutive</em>
                </strong>{" "}
                (solutif) → Memberikan solusi kepada masalah yang dihadapi oleh pengguna.
              </li>
              <li>
                <strong>
                  <em>Humble</em>
                </strong>{" "}
                (rendah hati) → Pengguna akan tetap dihormati dengan panggilan ‘Anda’
                dikombinasi dengan diksi yang tidak terlalu baku serta tidak terlalu teknis
                untuk menyampaikan pesan.
              </li>
              <li>
                <strong>
                  <em>Emphatic</em>
                </strong>{" "}
                (empati) → Memahami perasaan yang dialami pengguna saat menggunakan SSM.
              </li>
            </ul>
          </div>

          <div className="space-y-3 pt-4 border-t border-slate-200/80 dark:border-[#2e2d3b]">
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Selain itu, ada juga tone of voice yang menjadi ciri produk berdasarkan
              penggunanya:
            </p>
            <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
              <div className="p-4 rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#181720] space-y-1">
                <div className="font-bold text-slate-900 dark:text-white">
                  Tone of voice SATUSEHAT Mobile:
                </div>
                <p className="leading-relaxed">
                  <em>Casual</em> → Menggunakan bahasa yang casual. SATUSEHAT Mobile
                  menggunakan diksi sehari-hari namun tidak berlebihan dan menghindari
                  “catchphrase-catchphrase” populer atau viral.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#181720] space-y-1">
                <div className="font-bold text-slate-900 dark:text-white">
                  Tone of voice Primer-PMO-ASPAK-Farmalkes:
                </div>
                <p className="leading-relaxed">
                  <em>Semi formal</em> → Menggunakan bahasa yang semi formal. Pengguna
                  akan tetap dihormati dengan panggilan ‘Anda’ dikombinasi dengan diksi
                  yang tidak terlalu baku serta tidak terlalu teknis untuk menyampaikan
                  pesan.
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed pt-2">
              Tone of voice casual digunakan di produk-produk yang memiliki end-user
              masyarakat umum. Hal ini diharapkan akan menumbuhkan engagement dan kedekatan
              dengan masyarakat umum.
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Sedangkan tone of voice semi formal digunakan di produk-produk memiliki
              end-user fasilitas kesehatan, dokter, suster, dan tenaga kesehatan lainnya.
              Hal ini menunjukkan hirarki vertikal yang jelas bagi kementerian kesehatan
              sebagai regulator.
            </p>
          </div>

          <div className="space-y-3 pt-4 border-t border-slate-200/80 dark:border-[#2e2d3b]">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              1.2 Persona
            </h3>
            <div className="rounded-xl border border-slate-200 dark:border-[#2e2d3b] overflow-hidden bg-white dark:bg-[#181720]">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-[#2e2d3b] bg-slate-50 dark:bg-[#201f28] text-slate-700 dark:text-slate-300 font-bold">
                      <th className="p-3.5 w-1/4">Type of users</th>
                      <th className="p-3.5 w-2/5">Definition</th>
                      <th className="p-3.5 w-1/3">Product attribution</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-[#2e2d3b]">
                    <tr>
                      <td className="p-3.5 align-top font-bold text-slate-900 dark:text-white">
                        Masyarakat
                      </td>
                      <td className="p-3.5 align-top text-slate-600 dark:text-slate-400 leading-relaxed">
                        Masyarakat umum yang menerima/menikmati layanan yang terdapat di
                        seluruh ekosistem SATUSEHAT atau produk digital resmi lainnya milik
                        Kemenkes Indonesia
                      </td>
                      <td className="p-3.5 align-top text-slate-700 dark:text-slate-300 leading-relaxed">
                        SATUSEHAT Mobile, Notifikasi WhatsApp, CKG, KFA Farmasi, Website
                        SATSEHAT, Simpidi 2.0, Logbook Internsip
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3.5 align-top font-bold text-slate-900 dark:text-white">
                        Tenaga Medis &amp; Tenaga Kesehatan
                      </td>
                      <td className="p-3.5 align-top text-slate-600 dark:text-slate-400 leading-relaxed">
                        Pengguna yang dapat mengakses layanan pencatatan, informasi medis
                        dan profesi, serta pembelajaran kesehatan yang ada di ekosistem
                        SATUSEHAT
                      </td>
                      <td className="p-3.5 align-top text-slate-700 dark:text-slate-300 leading-relaxed">
                        SATUSEHAT SDMK, ASIK, CKG, Tatalaksana, WhatsApp Chatbot,
                        Farmalkes, ASPAK, SATUSEHAT Resep, Plataran Sehat
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3.5 align-top font-bold text-slate-900 dark:text-white">
                        Stakeholders (Dinas kesehatan, internal kemenkes, industri farmasi, RS dll)
                      </td>
                      <td className="p-3.5 align-top text-slate-600 dark:text-slate-400 leading-relaxed">
                        Pengguna yang dapat melakukan monitoring layanan kesehatan untuk
                        mencapai keputusan, capaian, dan strategi kesehatan di Indonesia.
                      </td>
                      <td className="p-3.5 align-top text-slate-700 dark:text-slate-300 leading-relaxed">
                        SATUSEHAT Platform, ASIK Website, KFA Farmasi, SATUSEHAT Data
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      )}

      {tab === "principles" && (
        <section className="space-y-6 pt-2">
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              2. Writing Principles
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Terdapat 5 <em>writing principles</em> atau prinsip menulis pada
              produk-produk di bawah Kementerian Kesehatan RI, antara lain:
            </p>
            <ol className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-decimal list-inside">
              <li>
                <strong>Capitalization</strong> (Kapitalisasi/Penulisan huruf besar)
              </li>
              <li>
                <strong>Date &amp; Time</strong> (Tanggal dan waktu)
              </li>
              <li>
                <strong>Grammar</strong> (Sesuai tata bahasa)
              </li>
              <li>
                <strong>Use of Numbers</strong> (Penggunaan angka)
              </li>
              <li>
                <strong>Abbreviations and Acronyms</strong> (Singkatan dan akronim)
              </li>
            </ol>
          </div>

          <div className="space-y-3 pt-4 border-t border-slate-200/80 dark:border-[#2e2d3b]">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              2.1 Capitalization
            </h3>
            <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
              <div className="p-4 rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#181720] space-y-1">
                <div className="font-bold text-slate-900 dark:text-white">Title case</div>
                <p className="leading-relaxed">
                  Kapitalisasi kalimat hanya pada tiap kata yang berada pada awal kalimat
                  dan beberapa kata benda tertentu.
                </p>
                <p className="text-slate-600 dark:text-slate-400">
                  Contoh: Nama fitur, Nama orang, CTA <em>Button</em>, akronim, profesi,
                  dll.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#181720] space-y-1">
                <div className="font-bold text-slate-900 dark:text-white">
                  Sentence case
                </div>
                <p className="leading-relaxed">
                  Kapitalisasi kalimat hanya pada tiap kata yang berada pada awal kalimat
                  dan beberapa kata benda tertentu.
                </p>
                <p className="text-slate-600 dark:text-slate-400">
                  Contoh: <em>Hero banner, title pop-up, column title,</em> alamat,{" "}
                  <em>body text,</em> kepanjangan dari singkatan
                </p>
              </div>
              <div className="p-4 rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#181720] space-y-1">
                <div className="font-bold text-slate-900 dark:text-white">Upper case</div>
                <p className="leading-relaxed">
                  Kapitalisasi untuk semua huruf dalam kalimat/kata; digunakan pada
                  variabel pengukuran.
                </p>
                <p className="text-slate-600 dark:text-slate-400">
                  Contoh: Tinggi Badan (TB), Berat Badan (BB), dst.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-slate-200/80 dark:border-[#2e2d3b]">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              2.2 Date &amp; Time
            </h3>
            <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
              <div className="p-4 rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#181720] space-y-1">
                <div className="font-bold text-slate-900 dark:text-white">
                  Data use case
                </div>
                <p className="leading-relaxed">
                  Untuk pengisian data, tanggal dapat ditulis dengan format dd-mm-yy atau
                  dd-mm-yyyy:
                </p>
                <p className="text-slate-600 dark:text-slate-400">
                  Contoh:
                  <br />
                  21-10-22 (dd-mm-yy)
                  <br />
                  21-10-2022 (dd-mm-yyyy)
                </p>
              </div>
              <div className="p-4 rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#181720] space-y-1">
                <div className="font-bold text-slate-900 dark:text-white">
                  Information use case
                </div>
                <p className="leading-relaxed">
                  Untuk pengisian informasi, tanggal dapat ditulis dengan format:
                </p>
                <p className="text-slate-600 dark:text-slate-400">
                  dd (spasi) 3 huruf depan nama bulan (spasi) yyyy
                  <br />
                  Contoh: 21 Okt 2022
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-slate-200/80 dark:border-[#2e2d3b]">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              2.3 Grammar
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Menggunakan kalimat aktif daripada pasif untuk:
            </p>
            <ul className="space-y-1 text-sm text-slate-700 dark:text-slate-300 list-disc list-inside">
              <li>Membuat konten yang ringkas dan jelas</li>
              <li>
                Mendorong <em>user</em> untuk melakukan sesuatu atau mengambil tindakan
              </li>
            </ul>
          </div>

          <div className="space-y-3 pt-4 border-t border-slate-200/80 dark:border-[#2e2d3b]">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              2.4 Use of Numbers
            </h3>
            <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
              <div className="p-4 rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#181720] space-y-1">
                <div className="font-bold text-slate-900 dark:text-white">
                  Quantity use case
                </div>
                <p className="leading-relaxed">Angka digunakan untuk menyebutkan jumlah.</p>
                <p className="text-slate-600 dark:text-slate-400">
                  Contoh:
                  <br />
                  Satu kali → 1 kali
                  <br />
                  Tiga kesempatan → 3 kesempatan
                </p>
              </div>
              <div className="p-4 rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#181720] space-y-1">
                <div className="font-bold text-slate-900 dark:text-white">
                  Time use case
                </div>
                <p className="leading-relaxed">Angka digunakan untuk menyebutkan waktu.</p>
                <p className="text-slate-600 dark:text-slate-400">
                  Contoh:
                  <br />
                  Enam tahun → 6 tahun
                  <br />
                  Lima hari → 5 hari
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-slate-200/80 dark:border-[#2e2d3b]">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              2.5 Abbreviations and Acronyms
            </h3>
            <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
              <div className="p-4 rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#181720] space-y-1">
                <div className="font-bold text-slate-900 dark:text-white">
                  General terms
                </div>
                <p className="leading-relaxed">
                  Singkatan atau akronim umum yang dikenal masyarakat.
                </p>
                <p className="text-slate-600 dark:text-slate-400">
                  Contoh:
                  <br />
                  Maksimal → Maks.
                  <br />
                  Minimal → Min.
                  <br />
                  dan lain-lain → dll.
                  <br />
                  dan seterusnya → dst.
                  <br />
                  Rumah Sakit → RS
                  <br />
                  Pusat Kesehatan Masyarakat → Puskesmas
                </p>
              </div>
              <div className="p-4 rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#181720] space-y-1">
                <div className="font-bold text-slate-900 dark:text-white">
                  Specific terms
                </div>
                <p className="leading-relaxed">
                  Singkatan atau akronim khusus, terutama dalam lingkungan profesi tenaga
                  kesehatan.
                </p>
                <p className="text-slate-600 dark:text-slate-400">
                  Contoh:
                  <br />
                  Pos Pelayanan Terpadu → Posyandu
                  <br />
                  Anak di bawah 5 tahun → Balita
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {tab === "components" && (
        <section className="space-y-6 pt-2">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            3. Writing for Components
          </h2>

          <div className="p-4 sm:p-5 rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#181720] space-y-2">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              3.1 Button
            </h3>
            <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc list-inside">
              <li>
                Maks 3 kata &amp; tidak ada jumlah maksimal karakter: menyesuaikan dengan
                desain (diusahakan tidak mengurangi estetika desain)
              </li>
              <li>
                Penulisan CTA button menggunakan <strong>Title Case</strong>
              </li>
              <li>
                Alasan penggunaan Title Case pada button:
                <ol className="pl-6 mt-1 space-y-1 list-decimal list-inside">
                  <li>
                    <strong>
                      Meningkatkan <em>awareness user</em>
                    </strong>
                  </li>
                  <li>
                    <strong>
                      Lebih mudah untuk menjaga konsistensi karena umumnya hanya terdiri
                      dari 3 kata
                    </strong>
                  </li>
                </ol>
              </li>
            </ul>
          </div>

          <div className="p-4 sm:p-5 rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#181720] space-y-2">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              3.2 General Statement
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Kalimat yang berulang kali digunakan pada beberapa komponen UI. Kalimat
              tersebut penting karena dapat digunakan pada komponen UI yang berbeda.
              (Berlaku Situasional)
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Contoh: “Saya menyetujui syarat dan ketentuan yang berlaku”
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#181720] space-y-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                3.3 Error Message
              </h3>
              <p className="text-sm text-slate-700 dark:text-slate-300 mt-1 leading-relaxed">
                <strong>Error Message</strong> dibagi ke dalam 2 jenis;{" "}
                <strong>
                  <em>Error system</em>
                </strong>
                : error yang disebabkan oleh sistem dan{" "}
                <strong>
                  <em>Error user</em>
                </strong>
                : <em>error</em> yang disebabkan oleh user
              </p>
            </div>
            <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-[#282736]">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                <em>Error Messages - User</em>
              </h4>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                Ketentuan struktur error message:
                <br />
                Judul: stating the problems (jika terdapat situasi yang perlu
                dihighlight, maka gunakan judul)
                <br />
                Body Text: what’s next what they can do (be solutive)
                <br />
                Jumlah button: situasional (max 2)
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <em>Judul</em> menerangkan bahwa aksi yang dilakukan pengguna belum
                berhasil karena kesalahan tertentu, dan ditulis tanpa menyalahkan
                pengguna. Misalnya error kata sandi dan email salah. Maka judul ditulis:
                Belum berhasil masuk.
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                Hindari penggunaan kata &quot;jangan&quot; atau &quot;tidak&quot;, dan
                ganti dengan kata &quot;belum&quot; atau langsung berikan kalimat
                instruksi sebagai solusi untuk mengatasi error. Misal:{" "}
                <em>“NIK tidak sesuai format”</em>, ganti dengan{" "}
                <em>“NIK harus berupa angka sebanyak 16 karakter”</em>
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                Hindari penggunaan huruf besar (<em>UPPERCASE</em>)
              </p>
            </div>
            <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-[#282736]">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Error Messages - System
              </h4>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                Ketentuan struktur error message (pop up, full page, bottomsheet):
                <br />
                Judul: stating the problems
                <br />
                Body Text: what’s next what they can do (be solutive)
                <br />
                Jumlah button: situasional (max 2)
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                Judul menerangkan kondisi sesuai jenis error yang sedang terjadi. Misalnya
                error 500: internal server error, maka judul ditulis: Sistem sedang sibuk
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                Jangan menyalahkan pengguna
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                Hindari penggunaan kata “Tidak/Gagal” menjadi “Belum/Belum berhasil”
                harus disertai dengan solusi untuk langkah yang harus dilakukan agar
                pengguna dapat mencapai tujuannya.
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                Hindari penggunaan huruf besar (<em>UPPERCASE</em>)
              </p>
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#181720] space-y-2">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              3.4 Empty Message
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 font-medium">
              Full page
            </p>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Judul: stating the problems
              <br />
              Body Text: what’s next what they can do (be solutive)
              <br />
              Button: situasional (maksimal 1)
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#181720] space-y-2">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              3.5 Toaster
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <strong>Toaster (Toast Notification)</strong> adalah pesan notifikasi
              singkat yang muncul sementara yang memberikan feedback ke user, dan dapat
              hilang sendiri tanpa perlu interaksi.
            </p>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Jumlah kalimat: 1-3 kata atau maks 2 kalimat
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#181720] space-y-2">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              3.6 Coachmark
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <em>Coachmark</em> digunakan untuk memperkenalkan fitur baru pada pengguna
              dengan cara menuntun pengguna untuk memperoleh pengalaman yang maksimal pada
              fitur baru tersebut. Penggunaan judul menyesuaikan kondisi dan flow (Jika
              muncul di awal flow, dapat menggunakan judul)
            </p>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Jumlah kalimat: 1-2 kalimat
              <br />
              Jumlah karakter: judul (maks 22 karakter) body text (maks 54 karakter)
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#181720] space-y-2">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              3.7 Tooltip
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <em>Tooltip</em> merupakan informasi tambahan yang bersifat ringkas ketika
              pengguna menekan icon ‘i’ pada komponen UI tertentu. Informasi tambahan
              berfungsi untuk memperjelas fungsi dari komponen UI atau suatu fitur.
            </p>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Jumlah kalimat: 1-2 kalimat
              <br />
              Jumlah karakter: maks 240 karakter
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#181720] space-y-2">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              3.8 Bottomsheet
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <em>Bottomsheet</em> merupakan <em>placeholder</em> yang muncul dari bawah
              layar yang dapat dikecilkan atau ditutup oleh pengguna. Bottomsheet
              diharapkan tidak terlalu penuh hingga menutupi keseluruhan layar. Kecuali
              dalam kondisi tertentu yang berkaitan dengan desain atau flow.
            </p>
            <div className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Bottomsheet ini biasanya terdiri dari:
              <br />
              <strong>Judul</strong> (Wajib)
              <br />
              <strong>Body text</strong> (Wajib)
              <br />
              <strong>CTA Button</strong> (opsional)
            </div>
            <div className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Ada 2 jenis <em>bottomsheet</em> pada produk digital DTO:
              <br />
              1. Tanpa ilustrasi
              <br />
              2. Dengan ilustrasi
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Penulisan struktur informasi pada <em>bottomsheet</em> bersifat kontekstual
              sesuai yang dibutuhkan dan yang disepakati.
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-xl border border-slate-200 dark:border-[#2e2d3b] bg-white dark:bg-[#181720] space-y-2">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              3.9 Notification
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <em>Notification</em> pada produk digital DTO yaitu berupa pesan untuk
              pengguna yang berada di dalam aplikasi maupun di luar aplikasi. Terdapat 7
              jenis notifikasi, yaitu:
            </p>
            <ol className="space-y-1 text-sm text-slate-700 dark:text-slate-300 list-decimal list-inside font-medium">
              <li>
                <em>Push Notification</em>
              </li>
              <li>
                <em>Nudge</em>
              </li>
              <li>
                <em>WhatsApp (OTP dan blast message)</em>
              </li>
              <li>
                <em>Health Promotion Banner</em> (Promosi Kesehatan)
              </li>
              <li>
                <em>App-Inbox</em> (Kotak Masuk)
              </li>
              <li>
                <em>Landing Page Pop-up</em>
              </li>
              <li>
                <em>Email</em>
              </li>
            </ol>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed pt-1">
              Penulisan notifikasi bersifat kontekstual dan mengikuti beberapa variabel
              seperti design dan user flow.
            </p>
          </div>
        </section>
      )}
    </div>
  );
}

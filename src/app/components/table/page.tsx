"use client";

import React, { useState, useEffect, useMemo } from "react";
import { ComponentDocPage } from "@/components/docs/ComponentDocPage";
import { CodeSnippet } from "@/components/docs/CodeSnippet";
import {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
  TableEmpty,
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  flexRender,
  type ColumnDef,
  type SortingState,
} from "@ttdk-design-system/library-react/web/table";
import "@ttdk-design-system/library-react/web/table/table.css";
import Tabs from "@ttdk-design-system/library-react/web/tabs";
import "@ttdk-design-system/library-react/web/tabs/tabs.css";
import Text from "@ttdk-design-system/library-react/web/text";
import "@ttdk-design-system/library-react/web/text/text.css";
import Badge from "@ttdk-design-system/library-react/web/badge";
import "@ttdk-design-system/library-react/web/badge/badge.css";
import Button from "@ttdk-design-system/library-react/web/button";
import "@ttdk-design-system/library-react/web/button/button.css";
import Checkbox from "@ttdk-design-system/library-react/web/checkbox";
import "@ttdk-design-system/library-react/web/checkbox/checkbox.css";

interface RandomUserItem {
  gender: string;
  name: { title: string; first: string; last: string };
  location: {
    street: { number: number; name: string };
    city: string;
    state: string;
    country: string;
    postcode: string | number;
    coordinates: { latitude: string; longitude: string };
    timezone: { offset: string; description: string };
  };
  email: string;
  login: { uuid: string; username: string };
  dob: { date: string; age: number };
  registered: { date: string; age: number };
  phone: string;
  cell: string;
  id: { name: string; value: string | null };
  picture: { large: string; medium: string; thumbnail: string };
  nat: string;
}

const FALLBACK_USERS: RandomUserItem[] = [
  {
    gender: "male",
    name: { title: "Mr", first: "Javier", last: "Calvo" },
    location: {
      street: { number: 7202, name: "Calle de Ferraz" },
      city: "Valladolid",
      state: "Castilla la Mancha",
      country: "Spain",
      postcode: 73896,
      coordinates: { latitude: "-37.5450", longitude: "-110.1743" },
      timezone: { offset: "+4:30", description: "Kabul" },
    },
    email: "javier.calvo@example.com",
    login: { uuid: "81ab7f4b-3176-493b-bc5f-4d834123c2a0", username: "greenwolf339" },
    dob: { date: "1993-05-06T00:28:40.861Z", age: 33 },
    registered: { date: "2012-08-08T18:07:36.780Z", age: 14 },
    phone: "920-127-160",
    cell: "619-713-304",
    id: { name: "DNI", value: "82613393-R" },
    picture: {
      large: "https://randomuser.me/api/portraits/men/18.jpg",
      medium: "https://randomuser.me/api/portraits/med/men/18.jpg",
      thumbnail: "https://randomuser.me/api/portraits/thumb/men/18.jpg",
    },
    nat: "ES",
  },
  {
    gender: "female",
    name: { title: "Ms", first: "Sara", last: "Porter" },
    location: {
      street: { number: 2285, name: "Kings Road" },
      city: "Cardiff",
      state: "Nottinghamshire",
      country: "United Kingdom",
      postcode: "XQ9L 5LX",
      coordinates: { latitude: "-11.7780", longitude: "177.3396" },
      timezone: { offset: "-2:00", description: "Mid-Atlantic" },
    },
    email: "sara.porter@example.com",
    login: { uuid: "dbc6352b-0dcc-4abb-857b-9d208b5dee8c", username: "sadmouse855" },
    dob: { date: "1953-10-04T19:23:19.959Z", age: 73 },
    registered: { date: "2003-03-13T19:58:09.199Z", age: 23 },
    phone: "015242 81421",
    cell: "07693 349195",
    id: { name: "NINO", value: "YM 58 93 97 T" },
    picture: {
      large: "https://randomuser.me/api/portraits/women/53.jpg",
      medium: "https://randomuser.me/api/portraits/med/women/53.jpg",
      thumbnail: "https://randomuser.me/api/portraits/thumb/women/53.jpg",
    },
    nat: "GB",
  },
];

const PATIENT_VISITS = [
  {
    noRm: "RM-0821",
    name: "Budi Santoso",
    age: "42 th",
    clinic: "Poli Penyakit Dalam",
    doctor: "dr. Andi Wijaya, Sp.PD",
    visitDate: "11 Okt 2026",
    status: "Selesai",
    variant: "success" as const,
  },
  {
    noRm: "RM-0822",
    name: "Siti Rahmawati",
    age: "29 th",
    clinic: "Poli Gigi & Mulut",
    doctor: "drg. Maya Sari",
    visitDate: "11 Okt 2026",
    status: "Pemeriksaan",
    variant: "primary" as const,
  },
  {
    noRm: "RM-0823",
    name: "Ahmad Dahlan",
    age: "55 th",
    clinic: "Poli Jantung & Pembuluh",
    doctor: "dr. Bambang, Sp.JP",
    visitDate: "11 Okt 2026",
    status: "Menunggu",
    variant: "warning" as const,
  },
  {
    noRm: "RM-0824",
    name: "Dewi Anggraini",
    age: "31 th",
    clinic: "Poli Anak",
    doctor: "dr. Rina Astuti, Sp.A",
    visitDate: "11 Okt 2026",
    status: "Selesai",
    variant: "success" as const,
  },
];

const ROOM_LIST = [
  {
    id: "VIP-01",
    type: "Ruang Rawat VIP",
    location: "Gedung Anggrek Lt. 3",
    capacity: "1 Tempat Tidur",
    price: "Rp 1.250.000",
    status: "Tersedia",
  },
  {
    id: "KLS1-04",
    type: "Kelas 1 Standar",
    location: "Gedung Mawar Lt. 2",
    capacity: "2 Tempat Tidur",
    price: "Rp 650.000",
    status: "Penuh",
  },
  {
    id: "ICU-02",
    type: "Intensive Care Unit (ICU)",
    location: "Gedung Utama Lt. 1",
    capacity: "1 Bed Monitor",
    price: "Rp 2.800.000",
    status: "Siaga",
  },
  {
    id: "ISOL-01",
    type: "Ruang Isolasi Bertekanan",
    location: "Gedung Isolasi Lt. 1",
    capacity: "1 Bed HEPA",
    price: "Rp 1.950.000",
    status: "Tersedia",
  },
];

const CLAIM_LIST = [
  {
    id: "INV-201",
    patient: "Rudi Hartono",
    facility: "Klinik Pratama Sehat",
    bpjs: "Terverifikasi",
    bpjsVar: "success" as const,
    amount: "Rp 480.000",
  },
  {
    id: "INV-202",
    patient: "Faisal Rahman",
    facility: "RSUD Cipto Kasih",
    bpjs: "Pending Klaim",
    bpjsVar: "warning" as const,
    amount: "Rp 1.450.000",
  },
  {
    id: "INV-203",
    patient: "Kartika Sari",
    facility: "Puskesmas Kebayoran",
    bpjs: "Terverifikasi",
    bpjsVar: "success" as const,
    amount: "Rp 275.000",
  },
  {
    id: "INV-204",
    patient: "Hendra Gunawan",
    facility: "RS Medika Utama",
    bpjs: "Ditolak Verifikasi",
    bpjsVar: "danger" as const,
    amount: "Rp 890.000",
  },
];

const CODE_BASIC = `// 1. Penggunaan Dasar Tabel (Compound Component)
import React from "react";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@ttdk-design-system/library-react/web/table";
import Badge from "@ttdk-design-system/library-react/web/badge";

export default function BasicTableDemo() {
  const patientData = [
    { noRm: "RM-0821", name: "Budi Santoso", age: "42 th", clinic: "Poli Penyakit Dalam", doctor: "dr. Andi Wijaya, Sp.PD", visitDate: "11 Okt 2026", status: "Selesai", variant: "success" },
    { noRm: "RM-0822", name: "Siti Rahmawati", age: "29 th", clinic: "Poli Gigi & Mulut", doctor: "drg. Maya Sari", visitDate: "11 Okt 2026", status: "Pemeriksaan", variant: "primary" },
    { noRm: "RM-0823", name: "Ahmad Dahlan", age: "55 th", clinic: "Poli Jantung", doctor: "dr. Bambang, Sp.JP", visitDate: "11 Okt 2026", status: "Menunggu", variant: "warning" },
    { noRm: "RM-0824", name: "Dewi Anggraini", age: "31 th", clinic: "Poli Anak", doctor: "dr. Rina Astuti, Sp.A", visitDate: "11 Okt 2026", status: "Selesai", variant: "success" },
  ];

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>No. Rekam Medis</TableHead>
          <TableHead>Nama Pasien</TableHead>
          <TableHead>Poli Layanan</TableHead>
          <TableHead>Dokter Pemeriksa</TableHead>
          <TableHead>Tanggal Kunjungan</TableHead>
          <TableHead align="center">Status Kunjungan</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {patientData.map((item) => (
          <TableRow key={item.noRm}>
            <TableCell className="font-mono text-xs font-semibold text-teal-600 dark:text-teal-400">
              {item.noRm}
            </TableCell>
            <TableCell>
              <span className="font-medium text-slate-900 dark:text-white">{item.name}</span>
              <span className="text-xs text-slate-500 ml-1.5">({item.age})</span>
            </TableCell>
            <TableCell>{item.clinic}</TableCell>
            <TableCell>{item.doctor}</TableCell>
            <TableCell>{item.visitDate}</TableCell>
            <TableCell align="center">
              <Badge variant={item.variant as any} label={item.status} size="sm" />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}`;

const CODE_VARIANTS = `// 2. Varian Tampilan Tabel (default, striped, clean)
import React, { useState } from "react";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@ttdk-design-system/library-react/web/table";

export default function TableVariantsDemo() {
  const [variant, setVariant] = useState<"default" | "striped" | "clean">("default");

  return (
    <Table variant={variant}>
      <TableHeader>
        <TableRow>
          <TableHead>ID Kamar</TableHead>
          <TableHead>Tipe Ruangan</TableHead>
          <TableHead>Gedung / Lantai</TableHead>
          <TableHead align="center">Kapasitas</TableHead>
          <TableHead align="right">Tarif per Hari</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell className="font-mono text-xs">VIP-01</TableCell>
          <TableCell className="font-medium">Ruang Rawat VIP</TableCell>
          <TableCell>Gedung Anggrek Lt. 3</TableCell>
          <TableCell align="center">1 Tempat Tidur</TableCell>
          <TableCell align="right" className="font-semibold">Rp 1.250.000</TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="font-mono text-xs">KLS1-04</TableCell>
          <TableCell className="font-medium">Kelas 1 Standar</TableCell>
          <TableCell>Gedung Mawar Lt. 2</TableCell>
          <TableCell align="center">2 Tempat Tidur</TableCell>
          <TableCell align="right" className="font-semibold">Rp 650.000</TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="font-mono text-xs">ICU-02</TableCell>
          <TableCell className="font-medium">Intensive Care Unit</TableCell>
          <TableCell>Gedung Utama Lt. 1</TableCell>
          <TableCell align="center">1 Bed Monitor</TableCell>
          <TableCell align="right" className="font-semibold">Rp 2.800.000</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}`;

const CODE_SIZE = `// 3. Kerapatan Baris & Ukuran (size="sm" | "md" | "lg")
import React from "react";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@ttdk-design-system/library-react/web/table";

export default function TableSizeDemo() {
  return (
    <div className="flex flex-col gap-6">
      {/* Skala Kompak (sm) - Sangat cocok untuk tabel rekam medis intensif & audit log */}
      <Table size="sm" variant="default">
        <TableHeader>
          <TableRow>
            <TableHead>Waktu</TableHead>
            <TableHead>Tanda Vital</TableHead>
            <TableHead>Nilai</TableHead>
            <TableHead>Status Klinis</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>08:00 WIB</TableCell>
            <TableCell>Tekanan Darah</TableCell>
            <TableCell className="font-mono font-medium">120/80 mmHg</TableCell>
            <TableCell>Normal</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}`;

const CODE_ALIGN = `// 4. Penyelarasan Kolom (Align), Baris Terpilih & Aksi
import React, { useState } from "react";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@ttdk-design-system/library-react/web/table";
import Button from "@ttdk-design-system/library-react/web/button";
import Badge from "@ttdk-design-system/library-react/web/badge";

export default function TableAlignActionDemo() {
  const [selectedId, setSelectedId] = useState("INV-201");

  return (
    <Table hoverable>
      <TableHeader>
        <TableRow>
          <TableHead>Kode Tagihan</TableHead>
          <TableHead>Pasien / Faskes</TableHead>
          <TableHead align="center">Status BPJS</TableHead>
          <TableHead align="right">Total Biaya</TableHead>
          <TableHead align="center">Aksi</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow selected={selectedId === "INV-201"} onClick={() => setSelectedId("INV-201")}>
          <TableCell className="font-mono text-xs font-semibold">INV-201</TableCell>
          <TableCell className="font-medium">Rudi Hartono (Klinik Pratama Sehat)</TableCell>
          <TableCell align="center"><Badge variant="success" label="Terverifikasi" size="sm" /></TableCell>
          <TableCell align="right" className="font-semibold">Rp 480.000</TableCell>
          <TableCell align="center">
            <Button size="sm" variant="primary">Lihat Detail</Button>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}`;

const CODE_STICKY = `// 5. Header Menempel (Sticky Header), Caption & TableFooter
import React from "react";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  TableFooter,
  TableCaption,
} from "@ttdk-design-system/library-react/web/table";

export default function StickyFooterTableDemo() {
  return (
    // Gunakan prop stickyHeader dan tentukan maxHeight agar header menempel saat konten di-scroll
    <Table stickyHeader maxHeight="280px" variant="default">
      <TableCaption>Rekapitulasi Layanan Tindakan Medis Rawat Jalan Hari Ini</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Kode Layanan</TableHead>
          <TableHead>Nama Tindakan Medis</TableHead>
          <TableHead align="center">Jumlah Pasien</TableHead>
          <TableHead align="right">Subtotal Tarif</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell className="font-mono text-xs">ACT-01</TableCell>
          <TableCell>Konsultasi Spesialis Penyakit Dalam</TableCell>
          <TableCell align="center">14</TableCell>
          <TableCell align="right">Rp 2.800.000</TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="font-mono text-xs">ACT-02</TableCell>
          <TableCell>Pemeriksaan Elektrokardiogram (EKG)</TableCell>
          <TableCell align="center">8</TableCell>
          <TableCell align="right">Rp 1.200.000</TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="font-mono text-xs">ACT-03</TableCell>
          <TableCell>Pembersihan Karang Gigi (Scaling)</TableCell>
          <TableCell align="center">6</TableCell>
          <TableCell align="right">Rp 1.500.000</TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="font-mono text-xs">ACT-04</TableCell>
          <TableCell>Tes Darah Lengkap Laboratorium</TableCell>
          <TableCell align="center">19</TableCell>
          <TableCell align="right">Rp 3.230.000</TableCell>
        </TableRow>
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={2} className="font-semibold text-slate-900 dark:text-white">
            Total Akumulasi Hari Ini
          </TableCell>
          <TableCell align="center" className="font-bold">47 Pasien</TableCell>
          <TableCell align="right" className="font-bold text-teal-600 dark:text-teal-400">
            Rp 8.730.000
          </TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}`;

const CODE_EMPTY = `// 6. Status Data Kosong (Compound TableEmpty)
import React, { useState } from "react";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableEmpty } from "@ttdk-design-system/library-react/web/table";

export default function TableEmptyDemo() {
  const [isReset, setIsReset] = useState(false);

  return (
    <Table variant="default">
      <TableHeader>
        <TableRow>
          <TableHead>No. RM</TableHead>
          <TableHead>Nama Pasien</TableHead>
          <TableHead>Poli Layanan</TableHead>
          <TableHead>Dokter</TableHead>
          <TableHead align="center">Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableEmpty
          colSpan={5}
          title="Tidak Ada Jadwal Pasien Ditemukan"
          description="Tidak ditemukan riwayat pasien untuk kriteria filter atau rentang tanggal yang dipilih."
          actionLabel="Muat Ulang Jadwal"
          onAction={() => setIsReset(true)}
        />
      </TableBody>
    </Table>
  );
}`;

const CODE_TANSTACK = `// 7. Integrasi TanStack React Table dengan Komponen TTDK Table (RandomUser API)
import React, { useState, useEffect, useMemo } from "react";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  TableEmpty,
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  flexRender,
  type ColumnDef,
  type SortingState,
} from "@ttdk-design-system/library-react/web/table";
import Text from "@ttdk-design-system/library-react/web/text";
import Badge from "@ttdk-design-system/library-react/web/badge";
import Button from "@ttdk-design-system/library-react/web/button";
import Checkbox from "@ttdk-design-system/library-react/web/checkbox";

export interface RandomUserItem {
  gender: string;
  name: { title: string; first: string; last: string };
  location: { street: { number: number; name: string }; city: string; state: string; country: string };
  email: string;
  login: { uuid: string; username: string };
  dob: { date: string; age: number };
  phone: string;
  cell: string;
  picture: { thumbnail: string; medium: string; large: string };
  nat: string;
}

export default function TanStackTableShowcase() {
  const [users, setUsers] = useState<RandomUserItem[]>([]);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [sorting, setSorting] = useState<SortingState>([]);
  const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({});
  const [selectedUser, setSelectedUser] = useState<RandomUserItem | null>(null);
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });

  // 1. Fetch data dari REST API (RandomUser API 100 entri)
  useEffect(() => {
    fetch("https://randomuser.me/api?results=100")
      .then((res) => res.json())
      .then((data) => {
        if (data?.results) setUsers(data.results);
      })
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, []);

  // 2. Client-side Search / Filtering
  const filteredUsers = useMemo(() => {
    const kw = searchKeyword.trim().toLowerCase();
    if (!kw) return users;
    return users.filter((u) => {
      const fullName = \`\${u.name.first} \${u.name.last}\`.toLowerCase();
      return (
        fullName.includes(kw) ||
        u.email.toLowerCase().includes(kw) ||
        u.location.city.toLowerCase().includes(kw) ||
        u.location.country.toLowerCase().includes(kw)
      );
    });
  }, [users, searchKeyword]);

  // 3. Definisi Kolom TanStack Table
  const columns = useMemo<ColumnDef<RandomUserItem>[]>(
    () => [
      {
        id: "select",
        header: ({ table }) => (
          <Checkbox
            checked={table.getIsAllPageRowsSelected()}
            indeterminate={table.getIsSomePageRowsSelected()}
            onChange={(val: any) =>
              table.toggleAllPageRowsSelected(
                typeof val === "boolean" ? val : Boolean(val?.target?.checked)
              )
            }
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            checked={row.getIsSelected()}
            onChange={(val: any) =>
              row.toggleSelected(
                typeof val === "boolean" ? val : Boolean(val?.target?.checked)
              )
            }
          />
        ),
        enableSorting: false,
      },
      {
        id: "name",
        accessorFn: (row) => \`\${row.name.first} \${row.name.last}\`,
        header: "Pengguna",
        cell: ({ row }) => (
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <img
              src={row.original.picture.thumbnail}
              alt={row.original.name.first}
              style={{ width: 36, height: 36, borderRadius: "50%" }}
            />
            <div>
              <Text weight="semibold" size="sm">
                {\`\${row.original.name.title} \${row.original.name.first} \${row.original.name.last}\`}
              </Text>
              <Text size="xs" variant="neutral">
                {\`@\${row.original.login.username} · \${row.original.dob.age} thn\`}
              </Text>
            </div>
          </div>
        ),
      },
      {
        accessorKey: "email",
        header: "Kontak",
        cell: ({ row }) => (
          <div>
            <Text size="sm" weight="medium">{row.original.email}</Text>
            <Text size="xs" variant="neutral">{row.original.phone || row.original.cell}</Text>
          </div>
        ),
      },
      {
        accessorKey: "gender",
        header: "Gender",
        cell: ({ row }) => {
          const isMale = row.original.gender === "male";
          return (
            <Badge
              label={isMale ? "Pria" : "Wanita"}
              variant={isMale ? "info" : "primary"}
              size="sm"
            />
          );
        },
      },
      {
        id: "location",
        header: "Lokasi",
        accessorFn: (row) => \`\${row.location.city}, \${row.location.country}\`,
        cell: ({ row }) => (
          <div>
            <Text size="sm">{\`\${row.original.location.city}, \${row.original.location.country}\`}</Text>
            <Text size="xs" variant="neutral">{row.original.location.state}</Text>
          </div>
        ),
      },
      {
        accessorKey: "nat",
        header: "NAT",
        cell: ({ row }) => <Badge label={row.original.nat} variant="neutral" size="sm" />,
      },
      {
        id: "actions",
        header: "Aksi",
        enableSorting: false,
        cell: ({ row }) => (
          <Button
            size="sm"
            variant="primary"
            onClick={() => setSelectedUser(row.original)}
          >
            Detail
          </Button>
        ),
      },
    ],
    []
  );

  // 4. Inisialisasi Hook useReactTable
  const table = useReactTable({
    data: filteredUsers,
    columns,
    state: { sorting, rowSelection, pagination },
    onSortingChange: setSorting,
    onRowSelectionChange: setRowSelection,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getRowId: (row) => row.login.uuid || \`\${row.name.first}-\${row.name.last}-\${row.email}\`,
  });

  return (
    <div>
      {/* Toolbar Pencarian & Info Seleksi */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <input
          type="text"
          placeholder="Cari nama, email, kota, negara..."
          value={searchKeyword}
          onChange={(e) => setSearchKeyword(e.target.value)}
        />
        {Object.keys(rowSelection).length > 0 && (
          <Text size="xs" variant="primary">
            {Object.keys(rowSelection).length} baris terpilih
          </Text>
        )}
      </div>

      {/* Render Tabel SATUSEHAT dengan TanStack Table */}
      <Table stickyHeader maxHeight="500px">
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead
                  key={header.id}
                  onClick={header.column.getToggleSortingHandler()}
                  style={{ cursor: header.column.getCanSort() ? "pointer" : "default" }}
                >
                  <div style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                    {flexRender(header.column.columnDef.header, header.getContext())}
                    {header.column.getCanSort() && (
                      <span>
                        {header.column.getIsSorted() === "asc"
                          ? "↑"
                          : header.column.getIsSorted() === "desc"
                            ? "↓"
                            : "↕"}
                      </span>
                    )}
                  </div>
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>

        <TableBody>
          {table.getRowModel().rows.length === 0 ? (
            <TableEmpty
              colSpan={columns.length}
              title="Tidak Ada Data Pengguna"
              description="Tidak ditemukan entri yang cocok dengan kriteria pencarian."
            />
          ) : (
            table.getRowModel().rows.map((row) => (
              <TableRow key={row.id} selected={row.getIsSelected()}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      {/* Kontrol Pagination */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 16 }}>
        <Text size="xs" variant="neutral">
          Halaman {table.getState().pagination.pageIndex + 1} dari {table.getPageCount()} ({filteredUsers.length} total data)
        </Text>
        <div style={{ display: "flex", gap: 8 }}>
          <Button
            size="sm"
            disabled={!table.getCanPreviousPage()}
            onClick={() => table.previousPage()}
          >
            Sebelumnya
          </Button>
          <Button
            size="sm"
            disabled={!table.getCanNextPage()}
            onClick={() => table.nextPage()}
          >
            Berikutnya
          </Button>
        </div>
      </div>
    </div>
  );
}`;

function TanStackTableShowcase() {
  const [users, setUsers] = useState<RandomUserItem[]>([]);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [sorting, setSorting] = useState<SortingState>([]);
  const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({});
  const [selectedUser, setSelectedUser] = useState<RandomUserItem | null>(null);
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });

  useEffect(() => {
    let cancelled = false;
    fetch("https://randomuser.me/api?results=100")
      .then((res) => {
        if (!res.ok) throw new Error("Gagal mengambil data dari RandomUser API");
        return res.json();
      })
      .then((data) => {
        if (!cancelled) {
          setUsers(data && Array.isArray(data.results) ? data.results : FALLBACK_USERS);
          setIsLoading(false);
        }
      })
      .catch((err) => {
        console.error("Fetch RandomUser API error:", err);
        if (!cancelled) {
          setUsers(FALLBACK_USERS);
          setIsLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredUsers = useMemo(() => {
    const kw = searchKeyword.trim().toLowerCase();
    if (!kw) return users;
    return users.filter((u) => {
      const fullName = `${u.name.title} ${u.name.first} ${u.name.last}`.toLowerCase();
      const email = (u.email || "").toLowerCase();
      const city = (u.location?.city || "").toLowerCase();
      const country = (u.location?.country || "").toLowerCase();
      const phone = (u.phone || "").toLowerCase();
      const cell = (u.cell || "").toLowerCase();
      const username = (u.login?.username || "").toLowerCase();
      const nat = (u.nat || "").toLowerCase();
      return (
        fullName.includes(kw) ||
        email.includes(kw) ||
        city.includes(kw) ||
        country.includes(kw) ||
        phone.includes(kw) ||
        cell.includes(kw) ||
        username.includes(kw) ||
        nat.includes(kw)
      );
    });
  }, [users, searchKeyword]);

  const columns = useMemo<ColumnDef<RandomUserItem>[]>(
    () => [
      {
        id: "select",
        header: ({ table }) => (
          <Checkbox
            checked={table.getIsAllPageRowsSelected()}
            indeterminate={table.getIsSomePageRowsSelected()}
            onChange={(val: any) =>
              table.toggleAllPageRowsSelected(
                typeof val === "boolean" ? val : Boolean(val?.target?.checked)
              )
            }
            aria-label="Pilih semua baris di halaman ini"
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            checked={row.getIsSelected()}
            onChange={(val: any) =>
              row.toggleSelected(
                typeof val === "boolean" ? val : Boolean(val?.target?.checked)
              )
            }
            aria-label={`Pilih ${row.original.name.first} ${row.original.name.last}`}
          />
        ),
        enableSorting: false,
      },
      {
        id: "name",
        accessorFn: (row) => `${row.name.first} ${row.name.last}`,
        header: "Pengguna",
        cell: ({ row }) => (
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div className="ttdk-avatar-box">
              <img
                src={row.original.picture.thumbnail || row.original.picture.medium}
                alt={`${row.original.name.first} ${row.original.name.last}`}
                className="ttdk-avatar-img"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              <Text weight="semibold" size="sm">
                {`${row.original.name.title} ${row.original.name.first} ${row.original.name.last}`}
              </Text>
              <Text size="xs" variant="neutral">
                {`@${row.original.login.username} · ${row.original.dob.age} thn`}
              </Text>
            </div>
          </div>
        ),
      },
      {
        accessorKey: "email",
        header: "Kontak",
        cell: ({ row }) => (
          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <Text size="sm" weight="medium">
              {row.original.email}
            </Text>
            <Text size="xs" variant="neutral">
              {row.original.phone || row.original.cell}
            </Text>
          </div>
        ),
      },
      {
        accessorKey: "gender",
        header: "Gender",
        cell: ({ row }) => {
          const isMale = row.original.gender.toLowerCase() === "male";
          return (
            <Badge
              label={isMale ? "Pria" : "Wanita"}
              variant={isMale ? "info" : "primary"}
              size="sm"
            />
          );
        },
      },
      {
        id: "location",
        accessorFn: (row) => `${row.location.city}, ${row.location.country}`,
        header: "Lokasi",
        cell: ({ row }) => (
          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <Text size="sm">
              {`${row.original.location.city}, ${row.original.location.country}`}
            </Text>
            <Text size="xs" variant="neutral">
              {row.original.location.state}
            </Text>
          </div>
        ),
      },
      {
        accessorKey: "nat",
        header: "Negara (NAT)",
        cell: ({ row }) => (
          <Badge label={row.original.nat} variant="neutral" size="sm" />
        ),
      },
      {
        id: "actions",
        header: "Aksi",
        enableSorting: false,
        cell: ({ row }) => (
          <Button
            size="sm"
            variant="primary"
            onClick={() => setSelectedUser(row.original)}
          >
            Detail
          </Button>
        ),
      },
    ],
    []
  );

  const table = useReactTable({
    data: filteredUsers,
    columns,
    state: { sorting, rowSelection, pagination },
    onSortingChange: setSorting,
    onRowSelectionChange: setRowSelection,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getRowId: (row) => row.login.uuid || `${row.name.first}-${row.name.last}-${row.email}`,
  });

  const selectedCount = Object.keys(rowSelection).length;
  const pageIndex = table.getState().pagination.pageIndex;
  const pageCount = table.getPageCount();

  return (
    <div>
      <div className="ttdk-header-flex">
        <div>
          <h2 className="ttdk-h2">
            Tabel Interaktif Server-Side API dengan TanStack React Table
          </h2>
          <p className="ttdk-sub">
            Terhubung langsung ke <b>RandomUser API</b> (
            <code>https://randomuser.me/api?results=100</code>) dengan fitur pencarian live,
            penyortiran kolom, seleksi baris, paginasi dinamis, dan modal detail profil.
          </p>
        </div>
        <div className="ttdk-top-actions">
          <Button
            size="sm"
            variant="primary"
            appearance="outline"
            disabled={isLoading}
            onClick={() => {
              setIsLoading(true);
              fetch("https://randomuser.me/api?results=100")
                .then((res) => {
                  if (!res.ok) throw new Error("Gagal mengambil data dari RandomUser API");
                  return res.json();
                })
                .then((data) => {
                  setUsers(data && Array.isArray(data.results) ? data.results : FALLBACK_USERS);
                })
                .catch((err) => {
                  console.error("Fetch RandomUser API error:", err);
                  setUsers(FALLBACK_USERS);
                })
                .finally(() => setIsLoading(false));
            }}
          >
            {isLoading ? "Memuat API..." : "Muat Ulang API"}
          </Button>
        </div>
      </div>

      <div className="ttdk-dataset-card">
        <div className="ttdk-dataset-toolbar">
          <div className="ttdk-dataset-search">
            <svg
              className="ttdk-search-ico"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              value={searchKeyword}
              type="text"
              placeholder="Cari pengguna (nama, email, negara, kota, username)..."
              className="ttdk-search-input-field"
              onChange={(e) => {
                setSearchKeyword(e.target.value);
                setPagination((prev) => ({ ...prev, pageIndex: 0 }));
              }}
            />
          </div>
          <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
            {selectedCount > 0 && (
              <>
                <Text size="xs" variant="primary" weight="semibold">
                  {selectedCount} pengguna dipilih
                </Text>
                <Button
                  size="sm"
                  variant="primary"
                  appearance="outline"
                  onClick={() => setRowSelection({})}
                >
                  Batal Pilih
                </Button>
              </>
            )}
            <div className="ttdk-meta-pill">
              <Text size="xs" variant="neutral">
                Total: <b>{filteredUsers.length}</b> data &middot; Halaman{" "}
                <b>
                  {pageIndex + 1} / {pageCount || 1}
                </b>
              </Text>
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="ttdk-loading-box">
            <div className="ttdk-spinner" />
            <Text size="sm" variant="neutral">
              Mengambil 100 data pengguna dari RandomUser API...
            </Text>
          </div>
        ) : (
          <div style={{ width: "100%", overflowX: "auto" }}>
            <Table shadow="none" rounded="lg" stickyHeader>
              <TableHeader>
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <TableHead
                        key={header.id}
                        sortable={header.column.getCanSort()}
                        width={
                          header.id === "select"
                            ? "44px"
                            : header.id === "name"
                              ? "28%"
                              : header.id === "email"
                                ? "24%"
                                : header.id === "gender"
                                  ? "12%"
                                  : header.id === "location"
                                    ? "20%"
                                    : header.id === "nat"
                                      ? "10%"
                                      : "90px"
                        }
                        align={header.id === "actions" ? "center" : "left"}
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        <div className="ttdk-th-inner">
                          {!header.isPlaceholder &&
                            flexRender(header.column.columnDef.header, header.getContext())}
                          {header.column.getCanSort() && (
                            <span style={{ fontSize: "11px", opacity: 0.7, marginLeft: "4px" }}>
                              {header.column.getIsSorted() === "asc"
                                ? "↑"
                                : header.column.getIsSorted() === "desc"
                                  ? "↓"
                                  : "↕"}
                            </span>
                          )}
                        </div>
                      </TableHead>
                    ))}
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody>
                {filteredUsers.length === 0 ? (
                  <TableEmpty
                    colSpan={columns.length}
                    title="Pengguna tidak ditemukan"
                    description="Coba ubah kata kunci pencarian nama, email, lokasi, atau kewarganegaraan."
                    actionLabel="Reset Pencarian"
                    onAction={() => {
                      setSearchKeyword("");
                      setPagination((prev) => ({ ...prev, pageIndex: 0 }));
                    }}
                  />
                ) : (
                  table.getRowModel().rows.map((row) => (
                    <TableRow key={row.id} selected={row.getIsSelected()}>
                      {row.getVisibleCells().map((cell) => (
                        <TableCell
                          key={cell.id}
                          align={cell.column.id === "actions" ? "center" : "left"}
                        >
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        )}

        <div className="ttdk-table-pagination">
          <div className="ttdk-pagination-size">
            <Text size="sm" variant="neutral">
              Pengguna per halaman
            </Text>
            <select
              className="ttdk-pagination-select"
              value={table.getState().pagination.pageSize}
              onChange={(e) => table.setPageSize(Number(e.target.value))}
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
          </div>
          <div className="ttdk-pagination-nav">
            <Text size="sm" variant="neutral">
              Halaman <b>{pageIndex + 1}</b> dari <b>{pageCount || 1}</b> ({filteredUsers.length}{" "}
              total)
            </Text>
            <div className="ttdk-pagination-btns">
              <Button
                size="sm"
                variant="primary"
                appearance="outline"
                iconOnly
                disabled={!table.getCanPreviousPage() || isLoading}
                onClick={() => table.setPageIndex(0)}
              >
                &laquo;
              </Button>
              <Button
                size="sm"
                variant="primary"
                appearance="outline"
                iconOnly
                disabled={!table.getCanPreviousPage() || isLoading}
                onClick={() => table.previousPage()}
              >
                &lsaquo;
              </Button>
              <Button
                size="sm"
                variant="primary"
                appearance="outline"
                iconOnly
                disabled={!table.getCanNextPage() || isLoading}
                onClick={() => table.nextPage()}
              >
                &rsaquo;
              </Button>
              <Button
                size="sm"
                variant="primary"
                appearance="outline"
                iconOnly
                disabled={!table.getCanNextPage() || isLoading}
                onClick={() => table.setPageIndex(pageCount - 1)}
              >
                &raquo;
              </Button>
            </div>
          </div>
        </div>
      </div>

      {selectedUser && (
        <div className="ttdk-modal-backdrop" onClick={() => setSelectedUser(null)}>
          <div className="ttdk-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="ttdk-modal-header">
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <img
                  src={selectedUser.picture.large || selectedUser.picture.medium}
                  alt={`${selectedUser.name.first} ${selectedUser.name.last}`}
                  className="ttdk-modal-avatar"
                />
                <div>
                  <Text weight="bold" size="lg">
                    {`${selectedUser.name.title} ${selectedUser.name.first} ${selectedUser.name.last}`}
                  </Text>
                  <Text size="xs" variant="neutral">
                    @{selectedUser.login.username} &middot;{" "}
                    {selectedUser.gender === "male" ? "Pria" : "Wanita"} &middot;{" "}
                    {selectedUser.dob.age} tahun
                  </Text>
                </div>
              </div>
              <button
                className="ttdk-modal-close"
                onClick={() => setSelectedUser(null)}
                aria-label="Tutup modal"
              >
                &#10005;
              </button>
            </div>
            <div className="ttdk-modal-body">
              <div className="ttdk-modal-grid">
                <div>
                  <Text size="xs" variant="neutral">
                    Email
                  </Text>
                  <Text weight="semibold" size="sm">
                    {selectedUser.email}
                  </Text>
                </div>
                <div>
                  <Text size="xs" variant="neutral">
                    Telepon / Seluler
                  </Text>
                  <Text weight="semibold" size="sm">
                    {selectedUser.phone} / {selectedUser.cell}
                  </Text>
                </div>
                <div>
                  <Text size="xs" variant="neutral">
                    Kewarganegaraan
                  </Text>
                  <div style={{ marginTop: "2px" }}>
                    <Badge
                      label={`${selectedUser.nat} - ${selectedUser.location.country}`}
                      variant="info"
                      size="sm"
                    />
                  </div>
                </div>
                <div>
                  <Text size="xs" variant="neutral">
                    Identitas ({selectedUser.id.name || "ID"})
                  </Text>
                  <Text weight="semibold" size="sm">
                    {selectedUser.id.value || "-"}
                  </Text>
                </div>
              </div>
              <div style={{ marginTop: "14px", display: "flex", flexDirection: "column", gap: "10px" }}>
                <div>
                  <Text size="xs" variant="neutral">
                    Alamat Lengkap
                  </Text>
                  <p className="ttdk-modal-desc">
                    {`${selectedUser.location.street.number} ${selectedUser.location.street.name}, ${selectedUser.location.city}, ${selectedUser.location.state}, ${selectedUser.location.country} (${selectedUser.location.postcode})`}
                  </p>
                </div>
                <div>
                  <Text size="xs" variant="neutral">
                    Zona Waktu &amp; Koordinat
                  </Text>
                  <Text size="xs" variant="neutral">
                    {`${selectedUser.location.timezone.description} (${selectedUser.location.timezone.offset}) · Lat: ${selectedUser.location.coordinates.latitude}, Long: ${selectedUser.location.coordinates.longitude}`}
                  </Text>
                </div>
              </div>
            </div>
            <div className="ttdk-modal-footer">
              <Button size="sm" variant="primary" onClick={() => setSelectedUser(null)}>
                Tutup
              </Button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .ttdk-header-flex {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 16px;
          flex-wrap: wrap;
          margin-bottom: 16px;
        }
        .ttdk-h2 {
          font-size: 18px;
          font-weight: 700;
          color: #111827;
          margin: 0 0 4px 0;
        }
        .dark .ttdk-h2 {
          color: #f9fafb;
        }
        .ttdk-sub {
          font-size: 13px;
          color: #6b7280;
          margin: 0;
          line-height: 1.5;
        }
        .dark .ttdk-sub {
          color: #9ca3af;
        }
        .ttdk-dataset-card {
          display: flex;
          flex-direction: column;
          background: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          padding: 20px;
        }
        .dark .ttdk-dataset-card {
          background: #0f1218;
          border-color: #1e2430;
        }
        .ttdk-dataset-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
          margin-bottom: 14px;
        }
        .ttdk-dataset-search {
          position: relative;
          flex: 1;
          min-width: 280px;
        }
        .ttdk-search-ico {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          width: 16px;
          height: 16px;
          color: #9ca3af;
        }
        .ttdk-search-input-field {
          width: 100%;
          height: 38px;
          padding: 0 12px 0 36px;
          font-size: 13px;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          outline: none;
          background: #ffffff;
          color: #111827;
          box-sizing: border-box;
        }
        .dark .ttdk-search-input-field {
          background: #141821;
          border-color: #1e2430;
          color: #f3f4f6;
        }
        .ttdk-meta-pill {
          background: #f3f4f6;
          padding: 6px 12px;
          border-radius: 6px;
          border: 1px solid #e5e7eb;
        }
        .dark .ttdk-meta-pill {
          background: #1e2430;
          border-color: #2e384d;
        }
        .ttdk-avatar-box {
          width: 38px;
          height: 38px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f3f4f6;
          border-radius: 50%;
          overflow: hidden;
          flex-shrink: 0;
          border: 1px solid #e5e7eb;
        }
        .dark .ttdk-avatar-box {
          background: #1e2430;
          border-color: #2e384d;
        }
        .ttdk-avatar-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .ttdk-loading-box {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 48px 16px;
          background: #f9fafb;
          border-radius: 8px;
          margin-bottom: 16px;
        }
        .dark .ttdk-loading-box {
          background: #141821;
        }
        .ttdk-spinner {
          width: 28px;
          height: 28px;
          border: 3px solid #e5e7eb;
          border-top-color: #0066ff;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .ttdk-table-pagination {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 16px;
          margin-top: 16px;
          border-top: 1px solid #e5e7eb;
          flex-wrap: wrap;
          gap: 12px;
        }
        .dark .ttdk-table-pagination {
          border-top-color: #1e2430;
        }
        .ttdk-pagination-size, .ttdk-pagination-nav, .ttdk-pagination-btns {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .ttdk-pagination-select {
          padding: 4px 8px;
          border: 1px solid #e5e7eb;
          border-radius: 6px;
          background: #ffffff;
          color: #111827;
          font-size: 13px;
        }
        .dark .ttdk-pagination-select {
          background: #141821;
          border-color: #1e2430;
          color: #f3f4f6;
        }
        .ttdk-th-inner {
          display: flex;
          align-items: center;
          cursor: pointer;
          user-select: none;
        }
        .ttdk-modal-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          padding: 16px;
        }
        .ttdk-modal-card {
          background: #ffffff;
          border-radius: 12px;
          width: 100%;
          max-width: 520px;
          border: 1px solid #e5e7eb;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.2);
          overflow: hidden;
        }
        .dark .ttdk-modal-card {
          background: #141821;
          border-color: #2e384d;
        }
        .ttdk-modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 20px;
          border-bottom: 1px solid #e5e7eb;
        }
        .dark .ttdk-modal-header {
          border-bottom-color: #2e384d;
        }
        .ttdk-modal-avatar {
          width: 52px;
          height: 52px;
          object-fit: cover;
          border-radius: 50%;
          border: 2px solid #00BCD4;
        }
        .ttdk-modal-close {
          background: transparent;
          border: none;
          font-size: 16px;
          color: #6b7280;
          cursor: pointer;
          padding: 6px;
        }
        .ttdk-modal-body {
          padding: 20px;
        }
        .ttdk-modal-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          background: #f9fafb;
          padding: 12px 16px;
          border-radius: 8px;
          border: 1px solid #e5e7eb;
        }
        .dark .ttdk-modal-grid {
          background: #1e2430;
          border-color: #2e384d;
        }
        .ttdk-modal-desc {
          font-size: 13px;
          color: #4b5563;
          line-height: 1.5;
          margin-top: 4px;
        }
        .dark .ttdk-modal-desc {
          color: #d1d5db;
        }
        .ttdk-modal-footer {
          display: flex;
          justify-content: flex-end;
          padding: 12px 20px;
          border-top: 1px solid #e5e7eb;
          background: #fafafb;
        }
        .dark .ttdk-modal-footer {
          background: #0f1218;
          border-top-color: #2e384d;
        }
      `}</style>
    </div>
  );
}

function TableShowcase() {
  const [variant, setVariant] = useState<"default" | "striped" | "clean">("default");
  const [size, setSize] = useState<"sm" | "md" | "lg">("md");
  const [selectedId, setSelectedId] = useState("INV-201");
  const [reloadCount, setReloadCount] = useState(0);
  const [activeTab, setActiveTab] = useState("basic");

  return (
    <div className="ttdk-showcase-section">
      <div style={{ marginBottom: "24px" }}>
        <Tabs
          value={activeTab}
          onChange={(v) => setActiveTab(v)}
          items={[
            { value: "basic", label: "Contoh Penggunaan Komponen Table" },
            { value: "tanstack", label: "Tabel Dinamis TanStack (RandomUser API)" },
          ]}
        />
      </div>

      {activeTab === "tanstack" ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
          <TanStackTableShowcase />
          <div className="ttdk-card">
            <div className="ttdk-card-head">
              <span className="ttdk-card-title">Arsitektur Integrasi TanStack Table</span>
            </div>
            <div className="ttdk-card-body" style={{ padding: "20px" }}>
              <Text size="sm" variant="neutral">
                Paket <code>@ttdk-design-system/library-react/table</code> mengekspor seluruh hook
                dan fungsi inti dari <b>@tanstack/react-table</b> (seperti{" "}
                <code>useReactTable</code>, <code>getCoreRowModel</code>,{" "}
                <code>getSortedRowModel</code>, <code>getPaginationRowModel</code>) sehingga Anda
                dapat menggabungkan logika tabel tingkat lanjut dengan styling bawaan SATUSEHAT
                tanpa dependensi tambahan.
              </Text>
            </div>
            <CodeSnippet code={CODE_TANSTACK} />
          </div>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
          <div className="ttdk-card">
            <div className="ttdk-card-head">
              <span className="ttdk-card-title">
                1. Penggunaan Dasar Tabel (Anatomi Compound Component)
              </span>
            </div>
            <div className="ttdk-card-body" style={{ padding: "24px" }}>
              <div style={{ overflowX: "auto" }}>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>No. Rekam Medis</TableHead>
                      <TableHead>Nama Pasien</TableHead>
                      <TableHead>Poli Layanan</TableHead>
                      <TableHead>Dokter Pemeriksa</TableHead>
                      <TableHead>Tanggal Kunjungan</TableHead>
                      <TableHead align="center">Status Kunjungan</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {PATIENT_VISITS.map((item) => (
                      <TableRow key={item.noRm}>
                        <TableCell className="font-mono text-xs font-semibold text-teal-600 dark:text-teal-400">
                          {item.noRm}
                        </TableCell>
                        <TableCell>
                          <span className="font-medium text-slate-900 dark:text-white">
                            {item.name}
                          </span>
                          <span className="text-xs text-slate-500 ml-1.5">({item.age})</span>
                        </TableCell>
                        <TableCell>{item.clinic}</TableCell>
                        <TableCell>{item.doctor}</TableCell>
                        <TableCell>{item.visitDate}</TableCell>
                        <TableCell align="center">
                          <Badge variant={item.variant} label={item.status} size="sm" />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
            <CodeSnippet code={CODE_BASIC} />
          </div>

          <div className="ttdk-card">
            <div
              className="ttdk-card-head"
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "10px",
              }}
            >
              <span className="ttdk-card-title">2. Varian Tampilan (default, striped, clean)</span>
              <div style={{ display: "flex", gap: "6px" }}>
                {(["default", "striped", "clean"] as const).map((v) => (
                  <Button
                    key={v}
                    size="sm"
                    variant={variant === v ? "primary" : "neutral"}
                    appearance={variant === v ? "solid" : "outline"}
                    onClick={() => setVariant(v)}
                  >
                    {v}
                  </Button>
                ))}
              </div>
            </div>
            <div className="ttdk-card-body" style={{ padding: "24px" }}>
              <div style={{ marginBottom: "12px" }}>
                <Text size="xs" variant="neutral">
                  Mode aktif:{" "}
                  <b className="text-teal-600 dark:text-teal-400">{variant}</b>
                  {variant === "default" &&
                    " — Garis pembatas tipis elegan dengan bingkai kartu dan latar header terstruktur."}
                  {variant === "striped" &&
                    " — Baris zebra berselang-seling untuk memudahkan pembacaan dataset panjang."}
                  {variant === "clean" &&
                    " — Tampilan minimalis tanpa border luar & tanpa shadow, latar transparan untuk disematkan rapi dalam Card atau Dialog."}
                </Text>
              </div>
              <div style={{ overflowX: "auto" }}>
                <Table variant={variant}>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID Kamar</TableHead>
                      <TableHead>Tipe Ruangan</TableHead>
                      <TableHead>Gedung / Lantai</TableHead>
                      <TableHead align="center">Kapasitas</TableHead>
                      <TableHead align="center">Status</TableHead>
                      <TableHead align="right">Tarif per Hari</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {ROOM_LIST.map((r) => (
                      <TableRow key={r.id}>
                        <TableCell className="font-mono text-xs font-semibold">{r.id}</TableCell>
                        <TableCell className="font-medium text-slate-900 dark:text-white">
                          {r.type}
                        </TableCell>
                        <TableCell>{r.location}</TableCell>
                        <TableCell align="center">{r.capacity}</TableCell>
                        <TableCell align="center">
                          <Badge
                            variant={
                              r.status === "Tersedia"
                                ? "success"
                                : r.status === "Penuh"
                                  ? "danger"
                                  : "warning"
                            }
                            label={r.status}
                            size="sm"
                          />
                        </TableCell>
                        <TableCell align="right" className="font-semibold text-slate-900 dark:text-white">
                          {r.price}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
            <CodeSnippet code={CODE_VARIANTS} />
          </div>

          <div className="ttdk-card">
            <div
              className="ttdk-card-head"
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "10px",
              }}
            >
              <span className="ttdk-card-title">
                3. Kerapatan Baris &amp; Ukuran (size=&quot;sm&quot; | &quot;md&quot; | &quot;lg&quot;)
              </span>
              <div style={{ display: "flex", gap: "6px" }}>
                {(["sm", "md", "lg"] as const).map((s) => (
                  <Button
                    key={s}
                    size="sm"
                    variant={size === s ? "primary" : "neutral"}
                    appearance={size === s ? "solid" : "outline"}
                    onClick={() => setSize(s)}
                  >
                    Size: {s.toUpperCase()}
                  </Button>
                ))}
              </div>
            </div>
            <div className="ttdk-card-body" style={{ padding: "24px" }}>
              <div style={{ marginBottom: "12px" }}>
                <Text size="xs" variant="neutral">
                  Ukuran saat ini:{" "}
                  <b className="text-teal-600 dark:text-teal-400">{size}</b>
                  {size === "sm" &&
                    " (Kompak: padding 8px 12px, font 12px) — Ideal untuk lembar observasi klinis & audit log padat."}
                  {size === "md" &&
                    " (Standar: padding 14px 16px, font 13px) — Standar visual yang proporsional untuk sebagian besar tabel."}
                  {size === "lg" &&
                    " (Lega: padding 18px 20px, font 14px) — Nyaman untuk portal pasien publik dan ringkasan eksekutif."}
                </Text>
              </div>
              <div style={{ overflowX: "auto" }}>
                <Table size={size} variant="default">
                  <TableHeader>
                    <TableRow>
                      <TableHead>Waktu Pemeriksaan</TableHead>
                      <TableHead>Parameter Tanda Vital</TableHead>
                      <TableHead>Hasil Pengukuran</TableHead>
                      <TableHead>Nilai Rujukan</TableHead>
                      <TableHead align="center">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-mono">08:00 WIB</TableCell>
                      <TableCell className="font-medium">
                        Tekanan Darah (Systolic/Diastolic)
                      </TableCell>
                      <TableCell className="font-mono font-bold text-teal-600 dark:text-teal-400">
                        120/80 mmHg
                      </TableCell>
                      <TableCell className="text-slate-500">90-120 / 60-80</TableCell>
                      <TableCell align="center">
                        <Badge variant="success" label="Normal" size="sm" />
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-mono">08:00 WIB</TableCell>
                      <TableCell className="font-medium">Denyut Nadi (Heart Rate)</TableCell>
                      <TableCell className="font-mono font-bold text-teal-600 dark:text-teal-400">
                        78 bpm
                      </TableCell>
                      <TableCell className="text-slate-500">60 - 100 bpm</TableCell>
                      <TableCell align="center">
                        <Badge variant="success" label="Normal" size="sm" />
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-mono">08:00 WIB</TableCell>
                      <TableCell className="font-medium">Suhu Tubuh (Axillary)</TableCell>
                      <TableCell className="font-mono font-bold text-amber-600 dark:text-amber-400">
                        37.8 °C
                      </TableCell>
                      <TableCell className="text-slate-500">36.5 - 37.5 °C</TableCell>
                      <TableCell align="center">
                        <Badge variant="warning" label="Subfebris" size="sm" />
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </div>
            <CodeSnippet code={CODE_SIZE} />
          </div>

          <div className="ttdk-card">
            <div className="ttdk-card-head">
              <span className="ttdk-card-title">
                4. Penyelarasan Kolom (Align), Baris Terpilih &amp; Tombol Aksi
              </span>
            </div>
            <div className="ttdk-card-body" style={{ padding: "24px" }}>
              <div style={{ marginBottom: "12px" }}>
                <Text size="xs" variant="neutral">
                  Klik baris untuk memilih. Kolom teks rata kiri (default), status rata tengah (
                  <code>align=&quot;center&quot;</code>), dan nilai mata uang/angka rata kanan (
                  <code>align=&quot;right&quot;</code>).
                </Text>
              </div>
              <div style={{ overflowX: "auto" }}>
                <Table hoverable variant="default">
                  <TableHeader>
                    <TableRow>
                      <TableHead>Kode Tagihan</TableHead>
                      <TableHead>Pasien / Faskes Pengirim</TableHead>
                      <TableHead align="center">Verifikasi BPJS</TableHead>
                      <TableHead align="right">Total Biaya Klaim</TableHead>
                      <TableHead align="center">Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {CLAIM_LIST.map((item) => (
                      <TableRow
                        key={item.id}
                        selected={selectedId === item.id}
                        onClick={() => setSelectedId(item.id)}
                        style={{ cursor: "pointer" }}
                      >
                        <TableCell className="font-mono text-xs font-semibold text-teal-600 dark:text-teal-400">
                          {item.id}
                        </TableCell>
                        <TableCell>
                          <span className="font-medium text-slate-900 dark:text-white">
                            {item.patient}
                          </span>
                          <span className="text-xs text-slate-500 block">{item.facility}</span>
                        </TableCell>
                        <TableCell align="center">
                          <Badge variant={item.bpjsVar} label={item.bpjs} size="sm" />
                        </TableCell>
                        <TableCell align="right" className="font-semibold text-slate-900 dark:text-white">
                          {item.amount}
                        </TableCell>
                        <TableCell align="center">
                          <Button
                            size="sm"
                            variant={selectedId === item.id ? "primary" : "neutral"}
                            appearance="outline"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedId(item.id);
                            }}
                          >
                            Detail
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
            <CodeSnippet code={CODE_ALIGN} />
          </div>

          <div className="ttdk-card">
            <div className="ttdk-card-head">
              <span className="ttdk-card-title">
                5. Header Menempel (Sticky Header), Scroll Vertikal &amp; TableFooter
              </span>
            </div>
            <div className="ttdk-card-body" style={{ padding: "24px" }}>
              <div style={{ marginBottom: "12px" }}>
                <Text size="xs" variant="neutral">
                  Scroll ke bawah pada tabel ini untuk melihat <code>&lt;TableHead&gt;</code>{" "}
                  tetap menempel (sticky) di bagian atas secara mulus menggunakan prop{" "}
                  <code>stickyHeader</code> dan <code>maxHeight=&quot;280px&quot;</code>.
                </Text>
              </div>
              <Table stickyHeader maxHeight="280px" variant="default">
                <TableCaption>
                  Rekapitulasi Layanan Tindakan Medis Rawat Jalan Hari Ini
                </TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead>Kode Layanan</TableHead>
                    <TableHead>Nama Tindakan Medis</TableHead>
                    <TableHead align="center">Jumlah Pasien</TableHead>
                    <TableHead align="right">Subtotal Tarif</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-mono text-xs">ACT-01</TableCell>
                    <TableCell className="font-medium">Konsultasi Spesialis Penyakit Dalam</TableCell>
                    <TableCell align="center">14</TableCell>
                    <TableCell align="right">Rp 2.800.000</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-mono text-xs">ACT-02</TableCell>
                    <TableCell className="font-medium">Pemeriksaan Elektrokardiogram (EKG)</TableCell>
                    <TableCell align="center">8</TableCell>
                    <TableCell align="right">Rp 1.200.000</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-mono text-xs">ACT-03</TableCell>
                    <TableCell className="font-medium">Pembersihan Karang Gigi (Scaling)</TableCell>
                    <TableCell align="center">6</TableCell>
                    <TableCell align="right">Rp 1.500.000</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-mono text-xs">ACT-04</TableCell>
                    <TableCell className="font-medium">Tes Darah Lengkap Laboratorium</TableCell>
                    <TableCell align="center">19</TableCell>
                    <TableCell align="right">Rp 3.230.000</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-mono text-xs">ACT-05</TableCell>
                    <TableCell className="font-medium">Foto Rontgen Thorax PA</TableCell>
                    <TableCell align="center">11</TableCell>
                    <TableCell align="right">Rp 2.420.000</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-mono text-xs">ACT-06</TableCell>
                    <TableCell className="font-medium">Ultrasonografi (USG) Abdomen</TableCell>
                    <TableCell align="center">7</TableCell>
                    <TableCell align="right">Rp 2.100.000</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-mono text-xs">ACT-07</TableCell>
                    <TableCell className="font-medium">Fisioterapi &amp; Rehabilitasi Medik</TableCell>
                    <TableCell align="center">9</TableCell>
                    <TableCell align="right">Rp 1.350.000</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-mono text-xs">ACT-08</TableCell>
                    <TableCell className="font-medium">Pemeriksaan Endoskopi Saluran Cerna</TableCell>
                    <TableCell align="center">3</TableCell>
                    <TableCell align="right">Rp 4.500.000</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-mono text-xs">ACT-09</TableCell>
                    <TableCell className="font-medium">Tes Fungsi Paru (Spirometri)</TableCell>
                    <TableCell align="center">5</TableCell>
                    <TableCell align="right">Rp 875.000</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-mono text-xs">ACT-10</TableCell>
                    <TableCell className="font-medium">Injeksi Vitamin &amp; Imunisasi Dewasa</TableCell>
                    <TableCell align="center">12</TableCell>
                    <TableCell align="right">Rp 1.080.000</TableCell>
                  </TableRow>
                </TableBody>
                <TableFooter>
                  <TableRow>
                    <TableCell colSpan={2} className="font-bold text-slate-900 dark:text-white">
                      Total Akumulasi Hari Ini
                    </TableCell>
                    <TableCell align="center" className="font-bold">
                      94 Pasien
                    </TableCell>
                    <TableCell align="right" className="font-bold text-teal-600 dark:text-teal-400">
                      Rp 21.055.000
                    </TableCell>
                  </TableRow>
                </TableFooter>
              </Table>
            </div>
            <CodeSnippet code={CODE_STICKY} />
          </div>

          <div className="ttdk-card">
            <div className="ttdk-card-head">
              <span className="ttdk-card-title">
                6. Status Data Kosong (Compound TableEmpty)
              </span>
            </div>
            <div className="ttdk-card-body" style={{ padding: "24px" }}>
              <div style={{ overflowX: "auto" }}>
                <Table variant="default">
                  <TableHeader>
                    <TableRow>
                      <TableHead>No. RM</TableHead>
                      <TableHead>Nama Pasien</TableHead>
                      <TableHead>Poli Layanan</TableHead>
                      <TableHead>Dokter</TableHead>
                      <TableHead align="center">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableEmpty
                      colSpan={5}
                      title="Tidak Ada Jadwal Pasien Ditemukan"
                      description={`Tidak ditemukan riwayat pasien untuk filter saat ini. ${
                        reloadCount > 0 ? `(Telah dimuat ulang ${reloadCount}x)` : ""
                      }`}
                      actionLabel="Muat Ulang Jadwal"
                      onAction={() => setReloadCount((c) => c + 1)}
                    />
                  </TableBody>
                </Table>
              </div>
            </div>
            <CodeSnippet code={CODE_EMPTY} />
          </div>
        </div>
      )}
    </div>
  );
}

export default function TablePage() {
  return (
    <ComponentDocPage
      title="Table"
      desc="Komponen tabel data terstruktur untuk menyajikan informasi klinis, pasien, dan rekapitulasi data dengan berbagai varian tampilan, kerapatan baris, dan dukungan TanStack Table."
      pkg="@ttdk-design-system/library-react/web/table"
    >
      <TableShowcase />
    </ComponentDocPage>
  );
}

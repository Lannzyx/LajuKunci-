# LajuKunci

Website rental mobil dan motor lepas kunci. Front-end React dengan kalkulator harga booking, tanpa backend.

## Menjalankan lokal

```bash
cd app
npm install
npm run dev
```

Buka `http://localhost:5173`.

## Build produksi

```bash
cd app
npm run build
npm run preview
```

## Struktur

```
rental-kendaraan/
├── app/                  aplikasi Vite + React + TypeScript
│   ├── public/vehicles/  30 foto kendaraan
│   ├── src/
│   │   ├── components/   Layout, VehicleCard, Reveal
│   │   ├── data/         vehicles.ts (inventori, harga, aturan)
│   │   └── pages/        beranda, katalog, detail, booking, dll
│   └── vercel.json       rewrite SPA
└── docs/
    ├── PRD.md            spesifikasi produk
    ├── ARCHITECTURE.md   rancangan teknis dan skema data
    ├── VEHICLES.md       daftar unit dan harga
    ├── IMAGE-SOURCES.md  sumber foto
    └── compress_images.py
```

## Halaman

| Rute | Isi |
|---|---|
| `/` | Beranda, hero interaktif, unit unggulan |
| `/kendaraan` | Katalog dengan filter dan urutan |
| `/kendaraan/:slug` | Detail unit dan kalkulator booking |
| `/booking/:code` | Kuitansi booking |
| `/cara-sewa` | Syarat, deposit, kebijakan refund |
| `/tentang` | Profil rental |
| `/kontak` | Kontak |

## Aturan bisnis yang sudah berjalan

- DP 10% saat booking, batas bayar 24 jam
- Sisa dilunasi saat pengambilan kendaraan
- Deposit jaminan Rp500.000 reguler, Rp10.000.000 untuk unit premium
- Driver Rp300.000 sampai Rp500.000 per hari, dihitung terpisah
- Minimum sewa 2 hari untuk sports car dan Alphard
- Refund 100% bila batal dalam 24 jam, 50% bila lewat

## Yang belum ada

- Backend, database, dan pembayaran sungguhan
- Login pelanggan
- Panel admin
- Ketersediaan tanggal real-time

Data kontak dan alamat di situs masih placeholder untuk demo.

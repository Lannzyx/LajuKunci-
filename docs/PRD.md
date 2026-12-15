# PRD — Website Rental Mobil & Motor

**Versi:** 1.0 (draft)
**Tanggal:** 15 Desember 2026
**Status:** Menunggu review

---

## 1. Ringkasan Produk

Website rental kendaraan milik **satu pemilik rental** (bukan marketplace) yang menyewakan **mobil dan motor**. Pelanggan dapat melihat katalog kendaraan, memeriksa ketersediaan berdasarkan tanggal, melakukan booking, dan membayar secara online maupun manual.

**Scope fase ini:** web customer saja. Panel admin dikerjakan di fase berikutnya.

### Tujuan
- Pelanggan bisa booking sendiri tanpa perlu chat manual.
- Ketersediaan kendaraan terlihat real-time sehingga tidak terjadi double booking.
- Pemilik rental dapat menerima pembayaran dengan cara yang fleksibel.

### Non-Tujuan (Out of Scope fase 1)
- Panel admin (dibuat di fase 2, namun skema data sudah disiapkan).
- Aplikasi mobile native.
- Multi-vendor / marketplace.
- Loyalty program, kupon kompleks, laporan analitik.

---

## 2. Persona Pengguna

| Persona | Kebutuhan | Hambatan |
|---|---|---|
| Wisatawan / keluarga | Sewa mobil + driver untuk perjalanan | Ingin tahu harga total di depan, takut mobil tidak tersedia |
| Penyewa lepas kunci | Sewa mobil/motor sendiri tanpa driver | Butuh syarat jelas (SIM, deposit) |
| Penyewa harian lokal | Sewa motor untuk mobilitas harian | Proses cepat, bayar praktis |

---

## 3. Model Bisnis & Aturan Sewa

- **Unit:** satu rental, satu inventori.
- **Mobil:** lepas kunci, dengan opsi tambah driver.
- **Motor:** lepas kunci.
- **Durasi sewa:** dihitung per hari. Pengambilan & pengembalian per tanggal + jam.
- **Syarat lepas kunci:**
  - SIM A untuk mobil, SIM C untuk motor.
  - KTP sebagai jaminan.
  - SIM fisik ditunjukkan saat pengambilan atau pengantaran kendaraan, tidak diunggah saat booking.

### 3.1 Aturan Pembayaran (final)

| Tahap | Aturan |
|---|---|
| Booking | Bayar DP minimal **10%** dari total sewa sebagai perjanjian booking |
| Batas bayar DP | Maksimal **24 jam** sejak booking dibuat. Lewat itu booking otomatis `expired` |
| Hari H | Sisa pembayaran dilunasi **penuh** saat pengambilan kendaraan |
| Bensin | Dikembalikan sesuai kondisi awal (isi awal = isi akhir) |

### 3.2 Kebijakan Pembatalan & Refund (final)

| Waktu batal | Refund DP |
|---|---|
| ≤ 24 jam setelah booking | **100%** |
| > 24 jam, atau H-1 dan kurang | **50%** |

### 3.3 Tarif Driver (final)

- Dibayar **per hari**, dihitung **terpisah** dari harga sewa kendaraan.
- Tarif **Rp300.000 hingga Rp500.000 per hari**, bergantung jarak tempuh.
- Masuk ke total tagihan sebagai baris sendiri.
- Hanya berlaku untuk mobil.

### 3.4 Deposit Jaminan (final)

- Deposit jaminan **Rp500.000** untuk kendaraan reguler.
- **Kendaraan premium** (Alphard, Land Cruiser, GT-R, 911) menggunakan deposit jaminan **Rp10.000.000**, tetap **lepas kunci**.
- Deposit ditagih saat pengambilan kendaraan dan **dikembalikan penuh** setelah kendaraan kembali dengan kondisi sesuai.

### 3.5 Aturan Minimum Hari

- Segmen sports car dan Alphard punya minimum masa sewa (variasi diterapkan di data kendaraan).

---

## 4. Fitur Fase 1 (Web Customer)

### 4.1 Katalog Kendaraan
- Grid/list kendaraan dengan filter: jenis (mobil/motor), transmisi, kapasitas kursi, harga rentang, tanggal tersedia.
- Kartu kendaraan: foto utama, nama, transmisi, kapasitas, harga per hari, deposit, tombol "Sewa".
- Halaman detail: galeri foto, spesifikasi, fasilitas, syarat sewa, kalender ketersediaan, form booking.
- Badge jujur untuk kondisi nyata: "Wajib deposit 10jt" pada kendaraan premium, "Min 2 hari" bila berlaku.

### 4.2 Pencarian Ketersediaan
- Input: tanggal mulai, tanggal selesai.
- Sistem menampilkan hanya kendaraan yang tidak bentrok dengan booking lain.
- Logika: sebuah unit tidak bisa dipesan jika ada booking berstatus aktif yang tanggalnya beririsan.

### 4.3 Booking
- Pilih tanggal ambil & kembali, jam ambil & kembali.
- Untuk mobil: toggle "Tambah driver" (tarif driver per hari, dihitung terpisah).
- Form data penyewa: nama, telepon, email, NIK/KTP, nomor SIM (dicatat, tidak diunggah).
- Ringkasan harga transparan: (harga sewa × hari) + (tarif driver Rp300rb–500rb × hari, jika dipilih) + DP 10% + deposit jaminan Rp500.000 + sisa pelunasan di hari H.
- Konfirmasi → booking dibuat dengan status `pending`, wajib DP dalam 24 jam.

### 4.4 Pembayaran
Tiga metode yang harus didukung:
1. **Online (otomatis)** — via Midtrans/Xendit (QRIS, virtual account, kartu). DP 10% dibayar online, sisa dilunasi di hari H.
2. **Transfer manual** — pelanggan upload bukti transfer DP, menunggu verifikasi.
3. **Bayar di tempat** — DP dibayar tunai saat konfirmasi, sisa di hari H.

Status pembayaran: `unpaid`, `waiting_verification`, `paid`, `failed`, `refunded`, `partially_paid` (DP lunas, sisa belum).

### 4.5 Akun Pelanggan
- Login via **OTP WhatsApp**, **OTP email**, atau **Google sign-in**.
- Riwayat booking & status.
- Halaman detail booking dengan status + instruksi pembayaran + sisa tagihan.

### 4.6 Halaman Pendukung
- Beranda (hero, kendaraan unggulan, keunggulan, testimoni).
- Tentang / Cara sewa / Syarat & ketentuan / Kebijakan privasi.
- Kontak (WhatsApp, alamat, jam operasional).

---

## 5. Alur Utama (Happy Path)

1. Pelanggan membuka beranda → pilih tanggal sewa.
2. Melihat katalog yang tersedia → buka detail kendaraan.
3. Klik "Sewa" → isi data + pilih driver (mobil) → lihat ringkasan harga dengan DP 10% dan sisa pelunasan.
4. Pilih metode pembayaran DP → konfirmasi booking.
5. Booking status `pending`, wajib DP dalam 24 jam (email/WA berisi instruksi).
6. DP dibayar (online / verifikasi transfer / tunai) → status `confirmed`.
7. Hari H: pelanggan mengambil kendaraan, menunjukkan SIM fisik, melunasi sisa, bensin dicatat.
8. Kendaraan dikembalikan dengan bensin sama seperti awal → status `completed`.

---

## 6. Status Booking

`pending` → `confirmed` → `ongoing` → `completed` | `cancelled` | `expired`

- `pending`: sudah booking, DP belum dibayar. Batas 24 jam.
- `confirmed`: DP sah diterima, sisa menunggu pelunasan di hari H.
- `ongoing`: kendaraan sudah diambil, sisa sudah dilunasi.
- `completed`: kendaraan kembali dengan kondisi bensin sesuai.
- `cancelled`: dibatalkan pelanggan/admin.
- `expired`: DP tidak dibayar dalam 24 jam.

---

## 7. Arsitektur & Teknologi (usulan)

| Layer | Pilihan |
|---|---|
| Frontend | Next.js (App Router) + TypeScript + Tailwind CSS |
| Backend | Next.js API routes / server actions |
| Database | PostgreSQL (via Supabase/Neon) |
| Auth | Supabase Auth (OTP) |
| Storage | Supabase Storage / S3 untuk foto & bukti transfer |
| Payment | Midtrans Snap / Xendit |
| Notifikasi | Email (Resend) + WhatsApp (Fonnte/WA Business API) |
| Deploy | Vercel |

> Semua opsional — bisa dikunci saat mulai build.

---

## 8. Desain & Branding

### 8.1 Color Palette
Sumber: `https://colorhunt.co/palette/287a7455a9a0aeeed3fff8b0`

| Role | Hex | Penggunaan |
|---|---|---|
| Primary (Deep Teal) | `#287A74` | CTA utama, header, elemen brand |
| Secondary (Teal) | `#55A9A0` | hover, aksen, ikon, badge |
| Accent (Mint) | `#AEEED3` | background section, highlight ringan |
| Highlight (Pale Yellow) | `#FFF8B0` | badge promo, tag harga, aksen kecil |
| Neutral (putih/hitam) | `#FFFFFF` / `#1A1A1A` | teks & latar |

**Aturan kontras:** teks putih di atas `#287A74` (rasio ±5.3:1, lolos AA). Jangan taruh teks putih di atas `#FFF8B0`.

### 8.2 Referensi Desain
- Car Rental Service Dashboard — https://dribbble.com/shots/27784109-Car-Rental-Service-Dashboard
- EuroElite premium car rental website — https://dribbble.com/shots/23592531-EuroElite-premium-car-rental-website-design
- Autotranz Car Rental — https://autotranzcarrental.com/en

Arah visual: bersih, premium, foto kendaraan besar, layout airy, CTA jelas.

---

## 9. Struktur Halaman

```
/                    Beranda
/kendaraan           Katalog + filter
/kendaraan/[slug]    Detail kendaraan + booking
/booking/[id]        Detail & status booking
/pembayaran/[id]     Halaman pembayaran / upload bukti
/akun                Riwayat booking
/masuk               Login
/tentang             Tentang kami
/cara-sewa           Cara & syarat sewa
/kontak              Kontak
```

---

## 10. Kebutuhan Non-Fungsional
- Responsif mobile-first (mayoritas trafik mobile).
- Performa: LCP < 2.5s, gambar teroptimasi (next/image, WebP).
- SEO: metadata, sitemap, schema.org `Product`/`Vehicle` per kendaraan.
- Aksesibilitas: kontras AA, navigasi keyboard, alt text.
- Keamanan: HTTPS, validasi input, rate limit form, data KTP tidak ditampilkan publik.

---

## 11. Fase Selanjutnya (Fase 2)
- Panel admin: CRUD kendaraan, kelola booking, verifikasi transfer, kalender unit.
- Manajemen harga musiman.
- Notifikasi otomatis (reminder pengembalian).
- Laporan pendapatan.

---

## 12. Keputusan yang Sudah Dikunci

1. Deposit/DP 10%, sisa dilunasi penuh di hari H.
2. Batas pembayaran DP: 24 jam, lewat itu `expired`.
3. Bensin dikembalikan sesuai kondisi awal.
4. Kebijakan refund: ≤24 jam setelah booking refund 100%, >24 jam atau H-1 refund 50%.
5. SIM tidak diunggah saat booking, ditunjukkan fisik saat pengambilan/pengantaran.
6. Login: OTP WhatsApp, OTP email, dan Google.
7. Driver: per hari, dihitung terpisah, Rp300.000–Rp500.000 tergantung jarak.
8. Deposit jaminan Rp500.000 reguler; premium (Alphard, Land Cruiser, GT-R, 911) Rp10.000.000, tetap lepas kunci.
9. Foto kendaraan diambil online, lisensi dipastikan, sumber dicatat.
10. Variasi & tipe kendaraan: lihat `docs/VEHICLES.md`.

## 13. Yang Masih Terbuka

1. Data kontak bisnis (WhatsApp, alamat, jam operasional).
2. Nama brand final (usulan: Laju Kunci).

## 14. Metrik Keberhasilan
- Booking selesai tanpa interaksi manual: > 50%.
- Konversi dari kunjungan kategori ke booking: > 3%.
- Waktu isi form booking: < 3 menit.

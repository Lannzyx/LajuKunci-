# System Architecture — Rental Mobil & Motor

Dokumen pendamping `PRD.md`. Menjelaskan struktur teknis dan skema data.

---

## 1. Diagram Alur

```
[Browser]
   │
   ▼
Next.js (App Router)
   ├── halaman publik (SSR/ISR)
   ├── server actions (booking, auth)
   └── API routes (webhook payment)
   │
   ├──► PostgreSQL/Supabase  (data user, kendaraan, booking, pembayaran)
   ├──► Supabase Storage     (foto kendaraan, bukti transfer)
   ├──► Midtrans/Xendit      (payment gateway, webhook)
   └──► Resend + WhatsApp    (notifikasi)
```

## 2. Skema Data (PostgreSQL)

### `vehicles`
| Kolom | Tipe | Catatan |
|---|---|---|
| id | uuid PK | |
| slug | text unique | untuk URL |
| name | text | |
| type | enum('car','motor') | |
| transmission | enum('manual','auto') | |
| seats | int | untuk mobil |
| price_per_day | numeric | |
| driver_price_per_day | numeric null | mobil saja |
| deposit | numeric | |
| description | text | |
| status | enum('available','maintenance','inactive') | |
| created_at | timestamptz | |

### `vehicle_images`
| Kolom | Tipe |
|---|---|
| id | uuid PK |
| vehicle_id | uuid FK |
| url | text |
| sort_order | int |

### `bookings`
| Kolom | Tipe | Catatan |
|---|---|---|
| id | uuid PK |
| code | text unique | kode booking tampil ke user |
| user_id | uuid FK | |
| vehicle_id | uuid FK | |
| start_at / end_at | timestamptz | |
| with_driver | boolean | |
| driver_days | int | jumlah hari driver |
| driver_rate | numeric | tarif driver per hari saat booking (300rb - 500rb) |
| rent_subtotal | numeric | harga sewa × hari |
| driver_subtotal | numeric | driver_rate × driver_days |
| security_deposit | numeric | deposit jaminan; 500000 reguler, 10000000 premium |
| dp_amount | numeric | 10% dari total sewa |
| paid_amount | numeric | akumulasi yang sudah dibayar |
| total | numeric | rent + driver |
| fuel_level_start | int null | persen bensin saat ambil |
| fuel_level_end | int null | persen bensin saat kembali |
| pickup_location | text | |
| renter_nama / ktp / sim / phone | text | |
| status | enum | lihat PRD §6 |
| cancel_reason | text null | |
| refund_amount | numeric null | sesuai kebijakan §3.2 |
| created_at | timestamptz | |
| expires_at | timestamptz | created_at + 24 jam |

### `payments`
| Kolom | Tipe | Catatan |
|---|---|---|
| id | uuid PK | |
| booking_id | uuid FK | |
| method | enum('online','transfer','cash') | |
| provider | text null | midtrans/xendit |
| provider_ref | text null | order id |
| proof_url | text null | bukti transfer |
| amount | numeric | nominal pembayaran ini (DP atau pelunasan) |
| kind | enum('dp','settlement','refund') | untuk membedakan DP 10% dan pelunasan hari H |
| status | enum | unpaid/waiting_verification/paid/failed/refunded |

### `users`
Minimal dibutuhkan oleh Supabase Auth; tambah `full_name`, `phone`, `auth_provider` (wa_otp / email_otp / google).

## 3. Aturan Anti Double-Booking

```sql
-- eksklusi: booking aktif tidak boleh beririsan
SELECT 1 FROM bookings
WHERE vehicle_id = $1
  AND status IN ('pending','confirmed','ongoing')
  AND tstzrange(start_at, end_at, '[)') && tstzrange($2, $3, '[)');
```

Gunakan constraint `EXCLUDE USING gist` pada `bookings` (butuh `btree_gist`):

```sql
ALTER TABLE bookings
  ADD CONSTRAINT no_overlap
  EXCLUDE USING gist (
    vehicle_id WITH =,
    tstzrange(start_at, end_at, '[)') WITH &&
  ) WHERE (status IN ('pending','confirmed','ongoing'));
```

## 4. Integrasi Pembayaran

### 4.1 Alur DP dan Pelunasan

```
Booking dibuat  → status pending, expires_at = now + 24 jam
   ├─ online  → Snap/Xendit invoice DP 10% → webhook settlement → confirmed
   ├─ transfer→ upload bukti → waiting_verification → admin approve → confirmed
   └─ cash    → admin tandai DP diterima → confirmed
Hari H → pelunasan sisa (method terpilih) → paid_amount = total → ongoing
24 jam tanpa DP → job scheduler set status = expired
```

- **Online:** buat transaksi Midtrans Snap → redirect/embed → webhook `settlement` → update `payments.status = paid`, `bookings.status = confirmed`.
- **Transfer:** upload bukti ke storage → status `waiting_verification` → admin verifikasi.
- **Cash:** status `pending` sampai admin konfirmasi.
- Webhook wajib verifikasi signature key.
- **Job expiry:** cron setiap 15 menit, tandai booking `pending` dengan `expires_at < now()` menjadi `expired` dan lepas ketersediaan unit.

### 4.2 Refund

Saat booking dibatalkan, hitung otomatis mengikuti PRD §3.2:

| Selisih waktu batal terhadap pembuatan booking | Refund |
|---|---|
| ≤ 24 jam | 100% dari `paid_amount` |
| > 24 jam atau H-1 | 50% dari `paid_amount` |

Refund dicatat sebagai baris `payments` dengan `kind = 'refund'` dan `bookings.refund_amount` diisi nominal yang dikembalikan.

## 5. Struktur Folder (usulan)

```
rental-kendaraan/
├── docs/
│   ├── PRD.md
│   └── ARCHITECTURE.md
├── src/
│   ├── app/
│   │   ├── (public)/page.tsx
│   │   ├── kendaraan/
│   │   ├── booking/
│   │   ├── pembayaran/
│   │   └── api/webhook/
│   ├── components/
│   ├── lib/ (db, auth, payment, utils)
│   └── types/
└── ...
```

## 6. Lingkungan (env)

```
DATABASE_URL=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
MIDTRANS_SERVER_KEY=
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=
RESEND_API_KEY=
WA_API_TOKEN=
```

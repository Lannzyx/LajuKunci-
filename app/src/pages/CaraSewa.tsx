import { formatRupiah } from '../data/vehicles'

export default function CaraSewa() {
  return (
    <div className="section">
      <div className="wrap">
        <h1 style={{ fontSize: 'clamp(1.9rem, 4vw, 2.8rem)' }}>
          Cara sewa dan syarat
        </h1>
        <p style={{ marginTop: 12, color: 'var(--ink-600)', maxWidth: '58ch' }}>
          Semua unit lepas kunci. Mobil bisa ditambah driver. Tidak ada biaya
          yang tidak tertulis di halaman kendaraan.
        </p>

        <div className="prose" style={{ marginTop: 40 }}>
          <h2>Alur pemesanan</h2>
          <ol style={{ paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <li>Pilih kendaraan dan isi tanggal ambil serta tanggal kembali.</li>
            <li>
              Tambahkan driver bila memakai mobil dan tidak ingin menyetir.
              Tarif driver {formatRupiah(300000)} sampai {formatRupiah(500000)}
              per hari, menyesuaikan jarak.
            </li>
            <li>
              Bayar DP 10 persen dari total sewa untuk mengunci unit. Batas
              pembayaran 24 jam sejak booking dibuat.
            </li>
            <li>
              Saat pengambilan, tunjukkan SIM asli dan KTP, lunasi sisa
              pembayaran, dan bayar deposit jaminan.
            </li>
            <li>
              Kendaraan diserahkan dengan bensin tercatat. Saat kembali, isi
              bensin harus sama dengan saat diambil.
            </li>
          </ol>

          <h2>Syarat penyewa</h2>
          <ul>
            <li>SIM A untuk mobil, SIM C untuk motor. SIM fisik, bukan foto.</li>
            <li>KTP asli sebagai jaminan identitas.</li>
            <li>Usia minimal 21 tahun untuk mobil, 17 tahun untuk motor.</li>
            <li>
              Deposit jaminan {formatRupiah(500000)} untuk unit reguler,
              dikembalikan penuh bila kendaraan kembali sesuai kondisi.
            </li>
            <li>
              Unit premium seperti Alphard, Land Cruiser, GT-R, dan Porsche 911
              memakai deposit {formatRupiah(10000000)} dan minimum sewa dua
              hari.
            </li>
          </ul>

          <h2>Pembatalan dan refund</h2>
          <ul>
            <li>
              Batal dalam 24 jam pertama setelah booking dikembalikan 100
              persen dari DP yang sudah dibayar.
            </li>
            <li>
              Batal lebih dari 24 jam atau H-1 dikembalikan 50 persen dari DP.
            </li>
            <li>
              Booking tanpa DP lewat 24 jam dibatalkan otomatis tanpa biaya.
            </li>
          </ul>

          <h2>Hal yang perlu diperhatikan</h2>
          <ul>
            <li>Denda keterlambatan pengembalian dihitung per jam.</li>
            <li>Kerusakan akibat kelalaian menjadi tanggung jawab penyewa.</li>
            <li>
              Bensin kurang dari kondisi awal dikenakan biaya pengisian ulang.
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

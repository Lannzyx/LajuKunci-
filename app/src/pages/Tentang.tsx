import { brand, vehicles } from '../data/vehicles'

export default function Tentang() {
  const mobil = vehicles.filter((v) => v.type === 'mobil').length
  const motor = vehicles.filter((v) => v.type === 'motor').length

  return (
    <div className="section">
      <div className="wrap">
        <h1 style={{ fontSize: 'clamp(1.9rem, 4vw, 2.8rem)' }}>
          Tentang {brand.name}
        </h1>
        <div className="prose" style={{ marginTop: 24 }}>
          <p>
            {brand.name} menyewakan mobil dan motor milik sendiri. Karena semua
            unit dipegang langsung, kondisi kendaraan dan jadwal pengembalian
            bisa kami pastikan sebelum diserahkan ke penyewa berikutnya.
          </p>
          <p>
            Kami tidak memakai perantara dan tidak menawarkan unit yang belum
            ada. Katalog di situs ini hanya berisi {mobil} mobil dan {motor}{' '}
            motor yang benar-benar tersedia.
          </p>

          <h2>Cara kami bekerja</h2>
          <ul>
            <li>Lepas kunci sebagai standar, driver tersedia untuk mobil.</li>
            <li>Harga per hari tertulis jelas, tanpa biaya tersembunyi.</li>
            <li>Deposit jaminan selalu dikembalikan penuh jika kondisi sesuai.</li>
            <li>Semua syarat sewa bisa dibaca sebelum booking.</li>
          </ul>

          <h2>Catatan demo</h2>
          <p>
            Situs ini dibuat untuk presentasi. Data kontak, alamat, dan
            sejumlah keterangan masih placeholder, sedangkan foto kendaraan
            memakai gambar referensi dari sumber publik.
          </p>
        </div>
      </div>
    </div>
  )
}

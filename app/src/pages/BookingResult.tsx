import { Link, useLocation } from 'react-router-dom'
import { formatRupiah, brand } from '../data/vehicles'

type BookingState = {
  code: string
  vehicleName: string
  start: string
  end: string
  days: number
  withDriver: boolean
  name: string
  total: number
  dp: number
  remaining: number
  deposit: number
}

function formatDate(value: string) {
  if (!value) return '-'
  const d = new Date(value + 'T00:00:00')
  return d.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default function BookingResult() {
  const location = useLocation()
  const state = location.state as BookingState | null

  if (!state) {
    return (
      <div className="section">
        <div className="wrap">
          <div className="empty-state">
            <h3>Data booking belum tersedia</h3>
            <p>
              Halaman ini hanya bisa dibuka setelah kamu menyelesaikan form di
              halaman kendaraan.
            </p>
            <p style={{ marginTop: 16 }}>
              <Link to="/kendaraan" className="btn btn-primary">
                Pilih kendaraan
              </Link>
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="section">
      <div className="wrap">
        <h1 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.4rem)' }}>
          Booking dibuat
        </h1>
        <p style={{ marginTop: 12, color: 'var(--ink-600)', maxWidth: '58ch' }}>
          Simpan kode di bawah. Untuk demo, DP belum benar-benar tertagih.
          Alur pembayaran sungguhan menyusul saat backend dipasang.
        </p>

        <div className="receipt" style={{ marginTop: 32 }}>
          <span className="status-pill">Menunggu DP</span>
          <p style={{ marginTop: 16, fontSize: 14, color: 'var(--ink-600)' }}>
            Kode booking
          </p>
          <p className="receipt-code">{state.code}</p>

          <dl
            style={{
              marginTop: 24,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              fontSize: 15,
            }}
          >
            <div className="cost-row">
              <dt>Kendaraan</dt>
              <dd style={{ margin: 0 }}>{state.vehicleName}</dd>
            </div>
            <div className="cost-row">
              <dt>Penyewa</dt>
              <dd style={{ margin: 0 }}>{state.name}</dd>
            </div>
            <div className="cost-row">
              <dt>Ambil</dt>
              <dd style={{ margin: 0 }}>{formatDate(state.start)}</dd>
            </div>
            <div className="cost-row">
              <dt>Kembali</dt>
              <dd style={{ margin: 0 }}>{formatDate(state.end)}</dd>
            </div>
            <div className="cost-row">
              <dt>Durasi</dt>
              <dd style={{ margin: 0 }}>{state.days} hari</dd>
            </div>
            <div className="cost-row">
              <dt>Driver</dt>
              <dd style={{ margin: 0 }}>
                {state.withDriver ? 'Ya, dihitung terpisah' : 'Tidak'}
              </dd>
            </div>
          </dl>

          <div className="cost-table">
            <div className="cost-row total">
              <span>Total sewa</span>
              <span>{formatRupiah(state.total)}</span>
            </div>
            <div className="cost-row due">
              <span>DP 10 persen, batas 24 jam</span>
              <span>{formatRupiah(state.dp)}</span>
            </div>
            <div className="cost-row">
              <span>Sisa dilunasi saat pengambilan</span>
              <span>{formatRupiah(state.remaining)}</span>
            </div>
            <div className="cost-row">
              <span>Deposit jaminan, kembali penuh</span>
              <span>{formatRupiah(state.deposit)}</span>
            </div>
          </div>

          <p
            style={{
              marginTop: 24,
              fontSize: 14,
              color: 'var(--ink-600)',
            }}
          >
            Konfirmasi DP dikirim ke WhatsApp. Status awal booking adalah
            menunggu DP, otomatis dibatalkan bila lewat 24 jam tanpa
            pembayaran.
          </p>
        </div>

        <div className="hero-actions" style={{ marginTop: 32 }}>
          <Link to="/kendaraan" className="btn btn-primary">
            Pesan kendaraan lain
          </Link>
          <a
            className="btn btn-secondary"
            href={`https://wa.me/?text=${encodeURIComponent(
              `Halo ${brand.name}, saya mau konfirmasi booking ${state.code} untuk ${state.vehicleName}.`,
            )}`}
            target="_blank"
            rel="noreferrer"
          >
            Konfirmasi via WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}

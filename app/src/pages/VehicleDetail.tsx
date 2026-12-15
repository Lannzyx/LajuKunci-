import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  formatRupiah,
  getVehicle,
  vehicles,
} from '../data/vehicles'

const DP_RATE = 0.1
const DRIVER_RATE = { min: 300000, max: 500000 }

function daysBetween(start: string, end: string) {
  if (!start || !end) return 0
  const a = new Date(start + 'T00:00:00')
  const b = new Date(end + 'T00:00:00')
  const diff = Math.round((b.getTime() - a.getTime()) / 86400000)
  return diff > 0 ? diff : 0
}

const today = new Date().toISOString().slice(0, 10)

export default function VehicleDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const vehicle = slug ? getVehicle(slug) : undefined

  const [start, setStart] = useState('')
  const [end, setEnd] = useState('')
  const [withDriver, setWithDriver] = useState(false)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})

  if (!vehicle) {
    return (
      <div className="section">
        <div className="wrap">
          <div className="empty-state">
            <h3>Kendaraan tidak ditemukan</h3>
            <p>Alamat yang kamu buka tidak cocok dengan unit mana pun.</p>
            <p style={{ marginTop: 16 }}>
              <Link to="/kendaraan" className="btn btn-primary">
                Kembali ke katalog
              </Link>
            </p>
          </div>
        </div>
      </div>
    )
  }

  const days = daysBetween(start, end)
  const eligibleDays = Math.max(days, vehicle.minDays)
  const rentSubtotal = vehicle.pricePerDay * eligibleDays
  const driverSubtotal = withDriver
    ? DRIVER_RATE.min * eligibleDays
    : 0
  const total = rentSubtotal + driverSubtotal
  const dp = Math.round(total * DP_RATE)
  const remaining = total - dp

  function onSubmit(event: React.FormEvent) {
    event.preventDefault()
    const next: Record<string, string> = {}
    if (days < vehicle!.minDays) {
      next.date = `Minimum sewa ${vehicle!.minDays} hari untuk unit ini.`
    }
    if (!name.trim()) next.name = 'Isi nama penyewa.'
    if (!phone.trim()) next.phone = 'Isi nomor WhatsApp.'
    if (Object.keys(next).length > 0) {
      setErrors(next)
      return
    }
    setErrors({})
    const code = 'LK-' + Math.random().toString(36).slice(2, 7).toUpperCase()
    navigate(`/booking/${code}`, {
      state: {
        code,
        vehicleName: vehicle!.name,
        start,
        end,
        days: eligibleDays,
        withDriver,
        name,
        total,
        dp,
        remaining,
        deposit: vehicle!.securityDeposit,
      },
    })
  }

  const suggestions = vehicles
    .filter((v) => v.slug !== vehicle.slug && v.category === vehicle.category)
    .slice(0, 3)

  return (
    <div className="section">
      <div className="wrap">
        <nav
          aria-label="Breadcrumb"
          style={{ fontSize: 14, marginBottom: 20, color: 'var(--ink-400)' }}
        >
          <Link to="/kendaraan">Katalog</Link>
          <span aria-hidden="true"> / </span>
          <span>{vehicle.category}</span>
        </nav>

        <div className="detail-grid">
          <div>
            <figure className="detail-figure" style={{ margin: 0 }}>
              <img
                src={vehicle.image}
                alt={vehicle.name}
                width={900}
                height={600}
                fetchPriority="high"
              />
            </figure>

            <h1
              style={{
                fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
                marginTop: 24,
              }}
            >
              {vehicle.name}
            </h1>
            <p
              style={{
                marginTop: 12,
                color: 'var(--ink-600)',
                maxWidth: '62ch',
              }}
            >
              {vehicle.description}
            </p>

            <dl className="spec-list">
              <div className="spec">
                <dt>Transmisi</dt>
                <dd>{vehicle.transmission}</dd>
              </div>
              {vehicle.seats && (
                <div className="spec">
                  <dt>Kapasitas</dt>
                  <dd>{vehicle.seats} kursi</dd>
                </div>
              )}
              <div className="spec">
                <dt>Harga per hari</dt>
                <dd>{formatRupiah(vehicle.pricePerDay)}</dd>
              </div>
              <div className="spec">
                <dt>Deposit jaminan</dt>
                <dd>{formatRupiah(vehicle.securityDeposit)}</dd>
              </div>
              <div className="spec">
                <dt>Minimum sewa</dt>
                <dd>{vehicle.minDays} hari</dd>
              </div>
              <div className="spec">
                <dt>Skema</dt>
                <dd>Lepas kunci</dd>
              </div>
            </dl>

            <h2 style={{ fontSize: 20, marginTop: 32 }}>Fasilitas</h2>
            <ul
              style={{
                marginTop: 12,
                paddingLeft: 20,
                color: 'var(--ink-600)',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              {vehicle.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>

            {vehicle.securityDeposit >= 10000000 && (
              <p
                style={{
                  marginTop: 24,
                  padding: 16,
                  border: '1px solid var(--line)',
                  borderLeft: '3px solid var(--teal-700)',
                  borderRadius: 10,
                  background: '#fff',
                  fontSize: 14,
                  color: 'var(--ink-600)',
                }}
              >
                Unit ini memakai deposit jaminan{' '}
                {formatRupiah(vehicle.securityDeposit)} yang dikembalikan penuh
                setelah kendaraan kembali sesuai kondisi. Tetap lepas kunci,
                tanpa wajib driver.
              </p>
            )}
          </div>

          <aside className="booking-panel" aria-labelledby="booking-title">
            <h2 id="booking-title">Hitung dan pesan</h2>
            <form onSubmit={onSubmit} noValidate>
              <div className="field">
                <label htmlFor="start">Tanggal ambil</label>
                <input
                  id="start"
                  type="date"
                  min={today}
                  value={start}
                  onChange={(e) => setStart(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="end">Tanggal kembali</label>
                <input
                  id="end"
                  type="date"
                  min={start || today}
                  value={end}
                  onChange={(e) => setEnd(e.target.value)}
                />
              </div>
              {errors.date && (
                <p className="field-error" role="alert">
                  {errors.date}
                </p>
              )}

              {vehicle.type === 'mobil' && (
                <div className="checkbox-row">
                  <input
                    id="driver"
                    type="checkbox"
                    checked={withDriver}
                    onChange={(e) => setWithDriver(e.target.checked)}
                  />
                  <div>
                    <label htmlFor="driver">Tambah driver</label>
                    <p>
                      {formatRupiah(DRIVER_RATE.min)} sampai{' '}
                      {formatRupiah(DRIVER_RATE.max)} per hari, dihitung
                      terpisah dan menyesuaikan jarak.
                    </p>
                  </div>
                </div>
              )}

              <div className="field">
                <label htmlFor="name">Nama penyewa</label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                />
                {errors.name && (
                  <p className="field-error" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>
              <div className="field">
                <label htmlFor="phone">Nomor WhatsApp</label>
                <input
                  id="phone"
                  type="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  autoComplete="tel"
                />
                {errors.phone && (
                  <p className="field-error" role="alert">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div className="cost-table">
                <div className="cost-row">
                  <span>
                    Sewa {eligibleDays} hari
                    {days < vehicle.minDays && (
                      <em style={{ fontStyle: 'normal', color: 'var(--ink-400)' }}>
                        {' '}
                        (minimum {vehicle.minDays} hari)
                      </em>
                    )}
                  </span>
                  <span>{formatRupiah(rentSubtotal)}</span>
                </div>
                {withDriver && (
                  <div className="cost-row">
                    <span>Driver {eligibleDays} hari</span>
                    <span>{formatRupiah(driverSubtotal)}</span>
                  </div>
                )}
                <div className="cost-row">
                  <span>Deposit jaminan (kembali penuh)</span>
                  <span>{formatRupiah(vehicle.securityDeposit)}</span>
                </div>
                <div className="cost-row total">
                  <span>Total</span>
                  <span>{formatRupiah(total)}</span>
                </div>
                <div className="cost-row due">
                  <span>DP 10 persen sekarang</span>
                  <span>{formatRupiah(dp)}</span>
                </div>
                <div className="cost-row">
                  <span>Dilunasi saat pengambilan</span>
                  <span>{formatRupiah(remaining)}</span>
                </div>
              </div>

              <button type="submit" className="btn btn-primary">
                Lanjut ke konfirmasi
              </button>
              <p className="field-hint">
                DP dilunasi maksimal 24 jam setelah booking, kalau lewat
                booking otomatis dibatalkan.
              </p>
            </form>
          </aside>
        </div>

        {suggestions.length > 0 && (
          <section
            aria-labelledby="mirip-title"
            style={{ marginTop: 72, borderTop: '1px solid var(--line)', paddingTop: 40 }}
          >
            <h2 id="mirip-title" style={{ fontSize: 22, marginBottom: 24 }}>
              Unit lain di kategori {vehicle.category}
            </h2>
            <div className="vehicle-grid">
              {suggestions.map((v) => (
                <article key={v.slug} className="vehicle-card">
                  <div className="vehicle-card-figure">
                    <img
                      src={v.image}
                      alt={v.name}
                      width={600}
                      height={400}
                      loading="lazy"
                    />
                  </div>
                  <div className="vehicle-card-body">
                    <span className="vehicle-card-cat">{v.category}</span>
                    <h3>{v.name}</h3>
                    <div className="vehicle-card-foot">
                      <span className="price">
                        {formatRupiah(v.pricePerDay)}
                        <small> /hari</small>
                      </span>
                      <Link
                        className="btn btn-secondary"
                        to={`/kendaraan/${v.slug}`}
                      >
                        Sewa
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

import { useMemo, useState } from 'react'
import { formatRupiah, vehicles } from '../data/vehicles'
import type { VehicleType } from '../data/vehicles'
import VehicleCard from '../components/VehicleCard'

type Sort = 'populer' | 'murah' | 'mahal'

const types: { value: VehicleType | 'semua'; label: string }[] = [
  { value: 'semua', label: 'Semua' },
  { value: 'mobil', label: 'Mobil' },
  { value: 'motor', label: 'Motor' },
]

export default function Vehicles() {
  const [type, setType] = useState<VehicleType | 'semua'>('semua')
  const [category, setCategory] = useState<string>('semua')
  const [sort, setSort] = useState<Sort>('populer')
  const [maxPrice, setMaxPrice] = useState<number>(8000000)

  const categoryOptions = useMemo(() => {
    const pool = vehicles.filter((v) => type === 'semua' || v.type === type)
    return Array.from(new Set(pool.map((v) => v.category)))
  }, [type])

  const result = useMemo(() => {
    const list = vehicles.filter((v) => {
      if (type !== 'semua' && v.type !== type) return false
      if (category !== 'semua' && v.category !== category) return false
      return v.pricePerDay <= maxPrice
    })
    if (sort === 'murah') list.sort((a, b) => a.pricePerDay - b.pricePerDay)
    if (sort === 'mahal') list.sort((a, b) => b.pricePerDay - a.pricePerDay)
    return list
  }, [type, category, sort, maxPrice])

  function chooseType(next: VehicleType | 'semua') {
    setType(next)
    setCategory('semua')
  }

  return (
    <div className="section">
      <div className="wrap">
        <div className="section-head">
          <div>
            <h1 style={{ fontSize: 'clamp(1.9rem, 4vw, 2.8rem)' }}>
              Katalog kendaraan
            </h1>
            <p>
              {vehicles.length} unit siap disewa, semua lepas kunci dengan opsi
              driver untuk mobil.
            </p>
          </div>
        </div>

        <div className="filter-bar" role="group" aria-label="Jenis kendaraan">
          {types.map((t) => (
            <button
              key={t.value}
              type="button"
              className="chip"
              aria-pressed={type === t.value}
              onClick={() => chooseType(t.value)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="filter-bar" role="group" aria-label="Kategori">
          <button
            type="button"
            className="chip"
            aria-pressed={category === 'semua'}
            onClick={() => setCategory('semua')}
          >
            Semua kategori
          </button>
          {categoryOptions.map((c) => (
            <button
              key={c}
              type="button"
              className="chip"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="search-form" style={{ marginBottom: 24 }}>
          <div className="field">
            <label htmlFor="sort">Urutkan</label>
            <select
              id="sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
            >
              <option value="populer">Paling sering dipesan</option>
              <option value="murah">Harga terendah</option>
              <option value="mahal">Harga tertinggi</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="maxprice">Harga maksimal per hari</label>
            <select
              id="maxprice"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
            >
              <option value={100000}>{formatRupiah(100000)}</option>
              <option value={300000}>{formatRupiah(300000)}</option>
              <option value={500000}>{formatRupiah(500000)}</option>
              <option value={800000}>{formatRupiah(800000)}</option>
              <option value={2000000}>{formatRupiah(2000000)}</option>
              <option value={8000000}>Tanpa batas</option>
            </select>
          </div>
        </div>

        <p className="results-note" aria-live="polite">
          Menampilkan {result.length} dari {vehicles.length} unit
        </p>

        {result.length === 0 ? (
          <div className="empty-state">
            <h3>Tidak ada unit yang cocok</h3>
            <p>
              Coba naikkan batas harga atau ganti kategori. Semua unit tetap
              bisa dipesan lewat WhatsApp.
            </p>
          </div>
        ) : (
          <div className="vehicle-grid">
            {result.map((v) => (
              <VehicleCard key={v.slug} vehicle={v} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

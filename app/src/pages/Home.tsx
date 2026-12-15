import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { brand, formatRupiah, vehicles } from '../data/vehicles'
import VehicleCard from '../components/VehicleCard'
import Reveal from '../components/Reveal'

const featured = [
  vehicles.find((v) => v.slug === 'alphard')!,
  vehicles.find((v) => v.slug === 'fortuner')!,
  vehicles.find((v) => v.slug === 'porsche-911')!,
  vehicles.find((v) => v.slug === 'innova-zenix')!,
]

const heroUnits = [
  { slug: 'alphard', label: 'Alphard', price: 1800000 },
  { slug: 'fortuner', label: 'Fortuner', price: 900000 },
  { slug: 'porsche-911', label: 'Porsche 911', price: 7500000 },
  { slug: 'nmax', label: 'NMAX', price: 90000 },
]

export default function Home() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)
  const unit = heroUnits[active]

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="hero-top">
            <motion.h1
              className="hero-title"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 0.61, 0.36, 1] }}
            >
              Lepas kunci,
              <br />
              <em>langsung jalan.</em>
            </motion.h1>

            <motion.div
              className="hero-side"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <p>
                Mobil dan motor milik sendiri, dari city car sampai sports car.
                Tambah driver untuk mobil, atau bawa sendiri dengan SIM.
              </p>
              <Link to="/kendaraan" className="btn btn-primary">
                Cek kendaraan
              </Link>
            </motion.div>
          </div>

          <motion.div
            className="hero-stage"
            initial={reduce ? false : { opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <div className="hero-stage-media">
              {heroUnits.map((u, i) => (
                <motion.img
                  key={u.slug}
                  src={`/vehicles/${u.slug}.jpg`}
                  alt={`${u.label}, unit LajuKunci`}
                  width={1200}
                  height={800}
                  className="hero-stage-img"
                  initial={false}
                  animate={{ opacity: i === active ? 1 : 0 }}
                  transition={{ duration: 0.5 }}
                  aria-hidden={i !== active}
                />
              ))}
              <div className="hero-stage-shade" aria-hidden="true" />
              <div className="hero-stage-info">
                <span className="hero-stage-name">{unit.label}</span>
                <span className="hero-stage-price">
                  {formatRupiah(unit.price)} <small>/ hari</small>
                </span>
              </div>
              <Link
                to={`/kendaraan/${unit.slug}`}
                className="hero-stage-cta btn btn-primary"
              >
                Sewa {unit.label}
              </Link>
            </div>

            <div className="hero-thumbs" role="tablist" aria-label="Pilih unit">
              {heroUnits.map((u, i) => (
                <button
                  key={u.slug}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  className="hero-thumb"
                  onClick={() => setActive(i)}
                >
                  <img
                    src={`/vehicles/${u.slug}.jpg`}
                    alt=""
                    width={160}
                    height={100}
                    loading="eager"
                  />
                  <span>{u.label}</span>
                </button>
              ))}
            </div>
          </motion.div>

          <motion.ul
            className="hero-facts"
            initial={reduce ? false : 'hidden'}
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.08, delayChildren: 0.3 } },
            }}
          >
            {[
              ['Unit tersedia', `${vehicles.length} unit`],
              ['DP saat booking', '10%'],
              ['Driver per hari', `${formatRupiah(300000)} - ${formatRupiah(500000)}`],
              ['Harga mulai', `${formatRupiah(60000)} / hari`],
            ].map(([label, value]) => (
              <motion.li
                key={label}
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  show: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.4 }}
              >
                <span>{label}</span>
                <strong>{value}</strong>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      <section className="section" aria-labelledby="kategori-title">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <div>
                <h2 id="kategori-title">Pilih sesuai kebutuhan</h2>
                <p>
                  Dari city car irit sampai sports car. Motor matic untuk
                  mobilitas harian juga tersedia.
                </p>
              </div>
              <Link to="/kendaraan" className="btn btn-ghost">
                Semua jenis
              </Link>
            </div>
          </Reveal>
          <ul className="steps">
            <li>
              <h3>City car &amp; MPV</h3>
              <p>
                Dari {formatRupiah(250000)} per hari. Cocok untuk keluarga dan
                perjalanan antarkota.
              </p>
            </li>
            <li>
              <h3>SUV &amp; premium</h3>
              <p>
                Dari {formatRupiah(450000)} per hari. Untuk medan berat atau
                penjemputan tamu.
              </p>
            </li>
            <li>
              <h3>Sports car</h3>
              <p>
                Dari {formatRupiah(1800000)} per hari, minimum dua hari.
                Deposit menyesuaikan unit.
              </p>
            </li>
            <li>
              <h3>Motor</h3>
              <p>Dari {formatRupiah(60000)} per hari. Matic dan sport 250cc.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="section section-mint" aria-labelledby="unggulan-title">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <div>
                <h2 id="unggulan-title">Yang paling sering dipesan</h2>
                <p>
                  Empat unit yang paling banyak dicari pelanggan untuk perjalanan
                  keluarga dan acara.
                </p>
              </div>
            </div>
          </Reveal>
          <div className="vehicle-grid">
            {featured.map((v, i) => (
              <VehicleCard key={v.slug} vehicle={v} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="kenapa-title">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <div>
                <h2 id="kenapa-title">Aturan yang jelas sejak awal</h2>
                <p>
                  Tidak ada biaya tersembunyi. Semua hitungan terlihat sebelum
                  kamu menekan tombol pesan.
                </p>
              </div>
            </div>
          </Reveal>
          <ul className="steps">
            <li>
              <h3>DP 10 persen</h3>
              <p>
                Bayar 10 persen saat booking untuk mengunci unit, maksimal dalam
                24 jam. Sisanya dilunasi saat pengambilan.
              </p>
            </li>
            <li>
              <h3>Bensin isi awal sama</h3>
              <p>
                Kendaraan diserahkan dengan bensin tercatat. Saat dikembalikan,
                isi bensin harus sama dengan saat diambil.
              </p>
            </li>
            <li>
              <h3>Deposit kembali penuh</h3>
              <p>
                Deposit jaminan {formatRupiah(500000)} untuk unit reguler,
                dikembalikan penuh bila kendaraan kembali sesuai kondisi.
              </p>
            </li>
            <li>
              <h3>SIM ditunjukkan saat ambil</h3>
              <p>
                SIM A untuk mobil, SIM C untuk motor. Tidak perlu unggah
                dokumen, cukup ditunjukkan di lokasi.
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section className="section section-mint">
        <div className="wrap">
          <Reveal>
            <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>
              Belum yakin pilih yang mana?
            </h2>
            <p
              style={{
                marginTop: 12,
                color: 'var(--ink-600)',
                maxWidth: '56ch',
              }}
            >
              Buka katalog lengkap dan bandingkan semua unit berdasarkan harga,
              kapasitas kursi, dan deposit.
            </p>
            <div className="hero-actions">
              <Link to="/kendaraan" className="btn btn-primary">
                Buka katalog
              </Link>
              <Link to="/kontak" className="btn btn-secondary">
                Tanya lewat WhatsApp
              </Link>
            </div>
            <p style={{ marginTop: 24, fontSize: 14, color: 'var(--ink-400)' }}>
              Kontak: {brand.whatsapp} (placeholder)
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}

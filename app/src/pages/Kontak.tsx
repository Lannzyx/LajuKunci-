import { brand } from '../data/vehicles'

export default function Kontak() {
  return (
    <div className="section">
      <div className="wrap">
        <h1 style={{ fontSize: 'clamp(1.9rem, 4vw, 2.8rem)' }}>Kontak</h1>
        <p style={{ marginTop: 12, color: 'var(--ink-600)', maxWidth: '56ch' }}>
          Pertanyaan soal unit, ketersediaan tanggal, atau syarat sewa bisa
          langsung ditanyakan lewat WhatsApp.
        </p>

        <div
          style={{
            marginTop: 40,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 24,
          }}
        >
          <div className="spec" style={{ padding: 24 }}>
            <p style={{ fontSize: 13, color: 'var(--ink-400)' }}>WhatsApp</p>
            <p style={{ fontSize: 18, fontWeight: 600, marginTop: 4 }}>
              {brand.whatsapp}
            </p>
            <a
              className="btn btn-primary"
              style={{ marginTop: 16 }}
              href={`https://wa.me/?text=${encodeURIComponent(
                `Halo ${brand.name}, saya ingin bertanya soal sewa kendaraan.`,
              )}`}
              target="_blank"
              rel="noreferrer"
            >
              Buka WhatsApp
            </a>
          </div>
          <div className="spec" style={{ padding: 24 }}>
            <p style={{ fontSize: 13, color: 'var(--ink-400)' }}>Email</p>
            <p style={{ fontSize: 18, fontWeight: 600, marginTop: 4 }}>
              {brand.email}
            </p>
            <p style={{ fontSize: 14, color: 'var(--ink-600)', marginTop: 16 }}>
              Untuk pertanyaan yang butuh lampiran dokumen.
            </p>
          </div>
          <div className="spec" style={{ padding: 24 }}>
            <p style={{ fontSize: 13, color: 'var(--ink-400)' }}>Lokasi</p>
            <p style={{ fontSize: 16, fontWeight: 600, marginTop: 4 }}>
              {brand.address}
            </p>
            <p style={{ fontSize: 14, color: 'var(--ink-600)', marginTop: 16 }}>
              {brand.hours}
            </p>
          </div>
        </div>

        <p style={{ marginTop: 40, fontSize: 14, color: 'var(--ink-400)' }}>
          Data kontak di halaman ini masih placeholder untuk keperluan demo dan
          akan diganti dengan kontak asli.
        </p>
      </div>
    </div>
  )
}

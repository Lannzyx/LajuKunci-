import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="section">
      <div className="wrap">
        <div className="empty-state">
          <h3>Halaman tidak ditemukan</h3>
          <p>Alamat yang kamu buka tidak tersedia di situs ini.</p>
          <p style={{ marginTop: 16 }}>
            <Link to="/" className="btn btn-primary">
              Kembali ke beranda
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

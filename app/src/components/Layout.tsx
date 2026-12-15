import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { brand } from '../data/vehicles'

const links = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/kendaraan', label: 'Kendaraan' },
  { to: '/cara-sewa', label: 'Cara sewa' },
  { to: '/tentang', label: 'Tentang' },
  { to: '/kontak', label: 'Kontak' },
]

export default function Layout() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <a className="visually-hidden" href="#main">
        Lompat ke konten utama
      </a>
      <header className="site-header">
        <div className="wrap header-inner">
          <Link to="/" className="brandmark">
            Laju<span>Kunci</span>
          </Link>
          <div className="header-right">
            <nav id="primary-nav" className="nav" hidden={!open}>
              {links.map((link) => (
                <NavLink key={link.to} to={link.to} end={link.end}>
                  {link.label}
                </NavLink>
              ))}
            </nav>
            <Link to="/kendaraan" className="header-cta btn btn-primary">
              Cek kendaraan
            </Link>
            <button
              type="button"
              className="nav-toggle"
              aria-expanded={open}
              aria-controls="primary-nav"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="visually-hidden">
                {open ? 'Tutup menu' : 'Buka menu'}
              </span>
              <span className="nav-toggle-lines" aria-hidden="true" />
              <span className="nav-toggle-lines" aria-hidden="true" />
              <span className="nav-toggle-lines" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
      <main id="main">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div>
            <h2>LajuKunci</h2>
            <p>{brand.tagline}</p>
            <p style={{ marginTop: 12 }}>
              Mobil dan motor milik sendiri, tanpa perantara.
            </p>
          </div>
          <div>
            <h3>Navigasi</h3>
            <ul>
              <li>
                <Link to="/kendaraan">Semua kendaraan</Link>
              </li>
              <li>
                <Link to="/cara-sewa">Cara sewa &amp; syarat</Link>
              </li>
              <li>
                <Link to="/tentang">Tentang kami</Link>
              </li>
              <li>
                <Link to="/kontak">Kontak</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3>Hubungi</h3>
            <ul>
              <li>WhatsApp: {brand.whatsapp}</li>
              <li>{brand.email}</li>
              <li>{brand.address}</li>
              <li>{brand.hours}</li>
            </ul>
          </div>
        </div>
        <div className="wrap footer-bottom">
          Data kontak dan foto di halaman ini masih placeholder untuk keperluan
          demo.
        </div>
      </footer>
    </>
  )
}

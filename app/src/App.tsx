import { useEffect } from 'react'
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Vehicles from './pages/Vehicles'
import VehicleDetail from './pages/VehicleDetail'
import BookingResult from './pages/BookingResult'
import CaraSewa from './pages/CaraSewa'
import Tentang from './pages/Tentang'
import Kontak from './pages/Kontak'
import NotFound from './pages/NotFound'

const titles: Record<string, string> = {
  '/': 'Rental mobil dan motor lepas kunci',
  '/kendaraan': 'Katalog kendaraan',
  '/cara-sewa': 'Cara sewa dan syarat',
  '/tentang': 'Tentang LajuKunci',
  '/kontak': 'Kontak LajuKunci',
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0 })
    document.title =
      (titles[pathname] ?? 'Detail kendaraan') + ' | LajuKunci'
  }, [pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/kendaraan" element={<Vehicles />} />
          <Route path="/kendaraan/:slug" element={<VehicleDetail />} />
          <Route path="/booking/:code" element={<BookingResult />} />
          <Route path="/cara-sewa" element={<CaraSewa />} />
          <Route path="/tentang" element={<Tentang />} />
          <Route path="/kontak" element={<Kontak />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

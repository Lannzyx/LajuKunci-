import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import type { Vehicle } from '../data/vehicles'
import { formatRupiah } from '../data/vehicles'

type Props = {
  vehicle: Vehicle
  index?: number
}

export default function VehicleCard({ vehicle, index = 0 }: Props) {
  const premium = vehicle.securityDeposit >= 10000000
  const reduce = useReducedMotion()

  return (
    <motion.article
      className="vehicle-card"
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.3) }}
    >
      <div className="vehicle-card-figure">
        <motion.img
          src={vehicle.image}
          alt={vehicle.name}
          width={600}
          height={400}
          loading="lazy"
          whileHover={reduce ? undefined : { scale: 1.04 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
        {premium && <span className="card-badge">Deposit 10 juta</span>}
        {!premium && vehicle.minDays > 1 && (
          <span className="card-badge note">Min {vehicle.minDays} hari</span>
        )}
      </div>
      <div className="vehicle-card-body">
        <span className="vehicle-card-cat">{vehicle.category}</span>
        <h3>{vehicle.name}</h3>
        <div className="vehicle-card-meta">
          <span>{vehicle.transmission}</span>
          {vehicle.seats && <span>{vehicle.seats} kursi</span>}
          <span>Lepas kunci</span>
        </div>
        <div className="vehicle-card-foot">
          <span className="price">
            {formatRupiah(vehicle.pricePerDay)}
            <small> /hari</small>
          </span>
          <Link
            className="btn btn-secondary"
            to={`/kendaraan/${vehicle.slug}`}
            aria-label={`Sewa ${vehicle.name}`}
          >
            Sewa
          </Link>
        </div>
      </div>
    </motion.article>
  )
}

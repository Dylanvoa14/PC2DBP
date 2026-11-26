import type { Location } from '../api'

interface Props {
  location: Location
}

export default function LocationCard({ location }: Props) {
  return (
    <div className="rounded border bg-white p-4">
      <h2 className="text-lg font-bold">{location.name}</h2>
      <p>Edificio: {location.building}</p>
      <p>Piso: {location.floor}</p>
      <p>Reportes abiertos: {location.openReports}</p>
      <p>{location.acceptsReports ? 'Acepta reportes' : 'Cerrado: no admite reportes'}</p>
    </div>
  )
}
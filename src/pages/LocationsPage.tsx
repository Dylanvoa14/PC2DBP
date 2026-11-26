import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api, getErrorMessage } from '../api'
import type { Location, Page } from '../api'
import LocationCard from '../components/LocationCard'
import Pagination from '../components/Pagination'

export default function LocationsPage() {
  const [page, setPage] = useState(1)
  const [data, setData] = useState<Page<Location> | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Se ejecuta al entrar y cada vez que cambia "page"
  useEffect(() => {
    async function loadLocations() {
      setLoading(true)
      setError('')
      try {
        const response = await api.get<Page<Location>>('/locations', { params: { page: page, size: 5 } })
        setData(response.data)
      } catch (err) {
        setError(getErrorMessage(err))
      } finally {
        setLoading(false)
      }
    }
    loadLocations()
  }, [page])

  return (
    <section className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Espacios del campus</h1>

      {loading && <p>Cargando espacios...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && data && data.items.length === 0 && <p>No hay espacios para mostrar.</p>}

      {!loading && data && data.items.length > 0 && (
        <div className="flex flex-col gap-3">
          {data.items.map((location) => (
            <Link key={location.id} to={`/locations/${location.id}`}>
              <LocationCard location={location} />
            </Link>
          ))}
        </div>
      )}

      {data && <Pagination page={page} totalPages={data.totalPages} onChange={setPage} />}
    </section>
  )
}
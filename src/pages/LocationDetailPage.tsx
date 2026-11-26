import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api, getErrorCode, getErrorMessage } from '../api'
import type { Location } from '../api'
import LocationCard from '../components/LocationCard'

// Lo que se muestra → lo que se envía a la API
const CATEGORIES = [
  { value: 'LIGHTING', label: 'Iluminación' },
  { value: 'FURNITURE', label: 'Mobiliario' },
  { value: 'CLEANING', label: 'Limpieza' },
]

export default function LocationDetailPage() {
  const { id } = useParams()
  const [location, setLocation] = useState<Location | null>(null)
  const [loadError, setLoadError] = useState('')

  const [category, setCategory] = useState('')
  const [description, setDescription] = useState('')
  const [errors, setErrors] = useState({ category: '', description: '' })
  const [message, setMessage] = useState('')
  const [formError, setFormError] = useState('')

  async function loadLocation() {
    try {
      const response = await api.get<Location>(`/locations/${id}`)
      setLocation(response.data)
    } catch (err) {
      setLoadError(getErrorMessage(err))
    }
  }

  useEffect(() => {
    loadLocation()
  }, [id])

  function validate(): boolean {
    const nuevos = { category: '', description: '' }
    if (category === '') nuevos.category = 'Elige una categoría.'
    const largo = description.trim().length
    if (largo < 10 || largo > 200) nuevos.description = 'La descripción debe tener de 10 a 200 caracteres.'
    setErrors(nuevos)
    return nuevos.category === '' && nuevos.description === ''
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setMessage('')
    setFormError('')
    if (!validate()) return
    try {
      await api.post(`/locations/${id}/tickets`, { category, description: description.trim() })
      setMessage('Reporte enviado.')
      setDescription('')
      await loadLocation() // volver a consultar el detalle
    } catch (err) {
      if (getErrorCode(err) === 'LOCATION_CLOSED') {
        setFormError('El espacio está cerrado y no admite reportes.')
      } else {
        setFormError(getErrorMessage(err))
      }
    }
  }

  if (loadError) return <p className="text-red-600">{loadError}</p>
  if (!location) return <p>Cargando espacio...</p>

  return (
    <section className="flex flex-col gap-4">
      <Link to="/locations" className="text-blue-600 underline">← Volver al listado</Link>

      <LocationCard location={location} />

      <div className="rounded border bg-white p-4">
        <h2 className="font-bold">Historial de reportes</h2>
        {location.reports?.length === 0 && <p>Sin reportes todavía.</p>}
        <ul>
          {location.reports?.map((r) => (
            <li key={r.id}>
              {CATEGORIES.find((c) => c.value === r.category)?.label ?? r.category}: {r.description}
            </li>
          ))}
        </ul>
      </div>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-2 rounded border bg-white p-4">
        <h2 className="text-lg font-bold">Reportar un problema</h2>

        <label htmlFor="category">Categoría</label>
        <select id="category" value={category} onChange={(e) => setCategory(e.target.value)} className="rounded border p-2">
          <option value="">-- Elige una categoría --</option>
          {CATEGORIES.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
        {errors.category && <p className="text-sm text-red-600">{errors.category}</p>}

        <label htmlFor="description">Descripción del problema</label>
        <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} className="rounded border p-2" />
        {errors.description && <p className="text-sm text-red-600">{errors.description}</p>}

        <button type="submit" className="rounded bg-blue-600 p-2 text-white">Enviar reporte</button>

        {message && <p className="text-green-700">{message}</p>}
        {formError && <p className="text-red-600">{formError}</p>}
      </form>
    </section>
  )
}

import axios from 'axios'

// ---------- 1. Tipos: copiados del contrato de la API (API.md) ----------
export interface Report {
  id: number
  category: string
  description: string
}

export interface Location {
  id: number
  name: string
  building: string
  floor: number
  openReports: number
  acceptsReports: boolean
  reports?: Report[] // solo viene en el detalle
}

export interface Page<T> {
  items: T[]
  page: number
  size: number
  totalItems: number
  totalPages: number
}

// ---------- 2. El cliente: todas las peticiones salen de aquí ----------
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})

// ---------- 3. Antes de cada petición: poner el token ----------
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  const esRutaDeAuth = config.url?.includes('/auth/')
  if (token && !esRutaDeAuth) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// ---------- 4. Después de cada respuesta: si es 401, cerrar sesión ----------
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const esRutaDeAuth = error.config?.url?.includes('/auth/')
    if (error.response?.status === 401 && !esRutaDeAuth) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  },
)

// ---------- 5. Leer el error que manda el backend: { code, message } ----------
export function getErrorCode(err: unknown): string | undefined {
  if (axios.isAxiosError(err)) return err.response?.data?.code
  return undefined
}

export function getErrorMessage(err: unknown): string {
  if (axios.isAxiosError(err)) {
    if (!err.response) return 'No se pudo conectar con el servidor.'
    return err.response.data?.message ?? 'Ocurrió un error.'
  }
  return 'Ocurrió un error.'
}
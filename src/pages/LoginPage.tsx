import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api, getErrorMessage } from '../api'

export default function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    try {
      const response = await api.post<{ token: string }>('/auth/login', { email, password })
      localStorage.setItem('token', response.data.token)
      navigate('/locations')
    } catch (err) {
      setError(getErrorMessage(err))
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100">
      <form onSubmit={handleSubmit} className="flex w-80 flex-col gap-2 rounded bg-white p-6 shadow">
        <h1 className="mb-2 text-xl font-bold">Iniciar sesión</h1>

        <label htmlFor="email">Correo</label>
        <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="rounded border p-2" />

        <label htmlFor="password">Contraseña</label>
        <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="rounded border p-2" />

        {error && <p className="text-red-600">{error}</p>}

        <button type="submit" className="mt-2 rounded bg-blue-600 p-2 text-white">Ingresar</button>
        <Link to="/register" className="text-center text-blue-600 underline">Crear una cuenta</Link>
      </form>
    </div>
  )
}
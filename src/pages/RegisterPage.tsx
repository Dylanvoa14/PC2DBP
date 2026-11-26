import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api, getErrorMessage } from '../api'

export default function RegisterPage() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')

  function validate() {
    const nuevos = { name: '', email: '', password: '' }
    if (name.trim() === '' || name.trim().length > 100) nuevos.name = 'El nombre es obligatorio (máximo 100 caracteres).'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nuevos.email = 'Ingresa un correo válido.'
    if (!/^[ -~]{8,72}$/.test(password)) nuevos.password = 'La contraseña debe tener de 8 a 72 caracteres, sin tildes ni ñ.'
    setErrors(nuevos)
    return nuevos.name === '' && nuevos.email === '' && nuevos.password === ''
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    if (!validate()) return // si hay errores, no se envía nada
    try {
      await api.post('/auth/register', { name: name.trim(), email, password })
      navigate('/login')
    } catch (err) {
      setError(getErrorMessage(err))
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100">
      <form onSubmit={handleSubmit} noValidate className="flex w-80 flex-col gap-2 rounded bg-white p-6 shadow">
        <h1 className="mb-2 text-xl font-bold">Crear cuenta</h1>

        <label htmlFor="name">Nombre</label>
        <input id="name" value={name} onChange={(e) => setName(e.target.value)} className="rounded border p-2" />
        {errors.name && <p className="text-sm text-red-600">{errors.name}</p>}

        <label htmlFor="email">Correo</label>
        <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="rounded border p-2" />
        {errors.email && <p className="text-sm text-red-600">{errors.email}</p>}

        <label htmlFor="password">Contraseña</label>
        <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="rounded border p-2" />
        {errors.password && <p className="text-sm text-red-600">{errors.password}</p>}

        {error && <p className="text-red-600">{error}</p>}

        <button type="submit" className="mt-2 rounded bg-blue-600 p-2 text-white">Registrarme</button>
        <Link to="/login" className="text-center text-blue-600 underline">Ya tengo cuenta</Link>
      </form>
    </div>
  )
}
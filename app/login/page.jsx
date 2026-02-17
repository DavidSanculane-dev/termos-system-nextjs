
'use client'
import { useState } from 'react'
import Input from '../../components/ui/input'
import Label from '../../components/ui/label'
import Button from '../../components/ui/button'

export default function Login(){
  const [username, setUsername] = useState('Admin')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    const res = await fetch('/api/auth/login', { method: 'POST', headers:{ 'Content-Type':'application/json' }, body: JSON.stringify({ username, password }) })
    if (res.ok) window.location.href = '/dashboard'
    else setError('Credenciais inválidas')
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="w-full max-w-sm">
        <h1 className="text-2xl font-semibold mb-6">Iniciar sessão</h1>
        <form onSubmit={submit} className="space-y-4 bg-white p-6 rounded-xl border">
          {error && <div className="text-red-600 text-sm">{error}</div>}
          <div>
            <Label htmlFor="username">Utilizador</Label>
            <Input id="username" value={username} onChange={e=>setUsername(e.target.value)} placeholder="Admin" />
          </div>
          <div>
            <Label htmlFor="password">Palavra-passe</Label>
            <Input id="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="SenhaSuperSecreta!!" />
          </div>
          <Button type="submit" className="w-full">Entrar</Button>
        </form>
        <p className="text-xs text-gray-500 mt-3">Dica: username <b>Admin</b> e senha <b>SenhaSuperSecreta!!</b></p>
      </div>
    </div>
  )
}

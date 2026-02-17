
'use client'
import { useState } from 'react'
import Input from '../../../components/ui/input'
import Label from '../../../components/ui/label'
import Button from '../../../components/ui/button'

export default function Novo(){
  const [form, setForm] = useState({ colaborador:'', equipamento:'', serial:'', tipo:'entrega', data:'' })
  const [file, setFile] = useState(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    setSaving(true); setError('')
    const fd = new FormData()
    Object.entries(form).forEach(([k,v])=> fd.append(k, v))
    if (file) fd.append('file', file)
    const res = await fetch('/api/termos', { method:'POST', body: fd })
    if (res.ok){ window.location.href = '/termos' }
    else { const t = await res.text(); setError(t) }
    setSaving(false)
  }

  return (
    <div className="max-w-2xl">
      <h1 className="text-xl font-semibold mb-4">Novo termo</h1>
      <form onSubmit={submit} className="space-y-4 bg-white p-5 rounded-xl border">
        {error && <div className="text-red-600 text-sm">{error}</div>}
        <div>
          <Label>Colaborador</Label>
          <Input value={form.colaborador} onChange={e=>setForm(f=>({...f, colaborador:e.target.value}))} placeholder="Nome do colaborador" required />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <Label>Equipamento</Label>
            <Input value={form.equipamento} onChange={e=>setForm(f=>({...f, equipamento:e.target.value}))} placeholder="Ex.: Laptop DELL" required />
          </div>
          <div>
            <Label>Serial</Label>
            <Input value={form.serial} onChange={e=>setForm(f=>({...f, serial:e.target.value}))} placeholder="Ex.: ME12345" required />
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <Label>Tipo</Label>
            <select className="w-full rounded-md border px-3 py-2 text-sm" value={form.tipo} onChange={e=>setForm(f=>({...f, tipo:e.target.value}))}>
              <option value="entrega">Entrega</option>
              <option value="devolucao">Devolução</option>
            </select>
          </div>
          <div>
            <Label>Data</Label>
            <Input type="date" value={form.data} onChange={e=>setForm(f=>({...f, data:e.target.value}))} required />
          </div>
        </div>
        <div>
          <Label>PDF do termo</Label>
          <input type="file" accept="application/pdf" onChange={e=>setFile(e.target.files?.[0])} className="block text-sm" required />
        </div>
        <Button type="submit" disabled={saving}>{saving ? 'A guardar...' : 'Guardar'}</Button>
      </form>
    </div>
  )
}

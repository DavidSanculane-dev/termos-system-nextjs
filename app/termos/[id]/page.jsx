
'use client'
import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Button from '../../../components/ui/button'
import Input from '../../../components/ui/input'
import Label from '../../../components/ui/label'

export default function Detalhe(){
  const params = useParams()
  const router = useRouter()
  const [item, setItem] = useState(null)
  const [editing, setEditing] = useState(false)
  const [file, setFile] = useState(null)

  const load = async () => {
    const res = await fetch(`/api/termos/${params.id}`)
    if (res.ok) setItem(await res.json())
  }

  useEffect(()=>{ load() },[])

  if (!item) return <div>Carregando...</div>

  const remove = async () => {
    if (!confirm('Eliminar este termo?')) return
    const res = await fetch(`/api/termos/${item.id}`, { method:'DELETE' })
    if (res.ok) router.push('/termos')
  }

  const save = async (e) => {
    e.preventDefault()
    const fd = new FormData()
    fd.append('colaborador', item.colaborador)
    fd.append('equipamento', item.equipamento)
    fd.append('serial', item.serial)
    fd.append('tipo', item.tipo)
    fd.append('data', item.data)
    if (file) fd.append('file', file)
    const res = await fetch(`/api/termos/${item.id}`, { method:'PUT', body: fd })
    if (res.ok){ setEditing(false); load() }
  }

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <div className="space-y-2">
        <h1 className="text-xl font-semibold">Detalhe do termo</h1>
        {!editing ? (
          <div className="space-y-2 bg-white p-4 rounded-xl border">
            <div><b>Colaborador:</b> {item.colaborador}</div>
            <div><b>Equipamento:</b> {item.equipamento}</div>
            <div><b>Serial:</b> {item.serial}</div>
            <div><b>Tipo:</b> {item.tipo}</div>
            <div><b>Data:</b> {item.data}</div>
            <div className="flex gap-2 mt-3">
              <Button onClick={()=>setEditing(true)}>Editar</Button>
              <Button onClick={remove} className="bg-red-600 hover:bg-red-700">Eliminar</Button>
              {item.pdfUrl && <a className="underline ml-2" href={item.pdfUrl} target="_blank">Abrir PDF</a>}
            </div>
          </div>
        ) : (
          <form onSubmit={save} className="space-y-3 bg-white p-4 rounded-xl border">
            <div>
              <Label>Colaborador</Label>
              <Input value={item.colaborador} onChange={e=>setItem({ ...item, colaborador:e.target.value })} />
            </div>
            <div>
              <Label>Equipamento</Label>
              <Input value={item.equipamento} onChange={e=>setItem({ ...item, equipamento:e.target.value })} />
            </div>
            <div>
              <Label>Serial</Label>
              <Input value={item.serial} onChange={e=>setItem({ ...item, serial:e.target.value })} />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label>Tipo</Label>
                <select className="w-full rounded-md border px-3 py-2 text-sm" value={item.tipo} onChange={e=>setItem({ ...item, tipo: e.target.value })}>
                  <option value="entrega">Entrega</option>
                  <option value="devolucao">Devolução</option>
                </select>
              </div>
              <div>
                <Label>Data</Label>
                <Input type="date" value={item.data} onChange={e=>setItem({ ...item, data: e.target.value })} />
              </div>
            </div>
            <div>
              <Label>Substituir PDF (opcional)</Label>
              <input type="file" accept="application/pdf" onChange={e=>setFile(e.target.files?.[0])} />
            </div>
            <div className="flex gap-2">
              <Button type="submit">Guardar</Button>
              <Button type="button" onClick={()=>setEditing(false)} className="bg-gray-700">Cancelar</Button>
            </div>
          </form>
        )}
      </div>
      <div>
        {item.pdfUrl ? (
          <embed src={item.pdfUrl} type="application/pdf" className="w-full h-[80vh] border rounded-xl" />
        ) : (
          <div className="text-gray-500">Sem PDF associado.</div>
        )}
      </div>
    </div>
  )
}

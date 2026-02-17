
'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import Input from '../../components/ui/input'

export default function ListaTermos(){
  const [data, setData] = useState([])
  const [q, setQ] = useState('')

  const load = async ()=>{
    const res = await fetch('/api/termos', { cache:'no-store' })
    const json = await res.json()
    setData(json)
  }

  useEffect(()=>{ load() },[])

  const filtered = data.filter(x=> {
    const s = `${x.colaborador||''} ${x.equipamento||''} ${x.serial||''}`.toLowerCase()
    return s.includes(q.toLowerCase())
  })

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-semibold">Termos</h1>
        <Link href="/termos/novo" className="text-sm underline">Novo</Link>
      </div>
      <div className="mb-3"><Input placeholder="Pesquisar por colaborador, equipamento ou serial..." value={q} onChange={e=>setQ(e.target.value)} /></div>
      <div className="overflow-x-auto rounded-xl border bg-white">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left p-3">Data</th>
              <th className="text-left p-3">Colaborador</th>
              <th className="text-left p-3">Equipamento</th>
              <th className="text-left p-3">Serial</th>
              <th className="text-left p-3">Tipo</th>
              <th className="text-left p-3">Ações</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(t => (
              <tr key={t.id} className="border-t">
                <td className="p-3">{t.data}</td>
                <td className="p-3">{t.colaborador}</td>
                <td className="p-3">{t.equipamento}</td>
                <td className="p-3">{t.serial}</td>
                <td className="p-3">{t.tipo}</td>
                <td className="p-3 flex gap-2">
                  <Link href={`/termos/${t.id}`} className="underline">Abrir</Link>
                </td>
              </tr>
            ))}
            {filtered.length===0 && (
              <tr><td colSpan={6} className="p-4 text-center text-gray-500">Sem registos</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

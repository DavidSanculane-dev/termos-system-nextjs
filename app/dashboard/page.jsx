
import Card from '../../components/ui/card'
import Link from 'next/link'

async function getData(){
  const res = await fetch(process.env.NEXT_PUBLIC_BASE_URL ? `${process.env.NEXT_PUBLIC_BASE_URL}/api/termos` : `${process.env.NEXT_PUBLIC_VERCEL_URL ? 'https://'+process.env.NEXT_PUBLIC_VERCEL_URL : ''}/api/termos`, { cache: 'no-store' })
  if (!res.ok) return []
  return res.json()
}

export default async function Dashboard(){
  const termos = await getData()
  const total = termos.length
  const entregas = termos.filter(t=>t.tipo==='entrega').length
  const devolucoes = termos.filter(t=>t.tipo==='devolucao').length

  return (
    <div className="grid sm:grid-cols-3 gap-4">
      <Card><div className="text-sm text-gray-600">Total de termos</div><div className="text-3xl font-bold">{total}</div></Card>
      <Card><div className="text-sm text-gray-600">Entregas</div><div className="text-3xl font-bold text-emerald-600">{entregas}</div></Card>
      <Card><div className="text-sm text-gray-600">Devoluções</div><div className="text-3xl font-bold text-blue-600">{devolucoes}</div></Card>
      <div className="sm:col-span-3 flex gap-3 mt-2">
        <Link href="/termos/novo" className="underline">Registar novo termo</Link>
        <Link href="/termos" className="underline">Ver lista completa</Link>
      </div>
    </div>
  )
}

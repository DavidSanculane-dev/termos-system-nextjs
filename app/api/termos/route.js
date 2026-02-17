
import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { loadDb, saveDb, uploadPdf } from '../../../lib/blobDb'

function assertAuth(){
  const auth = cookies().get('auth')?.value
  if (auth !== '1') throw new Error('Unauthorized')
}

export async function GET(){
  try{
    assertAuth()
    const { data } = await loadDb()
    // sort desc by data
    data.sort((a,b)=> (b.data||'').localeCompare(a.data||''))
    return NextResponse.json(data)
  }catch(err){
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
}

export async function POST(req){
  try{
    assertAuth()
    const contentType = req.headers.get('content-type') || ''
    let novo = null
    if (contentType.includes('multipart/form-data')){
      const form = await req.formData()
      const file = form.get('file')
      const colaborador = form.get('colaborador')
      const equipamento = form.get('equipamento')
      const serial = form.get('serial')
      const tipo = form.get('tipo')
      const data = form.get('data')
      let pdfUrl = ''
      if (file && typeof file === 'object'){
        pdfUrl = await uploadPdf(file)
      }
      novo = {
        id: crypto.randomUUID(),
        colaborador, equipamento, serial, tipo, data,
        pdfUrl,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    } else {
      const body = await req.json()
      novo = { id: crypto.randomUUID(), ...body, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
    }
    const { data: db } = await loadDb()
    db.push(novo)
    await saveDb(db)
    return NextResponse.json(novo, { status: 201 })
  }catch(err){
    const status = String(err).includes('Unauthorized') ? 401 : 500
    return NextResponse.json({ error: String(err) }, { status })
  }
}

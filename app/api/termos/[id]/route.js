
import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { loadDb, saveDb, deleteByUrl, uploadPdf } from '../../../../lib/blobDb'

function assertAuth(){
  const auth = cookies().get('auth')?.value
  if (auth !== '1') throw new Error('Unauthorized')
}

export async function GET(_, { params }){
  try{
    assertAuth()
    const { data } = await loadDb()
    const item = data.find(x => x.id === params.id)
    if (!item) return NextResponse.json({ error:'Not found' }, { status:404 })
    return NextResponse.json(item)
  }catch(err){
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
}

export async function PUT(req, { params }){
  try{
    assertAuth()
    const contentType = req.headers.get('content-type') || ''
    const { data: db } = await loadDb()
    const idx = db.findIndex(x => x.id === params.id)
    if (idx < 0) return NextResponse.json({ error:'Not found' }, { status:404 })

    if (contentType.includes('multipart/form-data')){
      const form = await req.formData()
      const file = form.get('file')
      const updates = Object.fromEntries([...form.entries()].filter(([k])=>k!=='file'))
      if (file && typeof file === 'object'){
        // replace pdf
        try{ if (db[idx].pdfUrl) await deleteByUrl(db[idx].pdfUrl) }catch{}
        db[idx].pdfUrl = await uploadPdf(file)
      }
      Object.assign(db[idx], updates)
    } else {
      const updates = await req.json()
      Object.assign(db[idx], updates)
    }
    db[idx].updatedAt = new Date().toISOString()
    await saveDb(db)
    return NextResponse.json(db[idx])
  }catch(err){
    const status = String(err).includes('Unauthorized') ? 401 : 500
    return NextResponse.json({ error: String(err) }, { status })
  }
}

export async function DELETE(_, { params }){
  try{
    assertAuth()
    const { data: db } = await loadDb()
    const idx = db.findIndex(x => x.id === params.id)
    if (idx < 0) return NextResponse.json({ error:'Not found' }, { status:404 })
    // delete pdf
    try{ if (db[idx].pdfUrl) await deleteByUrl(db[idx].pdfUrl) }catch{}
    const removed = db.splice(idx,1)[0]
    await saveDb(db)
    return NextResponse.json({ ok:true, removed })
  }catch(err){
    const status = String(err).includes('Unauthorized') ? 401 : 500
    return NextResponse.json({ error: String(err) }, { status })
  }
}


import { put, list, del } from '@vercel/blob'

const TOKEN = process.env.BLOB_READ_WRITE_TOKEN
const DB_PATH = 'db/termos.json'

export async function ensureDb(){
  if(!TOKEN) throw new Error('BLOB_READ_WRITE_TOKEN não definido nas variáveis de ambiente.')
  const { blobs } = await list({ prefix: DB_PATH, token: TOKEN })
  if (blobs && blobs.length > 0) {
    return blobs[0].url
  }
  const { url } = await put(DB_PATH, JSON.stringify([]), { access:'public', contentType:'application/json', addRandomSuffix:false, token:TOKEN })
  return url
}

export async function loadDb(){
  const url = await ensureDb()
  const res = await fetch(url, { cache: 'no-store' })
  if (!res.ok) return { url, data: [] }
  const data = await res.json().catch(() => [])
  return { url, data }
}

export async function saveDb(data){
  if(!TOKEN) throw new Error('BLOB_READ_WRITE_TOKEN não definido nas variáveis de ambiente.')
  const { url } = await put(DB_PATH, JSON.stringify(data, null, 2), { access:'public', contentType:'application/json', addRandomSuffix:false, token:TOKEN })
  return url
}

export async function uploadPdf(file){
  if(!TOKEN) throw new Error('BLOB_READ_WRITE_TOKEN não definido nas variáveis de ambiente.')
  const safeName = `pdfs/${Date.now()}_${file.name || 'termo.pdf'}`
  const { url } = await put(safeName, file, { access:'public', token:TOKEN, addRandomSuffix:true, contentType: file.type || 'application/pdf' })
  return url
}

export async function deleteByUrl(url){
  if(!TOKEN) throw new Error('BLOB_READ_WRITE_TOKEN não definido nas variáveis de ambiente.')
  try{ await del(url, { token: TOKEN }) }catch(e){ /* ignore */ }
}


import { NextResponse } from 'next/server'

export async function POST(req){
  const body = await req.json().catch(() => ({}))
  const { username, password } = body
  if (username === 'Admin' && password === 'SenhaSuperSecreta!!'){
    const res = NextResponse.json({ ok:true })
    res.cookies.set('auth','1',{ httpOnly:true, sameSite:'lax', secure:true, path:'/', maxAge: 60*60*8 })
    res.cookies.set('user','Admin',{ path:'/' })
    return res
  }
  return NextResponse.json({ ok:false, message:'Credenciais inválidas' }, { status: 401 })
}

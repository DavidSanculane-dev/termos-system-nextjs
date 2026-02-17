
import { NextResponse } from 'next/server'

export function middleware(req){
  const { pathname } = req.nextUrl
  const publicPaths = ['/login', '/api/auth/login', '/api/health']
  const isPublic = publicPaths.some(p => pathname.startsWith(p))
  if (isPublic || pathname.startsWith('/_next') || pathname.startsWith('/favicon') || pathname.startsWith('/public')) {
    return NextResponse.next()
  }
  const auth = req.cookies.get('auth')?.value
  if (auth === '1') return NextResponse.next()
  const loginUrl = new URL('/login', req.url)
  return NextResponse.redirect(loginUrl)
}

export const config = { matcher: ['/((?!_next/|favicon.ico).*)'] }

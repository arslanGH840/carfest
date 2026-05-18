import { NextResponse } from 'next/server'
import { verifyToken } from './lib/auth'

export async function middleware(req) {
  const token = req.cookies.get('session')?.value
  const session = token ? await verifyToken(token) : null

  if (!session) {
    return NextResponse.redirect(new URL('/admin/login', req.url))
  }
  return NextResponse.next()
}

export const config = { matcher: ['/admin/dashboard/:path*'] }

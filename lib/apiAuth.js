import { cookies } from 'next/headers'
import { verifyToken } from '@/lib/auth'
import { NextResponse } from 'next/server'

export async function requireAdmin() {
  const token = cookies().get('session')?.value
  const session = token ? await verifyToken(token) : null
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  return null
}

import { supabase } from '@/lib/supabase'
import { requireAdmin } from '@/lib/apiAuth'
import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'

export async function GET() {
  const guard = await requireAdmin(); if (guard) return guard
  const { data } = await supabase.from('admin').select('id, username').order('id')
  return NextResponse.json({ data })
}

export async function POST(req) {
  const guard = await requireAdmin(); if (guard) return guard
  const { username, password } = await req.json()
  const hashed = await bcrypt.hash(password, 10)
  const { data, error } = await supabase.from('admin').insert({ username, password: hashed }).select('id, username').single()
  return error ? NextResponse.json({ error }, { status: 400 }) : NextResponse.json({ data })
}

import { supabase } from '@/lib/supabase'
import { requireAdmin } from '@/lib/apiAuth'
import { NextResponse } from 'next/server'

export async function GET() {
  const { data } = await supabase.from('marquee').select('*').order('id', { ascending: false })
  return NextResponse.json({ data })
}

export async function POST(req) {
  const guard = await requireAdmin(); if (guard) return guard
  const body = await req.json()
  const { data, error } = await supabase.from('marquee').insert(body).select().single()
  return error ? NextResponse.json({ error }, { status: 400 }) : NextResponse.json({ data })
}

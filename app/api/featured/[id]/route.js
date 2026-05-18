import { supabase } from '@/lib/supabase'
import { requireAdmin } from '@/lib/apiAuth'
import { NextResponse } from 'next/server'

export async function PUT(req, { params }) {
  const guard = await requireAdmin(); if (guard) return guard
  const body = await req.json()
  const { data, error } = await supabase.from('featured_cars').update(body).eq('id', params.id).select().single()
  return error ? NextResponse.json({ error }, { status: 400 }) : NextResponse.json({ data })
}

export async function DELETE(_, { params }) {
  const guard = await requireAdmin(); if (guard) return guard
  const { error } = await supabase.from('featured_cars').delete().eq('id', params.id)
  return error ? NextResponse.json({ error }, { status: 400 }) : NextResponse.json({ ok: true })
}

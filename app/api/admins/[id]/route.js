import { supabase } from '@/lib/supabase'
import { requireAdmin } from '@/lib/apiAuth'
import { NextResponse } from 'next/server'

export async function DELETE(_, { params }) {
  const guard = await requireAdmin(); if (guard) return guard
  const { error } = await supabase.from('admin').delete().eq('id', params.id)
  return error ? NextResponse.json({ error }, { status: 400 }) : NextResponse.json({ ok: true })
}

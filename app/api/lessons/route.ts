import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
  const supabase = createClient()
  const category = req.nextUrl.searchParams.get('category')

  let query = supabase.from('lessons_learned').select('*').order('learned_at', { ascending: false })
  if (category && category !== 'all') query = query.eq('category', category)

  const { data, error } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  return NextResponse.json(data)
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const supabase = createClient()

  const { data, error } = await supabase
    .from('lessons_learned')
    .insert({
      learned_at: body.learned_at ?? new Date().toISOString().split('T')[0],
      category: body.category,
      realization: body.realization,
      trading_impact: body.trading_impact ?? null,
      confidence: body.confidence ?? 3,
      linked_concepts: body.linked_concepts ?? [],
    })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}

import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
  const supabase = createClient()
  const date = req.nextUrl.searchParams.get('date')

  let query = supabase.from('journal_entries').select('*').order('entry_date', { ascending: false })
  if (date) query = query.eq('entry_date', date)

  const { data, error } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  return NextResponse.json(date ? (data[0] ?? null) : data)
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { entry_date, what_clicked, questions, insights, concepts_studied, resources } = body

  if (!entry_date) return NextResponse.json({ error: 'entry_date required' }, { status: 400 })

  const supabase = createClient()
  const { data, error } = await supabase
    .from('journal_entries')
    .upsert({
      entry_date,
      what_clicked: what_clicked ?? null,
      questions: questions ?? null,
      insights: insights ?? null,
      concepts_studied: concepts_studied ?? [],
      resources: resources ?? [],
      updated_at: new Date().toISOString(),
    }, { onConflict: 'entry_date' })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}

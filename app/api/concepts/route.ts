import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET() {
  const supabase = createClient()

  const { data: concepts, error: cErr } = await supabase
    .from('concepts')
    .select('*')
    .order('level_id').order('sort_order')

  if (cErr) return NextResponse.json({ error: cErr.message }, { status: 500 })

  const { data: progress } = await supabase
    .from('concept_progress')
    .select('*')

  const result = concepts.map((c: any) => {
    const cp = (progress ?? []).filter((p: any) => p.concept_id === c.id)
    const total = cp.reduce((s: number, p: any) => s + (p.points_earned ?? 0), 0)
    return { ...c, progress: cp, total_points_earned: total }
  })

  return NextResponse.json(result)
}

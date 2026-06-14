import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const { conceptId, milestoneId, responseText, imageUrl, points } = await req.json()

  if (!conceptId || !milestoneId) {
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
  }

  const supabase = createClient()

  // Check if already completed (idempotent — don't re-award)
  const { data: existing } = await supabase
    .from('concept_progress')
    .select('id, completed')
    .eq('concept_id', conceptId)
    .eq('milestone_id', milestoneId)
    .single()

  if (existing?.completed) {
    // Update text/image but don't re-award points
    await supabase
      .from('concept_progress')
      .update({ response_text: responseText, image_url: imageUrl })
      .eq('id', existing.id)
    return NextResponse.json({ ok: true, pointsAwarded: 0 })
  }

  const { error } = await supabase
    .from('concept_progress')
    .upsert({
      concept_id: conceptId,
      milestone_id: milestoneId,
      completed: true,
      completed_at: new Date().toISOString(),
      points_earned: points,
      response_text: responseText ?? null,
      image_url: imageUrl ?? null,
    }, { onConflict: 'concept_id,milestone_id' })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  return NextResponse.json({ ok: true, pointsAwarded: points })
}

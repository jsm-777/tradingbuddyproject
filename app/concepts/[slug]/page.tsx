import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { ConceptLessonClient } from './ConceptLessonClient'

export const dynamic = 'force-dynamic'

export default async function ConceptPage({ params }: { params: { slug: string } }) {
  const supabase = createClient()

  const { data: concept } = await supabase
    .from('concepts')
    .select('*')
    .eq('slug', params.slug)
    .single()

  if (!concept) notFound()

  const { data: progress } = await supabase
    .from('concept_progress')
    .select('*')
    .eq('concept_id', concept.id)

  // Check level unlock
  let locked = false
  if (concept.level_id === 2) {
    const { data: l1Progress } = await supabase
      .from('concept_progress')
      .select('points_earned, concepts(level_id)')
      .eq('concepts.level_id', 1)
    const l1Pts = (l1Progress ?? []).reduce((s: number, p: any) => s + (p.points_earned ?? 0), 0)
    locked = l1Pts < 150
  }

  const conceptWithProgress = {
    ...concept,
    progress: progress ?? [],
    total_points_earned: (progress ?? []).reduce((s: number, p: any) => s + (p.points_earned ?? 0), 0),
  }

  return <ConceptLessonClient concept={conceptWithProgress} locked={locked} />
}

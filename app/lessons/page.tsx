import { createClient } from '@/lib/supabase/server'
import { LessonsClient } from './LessonsClient'

export const dynamic = 'force-dynamic'

export default async function LessonsPage() {
  const supabase = createClient()

  const { data: lessons } = await supabase
    .from('lessons_learned')
    .select('*')
    .order('learned_at', { ascending: false })

  const { data: concepts } = await supabase
    .from('concepts')
    .select('id,slug,title')
    .order('sort_order')

  return <LessonsClient lessons={lessons ?? []} concepts={concepts ?? []} />
}

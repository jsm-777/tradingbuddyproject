import { createClient } from '@/lib/supabase/server'
import { JournalEditorClient } from './JournalEditorClient'
import { format } from 'date-fns'

export const dynamic = 'force-dynamic'

export default async function JournalPage() {
  const supabase = createClient()
  const today = format(new Date(), 'yyyy-MM-dd')

  const [{ data: entry }, { data: concepts }, { data: recentEntries }] = await Promise.all([
    supabase.from('journal_entries').select('*').eq('entry_date', today).single(),
    supabase.from('concepts').select('id,slug,title,level_id').order('level_id').order('sort_order'),
    supabase.from('journal_entries').select('entry_date,what_clicked').order('entry_date', { ascending: false }).limit(10),
  ])

  return (
    <JournalEditorClient
      initialEntry={entry ?? null}
      today={today}
      concepts={concepts ?? []}
      recentEntries={recentEntries ?? []}
    />
  )
}

import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { format, parseISO } from 'date-fns'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function PastJournalPage({ params }: { params: { date: string } }) {
  const supabase = createClient()

  const { data: entry } = await supabase
    .from('journal_entries')
    .select('*')
    .eq('entry_date', params.date)
    .single()

  if (!entry) notFound()

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
      <Link href="/journal" className="inline-flex items-center gap-2 text-muted hover:text-foreground text-sm transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Journal
      </Link>

      <div>
        <h1 className="text-2xl font-black">{format(parseISO(params.date), 'MMMM d, yyyy')}</h1>
        <p className="text-muted text-sm mt-1">{format(parseISO(params.date), 'EEEE')}</p>
      </div>

      {entry.what_clicked && (
        <div className="card p-5">
          <p className="text-xs font-bold text-accent-green uppercase tracking-wider mb-2">✨ What Clicked</p>
          <p className="text-sm text-foreground/90 leading-relaxed">{entry.what_clicked}</p>
        </div>
      )}
      {entry.questions && (
        <div className="card p-5">
          <p className="text-xs font-bold text-accent-blue uppercase tracking-wider mb-2">❓ Questions</p>
          <p className="text-sm text-foreground/90 leading-relaxed">{entry.questions}</p>
        </div>
      )}
      {entry.insights && (
        <div className="card p-5">
          <p className="text-xs font-bold text-accent-gold uppercase tracking-wider mb-2">💡 Insights</p>
          <p className="text-sm text-foreground/90 leading-relaxed">{entry.insights}</p>
        </div>
      )}
      {entry.concepts_studied?.length > 0 && (
        <div className="card p-5">
          <p className="text-xs font-bold text-muted uppercase tracking-wider mb-2">📚 Concepts Studied</p>
          <div className="flex flex-wrap gap-2">
            {entry.concepts_studied.map((s: string) => (
              <span key={s} className="text-xs px-3 py-1 rounded-full border border-card-border text-muted">{s}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

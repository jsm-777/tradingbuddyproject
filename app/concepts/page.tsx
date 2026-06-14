import { createClient } from '@/lib/supabase/server'
import { ConceptCard } from '@/components/concepts/ConceptCard'
import { XPBar } from '@/components/dashboard/XPBar'
import { Lock } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function ConceptsPage() {
  const supabase = createClient()

  const [{ data: concepts }, { data: progress }, { data: entries }] = await Promise.all([
    supabase.from('concepts').select('*').order('level_id').order('sort_order'),
    supabase.from('concept_progress').select('*'),
    supabase.from('journal_entries').select('entry_date').order('entry_date', { ascending: false }),
  ])

  const conceptsWithProgress = (concepts ?? []).map((c: any) => {
    const cp = (progress ?? []).filter((p: any) => p.concept_id === c.id)
    return { ...c, progress: cp, total_points_earned: cp.reduce((s: number, p: any) => s + (p.points_earned ?? 0), 0) }
  })

  const level1 = conceptsWithProgress.filter((c: any) => c.level_id === 1)
  const level2 = conceptsWithProgress.filter((c: any) => c.level_id === 2)
  const level1Pts = level1.reduce((s: number, c: any) => s + c.total_points_earned, 0)
  const level2Pts = level2.reduce((s: number, c: any) => s + c.total_points_earned, 0)
  const level1Complete = level1Pts >= 150

  // Build streak heatmap data (last 70 days)
  const entryDates = new Set((entries ?? []).map((e: any) => e.entry_date))
  const today = new Date()
  const heatmap = Array.from({ length: 70 }, (_, i) => {
    const d = new Date(today)
    d.setDate(d.getDate() - (69 - i))
    return d.toISOString().split('T')[0]
  })

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-8">
      <div>
        <h1 className="text-2xl font-black">XP Progress</h1>
        <p className="text-muted text-sm mt-1">Track your mastery across all concepts</p>
      </div>

      {/* All-time stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Total XP', value: level1Pts + level2Pts, color: 'text-accent-gold' },
          { label: 'Concepts Done', value: conceptsWithProgress.filter((c: any) => c.total_points_earned >= 30).length, color: 'text-accent-green' },
          { label: 'Days Logged', value: (entries ?? []).length, color: 'text-accent-blue' },
        ].map(({ label, value, color }) => (
          <div key={label} className="card p-4 text-center">
            <p className={`text-2xl font-black ${color}`}>{value}</p>
            <p className="text-xs text-muted mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Level 1 */}
      <div className="space-y-4">
        <XPBar earned={level1Pts} max={150} level={1} label="Market Structure Fundamentals" />
        <div className="grid grid-cols-1 gap-3">
          {level1.map((c: any) => <ConceptCard key={c.id} concept={c} />)}
        </div>
      </div>

      {/* Level 2 */}
      <div className="space-y-4">
        <div className="relative">
          <XPBar earned={level2Pts} max={150} level={2} label="Candle Pattern Mastery" />
          {!level1Complete && (
            <div className="absolute inset-0 bg-background/60 rounded-2xl flex items-center justify-center gap-2 text-sm text-muted">
              <Lock className="w-4 h-4" /> Complete Level 1 to unlock
            </div>
          )}
        </div>
        <div className="grid grid-cols-1 gap-3">
          {level2.map((c: any) => <ConceptCard key={c.id} concept={c} locked={!level1Complete} />)}
        </div>
      </div>

      {/* Streak heatmap */}
      <div>
        <h2 className="font-bold text-xs text-muted uppercase tracking-wider mb-3">Journal Streak</h2>
        <div className="card p-4">
          <div className="grid gap-1" style={{ gridTemplateColumns: 'repeat(14, 1fr)' }}>
            {heatmap.map(date => (
              <div
                key={date}
                title={date}
                className="aspect-square rounded-sm"
                style={{
                  backgroundColor: entryDates.has(date) ? '#00ff87' : '#2a2a3a',
                  opacity: entryDates.has(date) ? 1 : 0.5,
                }}
              />
            ))}
          </div>
          <p className="text-xs text-muted mt-3">Last 70 days · green = logged</p>
        </div>
      </div>
    </div>
  )
}

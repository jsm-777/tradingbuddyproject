import { createClient } from '@/lib/supabase/server'
import { StreakCounter } from '@/components/dashboard/StreakCounter'
import { XPBar } from '@/components/dashboard/XPBar'
import { TodayCard } from '@/components/dashboard/TodayCard'
import { ConceptCard } from '@/components/concepts/ConceptCard'
import { computeStreak } from '@/lib/streak'
import { format } from 'date-fns'
import Link from 'next/link'
import { Lightbulb } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function DashboardPage() {
  const supabase = createClient()
  const today = format(new Date(), 'yyyy-MM-dd')

  const [
    { data: concepts },
    { data: progress },
    { data: entries },
    { data: todayEntry },
    { data: lessons },
  ] = await Promise.all([
    supabase.from('concepts').select('*').order('level_id').order('sort_order'),
    supabase.from('concept_progress').select('*'),
    supabase.from('journal_entries').select('entry_date').order('entry_date', { ascending: false }),
    supabase.from('journal_entries').select('*').eq('entry_date', today).single(),
    supabase.from('lessons_learned').select('*').order('created_at', { ascending: false }).limit(20),
  ])

  const conceptsWithProgress = (concepts ?? []).map((c: any) => {
    const cp = (progress ?? []).filter((p: any) => p.concept_id === c.id)
    return { ...c, progress: cp, total_points_earned: cp.reduce((s: number, p: any) => s + (p.points_earned ?? 0), 0) }
  })

  const level1Concepts = conceptsWithProgress.filter((c: any) => c.level_id === 1)
  const level1Pts = level1Concepts.reduce((s: number, c: any) => s + c.total_points_earned, 0)
  const level1Complete = level1Pts >= 150

  const { current, longest } = computeStreak((entries ?? []).map((e: any) => e.entry_date))

  const suggested = [...level1Concepts]
    .sort((a: any, b: any) => a.total_points_earned - b.total_points_earned)
    .slice(0, 3)

  const randomLesson = lessons && lessons.length > 0
    ? lessons[Math.floor(Math.random() * Math.min(lessons.length, 10))]
    : null

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-black">Good {getTimeOfDay()} 📈</h1>
        <p className="text-muted text-sm mt-1">{format(new Date(), 'EEEE, MMMM d, yyyy')}</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <StreakCounter current={current} longest={longest} />
        <div className="card p-5 flex items-center justify-between">
          <div>
            <p className="text-3xl font-black text-accent-gold">{level1Pts}</p>
            <p className="text-xs text-muted">Total XP</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold text-accent-purple">Lvl {level1Complete ? 2 : 1}</p>
            <p className="text-xs text-muted">
              {level1Complete ? '🎉 Unlocked!' : `${150 - level1Pts} to next`}
            </p>
          </div>
        </div>
      </div>

      <XPBar earned={level1Pts} max={150} level={1} label="Market Structure" />

      <TodayCard entry={todayEntry ?? null} />

      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-xs text-muted uppercase tracking-wider">Continue Learning</h2>
          <Link href="/concepts" className="text-xs text-accent-blue hover:underline">View all →</Link>
        </div>
        <div className="space-y-3">
          {suggested.map((c: any) => (
            <ConceptCard key={c.id} concept={c} compact />
          ))}
        </div>
      </div>

      {randomLesson && (
        <div className="card p-5 border-accent-purple/30 bg-accent-purple/5">
          <div className="flex items-start gap-3">
            <Lightbulb className="w-5 h-5 text-accent-gold shrink-0 mt-0.5" />
            <div>
              <p className="text-xs text-muted uppercase tracking-wider mb-1">💭 Remember this?</p>
              <p className="text-sm font-medium">{randomLesson.realization}</p>
              {randomLesson.trading_impact && (
                <p className="text-xs text-muted mt-1 italic">{randomLesson.trading_impact}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function getTimeOfDay() {
  const h = new Date().getHours()
  if (h < 12) return 'morning'
  if (h < 17) return 'afternoon'
  return 'evening'
}

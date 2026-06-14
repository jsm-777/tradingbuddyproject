'use client'
import { useState } from 'react'
import { ConceptWithProgress } from '@/types'
import { MilestoneCard } from '@/components/concepts/MilestoneCard'
import { ProgressRing } from '@/components/concepts/ProgressRing'
import { getXPColor } from '@/lib/gamification'
import { useGamificationStore } from '@/stores/gamification'
import Link from 'next/link'
import { ArrowLeft, Lock } from 'lucide-react'

interface Props {
  concept: ConceptWithProgress
  locked: boolean
}

export function ConceptLessonClient({ concept, locked }: Props) {
  const [ptsEarned, setPtsEarned] = useState(concept.total_points_earned)
  const [completedMilestones, setCompletedMilestones] = useState<Set<string>>(
    new Set(concept.progress.filter(p => p.completed).map(p => p.milestone_id))
  )
  const setTotalPoints = useGamificationStore(s => s.setTotalPoints)

  const maxPts = concept.milestones.reduce((s, m) => s + m.points, 0)
  const pct = maxPts > 0 ? Math.round((ptsEarned / maxPts) * 100) : 0
  const color = getXPColor(pct)

  function handleComplete(milestoneId: string, points: number) {
    if (!completedMilestones.has(milestoneId)) {
      setCompletedMilestones(prev => new Set(Array.from(prev).concat(milestoneId)))
      setPtsEarned(prev => {
        const next = prev + points
        setTotalPoints(next)
        return next
      })
    }
  }

  const levelLabel = concept.level_id === 1 ? 'Level 1 · Market Structure' : 'Level 2 · Candle Patterns'

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <Link href="/concepts" className="inline-flex items-center gap-2 text-muted hover:text-foreground text-sm mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Progress
      </Link>

      {/* Header */}
      <div className="flex items-start gap-5 mb-8">
        <ProgressRing pct={pct} size={80} stroke={6} color={locked ? '#6b7280' : color}>
          {locked ? (
            <Lock className="w-5 h-5 text-muted" />
          ) : (
            <span className="text-sm font-black" style={{ color: pct > 0 ? color : '#6b7280' }}>
              {pct}%
            </span>
          )}
        </ProgressRing>
        <div className="flex-1">
          <p className="text-xs text-muted uppercase tracking-wider mb-1">{levelLabel}</p>
          <h1 className="text-2xl font-black">{concept.title}</h1>
          <p className="text-sm text-muted mt-1">
            {ptsEarned} / {maxPts} pts · {completedMilestones.size} / {concept.milestones.length} milestones
          </p>
        </div>
      </div>

      {locked && (
        <div className="card p-6 mb-6 border-yellow-500/30 bg-yellow-500/5 text-center">
          <Lock className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
          <p className="font-bold">Level 2 is Locked</p>
          <p className="text-sm text-muted mt-1">Complete all Level 1 concepts (150 pts) to unlock Candle Patterns</p>
        </div>
      )}

      {/* Definition */}
      <div className="card p-6 mb-6">
        <h2 className="text-sm font-bold text-accent-green uppercase tracking-wider mb-3">📖 The Concept</h2>
        <div className="text-sm text-foreground/90 leading-relaxed whitespace-pre-line prose prose-invert max-w-none">
          {concept.definition.split('\n').map((line, i) => {
            if (line.startsWith('**') && line.endsWith('**')) {
              return <p key={i} className="font-bold text-accent-gold mt-4 mb-1">{line.replace(/\*\*/g, '')}</p>
            }
            if (line.startsWith('- ')) {
              return <p key={i} className="pl-4 text-foreground/80 before:content-['·'] before:mr-2 before:text-muted">{line.slice(2)}</p>
            }
            if (!line.trim()) return <br key={i} />
            return <p key={i} className="mb-2">{line}</p>
          })}
        </div>
      </div>

      {/* Milestones */}
      <div className="space-y-4">
        <h2 className="text-sm font-bold text-muted uppercase tracking-wider">🎯 Your Milestones</h2>
        {concept.milestones.map((milestone, i) => {
          const progressItem = concept.progress.find(p => p.milestone_id === milestone.id)
          const prevCompleted = i === 0 || completedMilestones.has(concept.milestones[i - 1].id)
          return (
            <MilestoneCard
              key={milestone.id}
              milestone={milestone}
              progress={progressItem}
              conceptSlug={concept.slug}
              conceptId={concept.id}
              locked={locked || !prevCompleted}
              onComplete={handleComplete}
            />
          )
        })}
      </div>

      {pct >= 100 && (
        <div className="mt-8 card p-6 border-accent-green/40 bg-accent-green/5 text-center">
          <p className="text-3xl mb-2">🏆</p>
          <p className="font-black text-accent-green text-lg">Concept Mastered!</p>
          <p className="text-sm text-muted mt-1">You earned all {maxPts} points for {concept.title}</p>
          <Link href="/concepts" className="inline-block mt-4 text-sm text-accent-blue hover:underline">
            ← Back to all concepts
          </Link>
        </div>
      )}
    </div>
  )
}

import Link from 'next/link'
import { ConceptWithProgress } from '@/types'
import { ProgressRing } from './ProgressRing'
import { Lock } from 'lucide-react'
import { getXPColor } from '@/lib/gamification'
import { cn } from '@/lib/utils'

interface ConceptCardProps {
  concept: ConceptWithProgress
  locked?: boolean
  compact?: boolean
}

export function ConceptCard({ concept, locked, compact }: ConceptCardProps) {
  const maxPts = concept.milestones.reduce((s, m) => s + m.points, 0)
  const pct = maxPts > 0 ? Math.round((concept.total_points_earned / maxPts) * 100) : 0
  const color = getXPColor(pct)

  const inner = (
    <div className={cn(
      'card p-4 transition-all duration-200 group',
      !locked && 'hover:border-[#3a3a4a] hover:bg-card/80 cursor-pointer',
      locked && 'opacity-60',
      compact ? 'flex items-center gap-4' : ''
    )}>
      <ProgressRing pct={pct} size={compact ? 48 : 64} color={locked ? '#6b7280' : color}>
        {locked ? (
          <Lock className="w-4 h-4 text-muted" />
        ) : (
          <span className="text-xs font-bold" style={{ color: pct > 0 ? color : '#6b7280' }}>
            {pct}%
          </span>
        )}
      </ProgressRing>
      <div className={compact ? '' : 'mt-3'}>
        <p className={cn('font-bold', compact ? 'text-sm' : 'text-base')}>{concept.title}</p>
        <p className="text-xs text-muted mt-0.5">
          {locked ? 'Complete Level 1 to unlock' : `${concept.total_points_earned} / ${maxPts} pts`}
        </p>
        {!compact && !locked && (
          <div className="mt-2 h-1 bg-card-border rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${pct}%`, backgroundColor: color }}
            />
          </div>
        )}
      </div>
    </div>
  )

  if (locked) return inner
  return <Link href={`/concepts/${concept.slug}`}>{inner}</Link>
}

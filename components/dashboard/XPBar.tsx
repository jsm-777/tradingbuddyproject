'use client'
import { getXPColor } from '@/lib/gamification'

interface XPBarProps {
  earned: number
  max: number
  level: number
  label: string
}

export function XPBar({ earned, max, level, label }: XPBarProps) {
  const pct = Math.min(100, Math.round((earned / max) * 100))
  const color = getXPColor(pct)
  const complete = pct >= 100

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold px-2 py-0.5 rounded-lg bg-accent-purple/20 text-accent-purple">
            LVL {level}
          </span>
          <span className="text-sm font-semibold">{label}</span>
        </div>
        <span className="text-sm font-bold" style={{ color }}>
          {complete ? '✓ Complete!' : `${earned} / ${max} XP`}
        </span>
      </div>
      <div className="h-3 bg-card-border rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{
            width: `${pct}%`,
            backgroundColor: color,
            boxShadow: pct > 0 ? `0 0 12px ${color}80` : 'none',
          }}
        />
      </div>
      <p className="text-xs text-muted mt-2">{pct}% complete</p>
    </div>
  )
}

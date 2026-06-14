'use client'
import { cn } from '@/lib/utils'

interface StreakCounterProps {
  current: number
  longest: number
}

export function StreakCounter({ current, longest }: StreakCounterProps) {
  const isActive = current > 0

  return (
    <div className={cn(
      'card p-5 flex items-center gap-4',
      isActive && 'streak-glow border-orange-500/30'
    )}>
      <div className="text-4xl">{isActive ? '🔥' : '💤'}</div>
      <div>
        <p className="text-3xl font-black">{current}<span className="text-lg text-muted font-normal ml-1">day{current !== 1 ? 's' : ''}</span></p>
        <p className="text-xs text-muted">Current streak</p>
        {longest > 0 && (
          <p className="text-xs text-muted/60 mt-0.5">Best: {longest} days</p>
        )}
      </div>
    </div>
  )
}

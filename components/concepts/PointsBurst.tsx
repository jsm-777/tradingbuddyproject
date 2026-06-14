'use client'
import { useGamificationStore } from '@/stores/gamification'

export function PointsBurst() {
  const bursts = useGamificationStore(s => s.bursts)

  return (
    <>
      {bursts.map(b => (
        <div
          key={b.id}
          className="fixed pointer-events-none z-50 font-black text-accent-green text-xl xp-burst"
          style={{ left: b.x, top: b.y }}
        >
          +{b.points} XP
        </div>
      ))}
    </>
  )
}

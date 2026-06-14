import { ConceptWithProgress, UserStats } from '@/types'

export const LEVEL1_MAX_POINTS = 150
export const LEVEL2_MAX_POINTS = 150

export function getLevelProgress(concepts: ConceptWithProgress[], levelId: number) {
  const levelConcepts = concepts.filter(c => c.level_id === levelId)
  const earned = levelConcepts.reduce((sum, c) => sum + c.total_points_earned, 0)
  const max = levelConcepts.length * 30
  return { earned, max, pct: max > 0 ? Math.round((earned / max) * 100) : 0 }
}

export function isLevelUnlocked(stats: UserStats, levelId: number): boolean {
  if (levelId === 1) return true
  if (levelId === 2) return stats.level1_complete
  return false
}

export function getXPColor(pct: number): string {
  if (pct >= 100) return '#00ff87'
  if (pct >= 60) return '#4f8ef7'
  if (pct >= 30) return '#a855f7'
  return '#ffd700'
}

export function getLevelLabel(levelId: number): string {
  const labels: Record<number, string> = {
    1: 'Market Structure',
    2: 'Candle Patterns',
  }
  return labels[levelId] ?? `Level ${levelId}`
}

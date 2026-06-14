import { differenceInCalendarDays, parseISO } from 'date-fns'

export function computeStreak(dates: string[]): { current: number; longest: number } {
  if (!dates.length) return { current: 0, longest: 0 }

  const sorted = [...dates]
    .map(d => parseISO(d))
    .sort((a, b) => b.getTime() - a.getTime()) // descending

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  let current = 0
  let longest = 0
  let streak = 1

  // Check if the most recent entry is today or yesterday
  const daysDiff = differenceInCalendarDays(today, sorted[0])
  if (daysDiff > 1) {
    current = 0
  } else {
    current = 1
    for (let i = 1; i < sorted.length; i++) {
      const diff = differenceInCalendarDays(sorted[i - 1], sorted[i])
      if (diff === 1) {
        current++
      } else {
        break
      }
    }
  }

  // Compute longest streak
  streak = 1
  for (let i = 1; i < sorted.length; i++) {
    const diff = differenceInCalendarDays(sorted[i - 1], sorted[i])
    if (diff === 1) {
      streak++
      longest = Math.max(longest, streak)
    } else {
      streak = 1
    }
  }
  longest = Math.max(longest, current)

  return { current, longest }
}

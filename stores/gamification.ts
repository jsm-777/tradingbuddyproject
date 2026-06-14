'use client'
import { create } from 'zustand'

interface XPBurst {
  id: string
  points: number
  x: number
  y: number
}

interface GamificationStore {
  totalPoints: number
  bursts: XPBurst[]
  setTotalPoints: (pts: number) => void
  addBurst: (points: number, x: number, y: number) => void
  removeBurst: (id: string) => void
}

export const useGamificationStore = create<GamificationStore>((set) => ({
  totalPoints: 0,
  bursts: [],
  setTotalPoints: (pts) => set({ totalPoints: pts }),
  addBurst: (points, x, y) => {
    const id = Math.random().toString(36).slice(2)
    set((s) => ({ bursts: [...s.bursts, { id, points, x, y }] }))
    setTimeout(() => {
      set((s) => ({ bursts: s.bursts.filter(b => b.id !== id) }))
    }, 900)
  },
  removeBurst: (id) => set((s) => ({ bursts: s.bursts.filter(b => b.id !== id) })),
}))

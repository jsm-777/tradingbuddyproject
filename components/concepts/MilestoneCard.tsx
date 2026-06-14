'use client'
import { useState, useRef } from 'react'
import { Milestone, ConceptProgress } from '@/types'
import { Button } from '@/components/ui/button'
import { CheckCircle, Lock, ImageIcon } from 'lucide-react'
import { useGamificationStore } from '@/stores/gamification'
import { cn } from '@/lib/utils'

interface MilestoneCardProps {
  milestone: Milestone
  progress: ConceptProgress | undefined
  conceptSlug: string
  conceptId: string
  locked?: boolean
  onComplete: (milestoneId: string, points: number) => void
}

export function MilestoneCard({ milestone, progress, conceptSlug, conceptId, locked, onComplete }: MilestoneCardProps) {
  const [text, setText] = useState(progress?.response_text ?? '')
  const [imgUrl, setImgUrl] = useState(progress?.image_url ?? '')
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(progress?.completed ?? false)
  const fileRef = useRef<HTMLInputElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const addBurst = useGamificationStore(s => s.addBurst)

  const isComplete = done
  const isLocked = locked && !isComplete

  async function handleSubmit() {
    if (isLocked || submitting) return
    setSubmitting(true)
    try {
      const res = await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conceptId,
          milestoneId: milestone.id,
          responseText: text,
          imageUrl: imgUrl,
          points: milestone.points,
        }),
      })
      if (res.ok) {
        setDone(true)
        onComplete(milestone.id, milestone.points)
        if (cardRef.current) {
          const rect = cardRef.current.getBoundingClientRect()
          addBurst(milestone.points, rect.left + rect.width / 2 - 20, rect.top - 10)
        }
      }
    } finally {
      setSubmitting(false)
    }
  }

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const form = new FormData()
    form.append('file', file)
    form.append('slug', conceptSlug)
    form.append('milestoneId', milestone.id)
    const res = await fetch('/api/upload', { method: 'POST', body: form })
    if (res.ok) {
      const { url } = await res.json()
      setImgUrl(url)
    }
  }

  return (
    <div
      ref={cardRef}
      className={cn(
        'card p-5 transition-all duration-300',
        isComplete && 'border-accent-green/40 bg-accent-green/5',
        isLocked && 'opacity-50'
      )}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          {isLocked ? (
            <Lock className="w-5 h-5 text-muted shrink-0 mt-0.5" />
          ) : isComplete ? (
            <CheckCircle className="w-5 h-5 text-accent-green shrink-0 mt-0.5" />
          ) : (
            <div className="w-5 h-5 rounded-full border-2 border-muted shrink-0 mt-0.5" />
          )}
          <div>
            <p className="font-semibold text-sm">{milestone.label}</p>
            <p className="text-xs text-muted mt-0.5">{milestone.prompt}</p>
          </div>
        </div>
        <span className={cn(
          'text-xs font-bold px-2 py-1 rounded-lg shrink-0',
          isComplete ? 'bg-accent-green/20 text-accent-green' : 'bg-card-border text-muted'
        )}>
          {milestone.points} pts
        </span>
      </div>

      {!isLocked && !isComplete && (
        <div className="mt-3 space-y-3">
          {milestone.type === 'text' ? (
            <textarea
              value={text}
              onChange={e => setText(e.target.value)}
              placeholder="Write your answer here..."
              rows={4}
              className="w-full bg-[#0f0f13] border border-card-border rounded-xl p-3 text-sm text-foreground placeholder:text-muted resize-none focus:outline-none focus:border-accent-green/50 transition-colors"
            />
          ) : (
            <div>
              {imgUrl ? (
                <div className="relative group">
                  <img src={imgUrl} alt="chart" className="w-full rounded-xl max-h-64 object-cover" />
                  <button
                    onClick={() => { setImgUrl(''); if (fileRef.current) fileRef.current.value = '' }}
                    className="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    Replace
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => fileRef.current?.click()}
                  className="w-full border-2 border-dashed border-card-border rounded-xl p-8 flex flex-col items-center gap-2 hover:border-accent-blue/50 transition-colors"
                >
                  <ImageIcon className="w-8 h-8 text-muted" />
                  <span className="text-sm text-muted">Click to upload chart screenshot</span>
                  <span className="text-xs text-muted/60">PNG, JPG up to 10MB</span>
                </button>
              )}
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
            </div>
          )}
          <Button
            variant="primary"
            size="sm"
            onClick={handleSubmit}
            disabled={submitting || (milestone.type === 'text' ? text.trim().length < 10 : !imgUrl)}
          >
            {submitting ? 'Saving...' : `Submit (+${milestone.points} pts)`}
          </Button>
        </div>
      )}

      {isComplete && (
        <div className="mt-3">
          {milestone.type === 'text' && text && (
            <p className="text-sm text-muted/80 italic line-clamp-3">{text}</p>
          )}
          {milestone.type === 'image' && imgUrl && (
            <img src={imgUrl} alt="chart" className="w-full rounded-xl max-h-48 object-cover opacity-70" />
          )}
        </div>
      )}
    </div>
  )
}

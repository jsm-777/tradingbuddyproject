'use client'
import { useState, useCallback, useEffect } from 'react'
import { JournalEntry } from '@/types'
import { format, parseISO } from 'date-fns'
import { CheckCircle, ChevronDown, ChevronUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

interface Props {
  initialEntry: JournalEntry | null
  today: string
  concepts: { id: string; slug: string; title: string; level_id: number }[]
  recentEntries: { entry_date: string; what_clicked: string | null }[]
}

export function JournalEditorClient({ initialEntry, today, concepts, recentEntries }: Props) {
  const [whatClicked, setWhatClicked] = useState(initialEntry?.what_clicked ?? '')
  const [questions, setQuestions] = useState(initialEntry?.questions ?? '')
  const [insights, setInsights] = useState(initialEntry?.insights ?? '')
  const [studiedConcepts, setStudiedConcepts] = useState<string[]>(initialEntry?.concepts_studied ?? [])
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [showHistory, setShowHistory] = useState(false)

  const save = useCallback(async (data: {
    whatClicked: string; questions: string; insights: string; studiedConcepts: string[]
  }) => {
    setSaving(true)
    setSaved(false)
    try {
      await fetch('/api/journal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          entry_date: today,
          what_clicked: data.whatClicked || null,
          questions: data.questions || null,
          insights: data.insights || null,
          concepts_studied: data.studiedConcepts,
        }),
      })
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    } finally {
      setSaving(false)
    }
  }, [today])

  // Debounced auto-save
  useEffect(() => {
    const t = setTimeout(() => {
      if (whatClicked || questions || insights) {
        save({ whatClicked, questions, insights, studiedConcepts })
      }
    }, 800)
    return () => clearTimeout(t)
  }, [whatClicked, questions, insights, studiedConcepts, save])

  function toggleConcept(slug: string) {
    const next = studiedConcepts.includes(slug)
      ? studiedConcepts.filter(s => s !== slug)
      : [...studiedConcepts, slug]
    setStudiedConcepts(next)
  }

  const hasContent = !!(whatClicked || questions || insights)

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-black">Today&apos;s Journal</h1>
          <p className="text-muted text-sm mt-1">{format(parseISO(today), 'EEEE, MMMM d, yyyy')}</p>
        </div>
        <div className="flex items-center gap-2">
          {saving && <span className="text-xs text-muted">Saving...</span>}
          {saved && (
            <span className="flex items-center gap-1 text-xs text-accent-green">
              <CheckCircle className="w-3 h-3" /> Saved
            </span>
          )}
        </div>
      </div>

      {/* What clicked */}
      <div className="card p-5 space-y-2">
        <label className="text-sm font-bold text-accent-green">✨ What clicked today?</label>
        <p className="text-xs text-muted">What concept or idea finally made sense?</p>
        <textarea
          value={whatClicked}
          onChange={e => setWhatClicked(e.target.value)}
          placeholder="Today I understood that supply shelves work because..."
          rows={4}
          className="w-full bg-transparent border-none outline-none text-sm text-foreground placeholder:text-muted resize-none mt-2"
        />
      </div>

      {/* Questions */}
      <div className="card p-5 space-y-2">
        <label className="text-sm font-bold text-accent-blue">❓ Questions / Confusion</label>
        <p className="text-xs text-muted">What are you still unclear about?</p>
        <textarea
          value={questions}
          onChange={e => setQuestions(e.target.value)}
          placeholder="I'm still confused about how to tell the difference between..."
          rows={3}
          className="w-full bg-transparent border-none outline-none text-sm text-foreground placeholder:text-muted resize-none mt-2"
        />
      </div>

      {/* Insights */}
      <div className="card p-5 space-y-2">
        <label className="text-sm font-bold text-accent-gold">💡 Big Insights</label>
        <p className="text-xs text-muted">Any paradigm shifts or realizations?</p>
        <textarea
          value={insights}
          onChange={e => setInsights(e.target.value)}
          placeholder="I realized that smart money isn't random — it's..."
          rows={3}
          className="w-full bg-transparent border-none outline-none text-sm text-foreground placeholder:text-muted resize-none mt-2"
        />
      </div>

      {/* Concepts studied */}
      <div className="card p-5 space-y-3">
        <label className="text-sm font-bold text-muted">📚 Concepts Studied Today</label>
        <div className="flex flex-wrap gap-2">
          {concepts.map(c => (
            <button
              key={c.slug}
              onClick={() => toggleConcept(c.slug)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                studiedConcepts.includes(c.slug)
                  ? 'border-accent-green/60 bg-accent-green/10 text-accent-green'
                  : 'border-card-border text-muted hover:border-[#3a3a4a]'
              }`}
            >
              {c.title}
            </button>
          ))}
        </div>
      </div>

      {/* Manual save */}
      <Button
        variant="primary"
        size="lg"
        className="w-full"
        onClick={() => save({ whatClicked, questions, insights, studiedConcepts })}
        disabled={saving || !hasContent}
      >
        {saving ? 'Saving...' : saved ? '✓ Saved!' : 'Save Entry'}
      </Button>

      {/* Recent entries */}
      {recentEntries.length > 1 && (
        <div>
          <button
            onClick={() => setShowHistory(!showHistory)}
            className="flex items-center gap-2 text-xs text-muted hover:text-foreground transition-colors"
          >
            {showHistory ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            Recent entries ({recentEntries.length - 1})
          </button>
          {showHistory && (
            <div className="mt-3 space-y-2">
              {recentEntries.slice(1).map(e => (
                <Link
                  key={e.entry_date}
                  href={`/journal/${e.entry_date}`}
                  className="card p-3 block hover:border-[#3a3a4a] transition-colors"
                >
                  <p className="text-xs text-muted">{format(parseISO(e.entry_date), 'MMM d, yyyy')}</p>
                  {e.what_clicked && (
                    <p className="text-sm mt-0.5 line-clamp-1 text-foreground/70">{e.what_clicked}</p>
                  )}
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

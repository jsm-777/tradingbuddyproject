'use client'
import { useState } from 'react'
import { LessonLearned } from '@/types'
import { format, parseISO } from 'date-fns'
import { Plus, X, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'market-mechanics', label: '⚙️ Market Mechanics' },
  { id: 'price-action', label: '📊 Price Action' },
  { id: 'psychology', label: '🧠 Psychology' },
  { id: 'technical', label: '📐 Technical' },
]

interface Props {
  lessons: LessonLearned[]
  concepts: { id: string; slug: string; title: string }[]
}

export function LessonsClient({ lessons: initial, concepts }: Props) {
  const [lessons, setLessons] = useState(initial)
  const [activeCategory, setActiveCategory] = useState('all')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({
    realization: '', trading_impact: '', category: 'market-mechanics', confidence: 3, linked_concepts: [] as string[]
  })
  const [submitting, setSubmitting] = useState(false)

  const filtered = activeCategory === 'all'
    ? lessons
    : lessons.filter(l => l.category === activeCategory)

  function toggleConcept(slug: string) {
    setForm(f => ({
      ...f,
      linked_concepts: f.linked_concepts.includes(slug)
        ? f.linked_concepts.filter(s => s !== slug)
        : [...f.linked_concepts, slug]
    }))
  }

  async function handleSubmit() {
    if (!form.realization.trim()) return
    setSubmitting(true)
    try {
      const res = await fetch('/api/lessons', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        const lesson = await res.json()
        setLessons(prev => [lesson, ...prev])
        setShowForm(false)
        setForm({ realization: '', trading_impact: '', category: 'market-mechanics', confidence: 3, linked_concepts: [] })
      }
    } finally {
      setSubmitting(false)
    }
  }

  const categoryColors: Record<string, string> = {
    'market-mechanics': 'text-accent-blue bg-accent-blue/10 border-accent-blue/30',
    'price-action': 'text-accent-green bg-accent-green/10 border-accent-green/30',
    'psychology': 'text-accent-purple bg-accent-purple/10 border-accent-purple/30',
    'technical': 'text-accent-gold bg-accent-gold/10 border-yellow-500/30',
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black">Lessons Learned</h1>
          <p className="text-muted text-sm mt-1">{lessons.length} insights captured</p>
        </div>
        <Button variant="primary" size="sm" onClick={() => setShowForm(true)}>
          <Plus className="w-4 h-4" /> Add Lesson
        </Button>
      </div>

      {/* Category filter */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`shrink-0 text-xs px-3 py-1.5 rounded-full border transition-all ${
              activeCategory === cat.id
                ? 'border-foreground/30 bg-foreground/10 text-foreground'
                : 'border-card-border text-muted hover:border-[#3a3a4a]'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Lessons list */}
      {filtered.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-4xl mb-3">💡</p>
          <p className="text-muted text-sm">No lessons yet in this category</p>
          <Button variant="secondary" size="sm" className="mt-4" onClick={() => setShowForm(true)}>
            Add your first insight
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map(lesson => (
            <div key={lesson.id} className="card p-5 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <p className="font-semibold text-sm leading-relaxed">{lesson.realization}</p>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full border shrink-0 ${categoryColors[lesson.category] ?? ''}`}>
                  {lesson.category.replace('-', ' ')}
                </span>
              </div>
              {lesson.trading_impact && (
                <p className="text-xs text-muted/80 italic border-l-2 border-card-border pl-3">{lesson.trading_impact}</p>
              )}
              <div className="flex items-center justify-between">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      className={`w-3 h-3 ${i < lesson.confidence ? 'text-accent-gold fill-accent-gold' : 'text-muted'}`}
                    />
                  ))}
                </div>
                <p className="text-xs text-muted">{format(parseISO(lesson.learned_at), 'MMM d, yyyy')}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Lesson Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-end md:items-center justify-center p-4">
          <div className="bg-card border border-card-border rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 space-y-5 animate-scale-in">
            <div className="flex items-center justify-between">
              <h2 className="font-black text-lg">Add a Lesson</h2>
              <button onClick={() => setShowForm(false)} className="text-muted hover:text-foreground transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-accent-green uppercase tracking-wider">Realization *</label>
              <textarea
                value={form.realization}
                onChange={e => setForm(f => ({ ...f, realization: e.target.value }))}
                placeholder="What did you realize or understand differently?"
                rows={3}
                className="w-full bg-[#0f0f13] border border-card-border rounded-xl p-3 text-sm text-foreground placeholder:text-muted resize-none focus:outline-none focus:border-accent-green/50"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-muted uppercase tracking-wider">Trading Impact</label>
              <textarea
                value={form.trading_impact}
                onChange={e => setForm(f => ({ ...f, trading_impact: e.target.value }))}
                placeholder="How does this change how you trade or think?"
                rows={2}
                className="w-full bg-[#0f0f13] border border-card-border rounded-xl p-3 text-sm text-foreground placeholder:text-muted resize-none focus:outline-none focus:border-accent-green/50"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted uppercase tracking-wider">Category</label>
                <select
                  value={form.category}
                  onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                  className="w-full bg-[#0f0f13] border border-card-border rounded-xl p-2.5 text-sm text-foreground focus:outline-none"
                >
                  <option value="market-mechanics">Market Mechanics</option>
                  <option value="price-action">Price Action</option>
                  <option value="psychology">Psychology</option>
                  <option value="technical">Technical</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted uppercase tracking-wider">Confidence</label>
                <div className="flex gap-1 pt-2">
                  {[1, 2, 3, 4, 5].map(n => (
                    <button key={n} onClick={() => setForm(f => ({ ...f, confidence: n }))}>
                      <Star className={`w-5 h-5 transition-colors ${n <= form.confidence ? 'text-accent-gold fill-accent-gold' : 'text-muted'}`} />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-muted uppercase tracking-wider">Related Concepts</label>
              <div className="flex flex-wrap gap-2">
                {concepts.map(c => (
                  <button
                    key={c.slug}
                    onClick={() => toggleConcept(c.slug)}
                    className={`text-xs px-2.5 py-1 rounded-full border transition-all ${
                      form.linked_concepts.includes(c.slug)
                        ? 'border-accent-green/60 bg-accent-green/10 text-accent-green'
                        : 'border-card-border text-muted hover:border-[#3a3a4a]'
                    }`}
                  >
                    {c.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="secondary" className="flex-1" onClick={() => setShowForm(false)}>Cancel</Button>
              <Button variant="primary" className="flex-1" onClick={handleSubmit} disabled={submitting || !form.realization.trim()}>
                {submitting ? 'Saving...' : 'Save Lesson'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

'use client'
import { useState } from 'react'
import { Concept } from '@/types'
import { Lock } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface Props {
  concepts: Concept[]
  adminPassword: string
}

export function AdminClient({ concepts, adminPassword }: Props) {
  const [password, setPassword] = useState('')
  const [authed, setAuthed] = useState(false)
  const [error, setError] = useState('')

  if (!authed) {
    return (
      <div className="max-w-sm mx-auto px-4 py-20 space-y-6">
        <div className="text-center">
          <Lock className="w-10 h-10 text-muted mx-auto mb-3" />
          <h1 className="text-xl font-black">Admin Access</h1>
          <p className="text-muted text-sm mt-1">Enter password to manage content</p>
        </div>
        <div className="card p-5 space-y-4">
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && checkPassword()}
            placeholder="Password"
            className="w-full bg-[#0f0f13] border border-card-border rounded-xl p-3 text-sm focus:outline-none focus:border-accent-green/50 text-foreground"
          />
          {error && <p className="text-red-400 text-xs">{error}</p>}
          <Button variant="primary" className="w-full" onClick={checkPassword}>Unlock</Button>
        </div>
      </div>
    )
  }

  function checkPassword() {
    if (password === adminPassword) {
      setAuthed(true)
    } else {
      setError('Wrong password')
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-black">Admin</h1>
        <p className="text-muted text-sm mt-1">Manage concepts and content</p>
      </div>

      <div className="space-y-4">
        <h2 className="font-bold text-sm text-muted uppercase tracking-wider">All Concepts ({concepts.length})</h2>
        {concepts.map(c => (
          <div key={c.id} className="card p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-bold text-sm">{c.title}</p>
                <p className="text-xs text-muted mt-0.5">
                  Level {c.level_id} · {c.slug} · {c.milestones.length} milestones
                </p>
              </div>
              <span className="text-xs px-2 py-0.5 rounded-full bg-card-border text-muted">
                {c.milestones.reduce((s, m) => s + m.points, 0)} pts
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="card p-5 border-yellow-500/30 bg-yellow-500/5">
        <p className="text-sm font-bold text-yellow-400 mb-2">💡 Add New Concepts</p>
        <p className="text-xs text-muted">
          To add new concepts or levels, run the SQL insert statements directly in your Supabase dashboard under SQL Editor.
          Use the pattern from <code className="text-accent-green">002_seed_concepts.sql</code>.
        </p>
      </div>
    </div>
  )
}

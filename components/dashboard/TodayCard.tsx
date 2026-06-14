import Link from 'next/link'
import { JournalEntry } from '@/types'
import { BookOpen, CheckCircle } from 'lucide-react'
import { format } from 'date-fns'

interface TodayCardProps {
  entry: JournalEntry | null
}

export function TodayCard({ entry }: TodayCardProps) {
  const done = !!entry

  return (
    <Link href="/journal">
      <div className={`card p-5 cursor-pointer hover:border-[#3a3a4a] transition-all group ${
        done ? 'border-accent-green/40 bg-accent-green/5' : ''
      }`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {done ? (
              <CheckCircle className="w-6 h-6 text-accent-green" />
            ) : (
              <BookOpen className="w-6 h-6 text-accent-blue" />
            )}
            <div>
              <p className="font-semibold text-sm">{done ? "Today's entry done ✓" : "Log today's learning"}</p>
              <p className="text-xs text-muted">{format(new Date(), 'EEEE, MMMM d')}</p>
            </div>
          </div>
          <span className="text-muted group-hover:text-foreground transition-colors text-lg">→</span>
        </div>
        {done && entry.what_clicked && (
          <p className="text-xs text-muted/80 mt-3 line-clamp-2 italic">"{entry.what_clicked}"</p>
        )}
      </div>
    </Link>
  )
}

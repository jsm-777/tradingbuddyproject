'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, BookOpen, TrendingUp, Lightbulb, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'

const nav = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/concepts', label: 'Progress', icon: TrendingUp },
  { href: '/journal', label: 'Journal', icon: BookOpen },
  { href: '/lessons', label: 'Lessons', icon: Lightbulb },
]

export function Sidebar() {
  const path = usePathname()

  return (
    <aside className="hidden md:flex flex-col w-60 min-h-screen bg-card border-r border-card-border px-4 py-6 shrink-0">
      <div className="mb-8 px-2">
        <h1 className="text-lg font-black text-accent-green">📈 Jasmin&apos;s</h1>
        <p className="text-xs text-muted">Trading Journal</p>
      </div>

      <nav className="flex flex-col gap-1 flex-1">
        {nav.map(({ href, label, icon: Icon }) => {
          const active = href === '/' ? path === '/' : path.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all',
                active
                  ? 'bg-accent-green/10 text-accent-green'
                  : 'text-muted hover:text-foreground hover:bg-card-border'
              )}
            >
              <Icon className="w-4 h-4" />
              {label}
            </Link>
          )
        })}
      </nav>

      <Link
        href="/admin"
        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs text-muted hover:text-foreground hover:bg-card-border transition-all"
      >
        <Settings className="w-4 h-4" />
        Admin
      </Link>
    </aside>
  )
}

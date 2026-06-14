import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Sidebar } from '@/components/layout/Sidebar'
import { MobileNav } from '@/components/layout/MobileNav'
import { PointsBurst } from '@/components/concepts/PointsBurst'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: "Jasmin's Trading Journal",
  description: 'Gamified trading education & journal',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased bg-background text-foreground`}>
        <div className="flex min-h-screen">
          <Sidebar />
          <main className="flex-1 pb-20 md:pb-0">
            {children}
          </main>
        </div>
        <MobileNav />
        <PointsBurst />
      </body>
    </html>
  )
}

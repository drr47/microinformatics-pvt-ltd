'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import { useTheme } from '@/context/ThemeContext'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Courses', href: '/courses' },
  { name: 'Genomics', href: '/genomics' },
  { name: 'AI & ML', href: '/ai-ml' },
  { name: 'AI Center', href: '/ai-center' },
  { name: 'About', href: '/about' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
]

const dropdownItems = [
  { name: 'Student Portal', href: '/portal' },
  { name: 'Login', href: '/login' },
  { name: 'Apply for Internship', href: '/courses#internship' },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // the student portal has its own header
  if (pathname?.startsWith('/portal')) return null

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled || mobileMenuOpen
          ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl shadow-lg border-b border-slate-200/50 dark:border-slate-800/50'
          : 'bg-transparent'
      )}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex h-16 lg:h-20 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-3" aria-label="Microinformatics Home">
              <img src="/microinformatics_cover.jpg" alt="Microinformatics" className="h-9 w-9 rounded-full object-cover border-2 border-emerald-500" />
              <span className="text-xl font-bold text-slate-900 dark:text-white hidden sm:block">
                Microinformatics
              </span>
            </Link>
            <div className="hidden xl:flex items-center gap-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    'px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 relative',
                    pathname === item.href
                      ? 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 dark:text-emerald-400'
                      : 'text-slate-600 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  )}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={toggleTheme} className="rounded-xl" aria-label="Toggle dark mode">
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
            <div className="hidden xl:flex items-center gap-2">
              <Button variant="outline" size="sm" asChild className="rounded-xl">
                <Link href="/login">Login</Link>
              </Button>
              <Button size="sm" asChild className="rounded-xl bg-emerald-600 hover:bg-emerald-700">
                <Link href="/courses#apply">Apply</Link>
              </Button>
            </div>
            <button
              className="xl:hidden p-2 -mr-2 text-slate-700 dark:text-slate-200"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
        {/* Mobile / tablet menu, shown below xl */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-slate-200 dark:border-slate-800 py-4 space-y-1 max-h-[calc(100svh-4rem)] overflow-y-auto">
            {[...navigation, ...dropdownItems.filter((d) => d.href !== '/login')].map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  'block px-3 py-2.5 rounded-xl text-base font-medium',
                  pathname === item.href
                    ? 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 dark:text-emerald-400'
                    : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                )}
              >
                {item.name}
              </Link>
            ))}
            <div className="grid grid-cols-2 gap-3 pt-3">
              <Button variant="outline" size="sm" asChild><Link href="/login" onClick={() => setMobileMenuOpen(false)}>Login</Link></Button>
              <Button size="sm" asChild><Link href="/courses#apply" onClick={() => setMobileMenuOpen(false)}>Apply</Link></Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

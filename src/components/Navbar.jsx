import { useEffect, useRef, useState } from 'react'
import { PROFILE } from '../data/portfolio'

const NAV_ITEMS = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'research', label: 'Research' },
  { id: 'awards', label: 'Competitions' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const updateActive = () => {
      if (window.scrollY < 140) {
        setActive('')
        return
      }

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48
      if (nearBottom) {
        setActive('contact')
        return
      }

      let current = ''
      for (const { id } of NAV_ITEMS) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.getBoundingClientRect().top <= 160) {
          current = id
        }
      }
      setActive(current)
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return
      setMenuOpen(false)
      menuButtonRef.current?.focus()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  return (
    <header
      className={`sticky top-0 z-50 bg-canvas transition-colors duration-200 ${
        scrolled ? 'border-b border-rule' : 'border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="shell h-16 flex items-center justify-between gap-4"
      >
        <a
          href="#top"
          className="min-h-[44px] inline-flex items-center text-ink hover:text-accent transition-colors shrink-0"
        >
          <span className="font-display font-semibold text-lg sm:text-xl tracking-[-0.02em] leading-none whitespace-nowrap">
            {PROFILE.name}
          </span>
        </a>

        <div className="hidden md:flex items-center gap-4 lg:gap-6">
          {NAV_ITEMS.map(({ id, label }) => {
            const isActive = active === id
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`min-h-[44px] inline-flex items-center text-sm whitespace-nowrap transition-colors px-1 ${
                  isActive
                    ? 'text-ink font-semibold underline underline-offset-8 decoration-accent decoration-2'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {label}
              </a>
            )
          })}

          <a
            href={PROFILE.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn ml-1 shrink-0"
          >
            CV PDF
          </a>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className="md:hidden min-h-[44px] px-3 -mr-2 border border-control-border text-ink hover:border-ink active:bg-surface inline-flex items-center gap-2 transition-colors"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
        >
          <span className="text-sm font-medium">
            {menuOpen ? 'Close' : 'Menu'}
          </span>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            aria-hidden="true"
          >
            {menuOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M4 8h16M4 16h16" />
            )}
          </svg>
        </button>
      </nav>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto bg-canvas border-y border-ink px-5 sm:px-8 pt-2 pb-5 flex flex-col"
        >
          {NAV_ITEMS.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setMenuOpen(false)}
              className={`min-h-[52px] flex items-center font-display text-xl tracking-[-0.02em] border-b border-rule ${
                active === id ? 'text-accent font-semibold' : 'text-ink'
              }`}
            >
              {label}
            </a>
          ))}
          <div className="mt-3 grid grid-cols-2 gap-3">
            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="btn"
            >
              General CV
            </a>
            <a
              href={PROFILE.researchCvUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="btn"
            >
              Research CV
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

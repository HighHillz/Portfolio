import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { githubUrl, navItems } from '../data/profile'
import { useActiveSection } from '../hooks/useActiveSection'
import { Brand } from './Brand'
import { Container } from './Container'
import { GithubIcon } from './SocialIcon'

const sectionIds = navItems.map((item) => item.id)

export function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sectionIds)

  // Close the mobile menu on Escape or when the viewport grows to desktop width.
  useEffect(() => {
    if (!open) return
    const desktop = window.matchMedia('(min-width: 768px)')
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onResize = () => desktop.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onResize)
    }
  }, [open])

  const linkClass = (id: string) =>
    `transition-colors hover:text-fg ${active === id ? 'text-fg' : 'text-muted'}`

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        <Brand />

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={linkClass(item.id)}
                  aria-current={active === item.id ? 'location' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
              className="rounded-md p-2 text-muted transition-colors hover:bg-surface hover:text-fg"
            >
              <GithubIcon size={18} />
            </a>
          )}
          <button
            type="button"
            className="rounded-md p-2 text-muted transition-colors hover:bg-surface hover:text-fg md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </Container>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-line md:hidden">
          <Container>
            <ul className="flex flex-col py-3">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className={`block py-3 font-mono text-sm ${linkClass(item.id)}`}
                    aria-current={active === item.id ? 'location' : undefined}
                  >
                    <span className="mr-3 text-accent" aria-hidden="true">
                      &gt;
                    </span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </nav>
      )}
    </header>
  )
}

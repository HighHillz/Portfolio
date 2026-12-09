import { profile, socialLinks } from '../data/profile'
import { Brand } from './Brand'
import { Container } from './Container'
import { SocialIcon } from './SocialIcon'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2">
          <Brand />
          <p className="text-sm text-muted">
            &copy; {year} {profile.name}. All rights reserved.
          </p>
        </div>

        <div className="flex flex-col gap-4 md:items-end">
          {socialLinks.length > 0 && (
            <ul className="flex items-center gap-1" aria-label="Social links">
              {socialLinks.map((link) => (
                <li key={link.platform}>
                  <a
                    href={link.href}
                    {...(link.platform !== 'email' && { target: '_blank', rel: 'noreferrer' })}
                    aria-label={link.label}
                    className="block rounded-md p-2 text-muted transition-colors hover:bg-surface hover:text-accent"
                  >
                    <SocialIcon platform={link.platform} />
                  </a>
                </li>
              ))}
            </ul>
          )}
          <p className="font-mono text-xs text-muted">Built with React &amp; TypeScript</p>
        </div>
      </Container>
    </footer>
  )
}

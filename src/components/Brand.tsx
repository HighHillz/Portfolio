import { profile } from '../data/profile'

export function Brand() {
  return (
    <a
      href="#home"
      className="font-mono text-lg font-semibold tracking-tight text-fg transition-colors hover:text-accent"
      aria-label={`${profile.name}, back to top`}
    >
      {profile.brand}
      <span className="text-accent">.</span>
    </a>
  )
}

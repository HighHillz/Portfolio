import { ArrowRight } from 'lucide-react'
import { Container } from '../components/Container'
import { GithubIcon } from '../components/SocialIcon'
import { githubUrl, profile } from '../data/profile'

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-heading" className="relative overflow-hidden">
      {/* Faint engineering grid, faded out towards the edges. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--color-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-line)_1px,transparent_1px)] bg-size-[56px_56px] opacity-40 mask-[radial-gradient(ellipse_70%_60%_at_30%_40%,black,transparent)]"
      />

      <Container className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-center py-24 md:py-32">
        <p className="font-mono text-sm text-accent sm:text-base">
          <span className="text-muted" aria-hidden="true">
            &gt;{' '}
          </span>
          Hello, world.
          <span
            aria-hidden="true"
            className="ml-1 inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-accent motion-safe:animate-blink"
          />
        </p>

        <h1
          id="hero-heading"
          className="mt-6 text-5xl font-semibold tracking-tight text-fg sm:text-7xl lg:text-8xl"
        >
          I&apos;m {profile.name}
          <span className="text-accent">.</span>
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
          {profile.description}
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-medium text-bg transition-opacity hover:opacity-90"
          >
            Explore my work
            <ArrowRight
              size={16}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-0.5"
            />
          </a>
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-line px-5 py-3 text-sm font-medium text-fg transition-colors hover:border-muted hover:bg-surface"
            >
              <GithubIcon size={16} />
              GitHub
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </div>

        <dl className="mt-16 flex flex-wrap items-baseline gap-x-3 gap-y-2 border-t border-line pt-6 font-mono text-xs text-muted sm:text-sm">
          <dt className="text-accent">interests:</dt>
          {profile.interests.map((interest, i) => (
            <dd key={interest}>
              {interest.toLowerCase()}
              {i < profile.interests.length - 1 && (
                <span className="ml-3 text-line" aria-hidden="true">
                  /
                </span>
              )}
            </dd>
          ))}
        </dl>
      </Container>
    </section>
  )
}

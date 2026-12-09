import { Container } from '../components/Container'

interface PlaceholderSectionProps {
  id: string
  index: string
  title: string
  /** What this section will contain once it is built. */
  plannedContent: string
}

/** Temporary section shell. Replaced with real content in Phase 2. */
export function PlaceholderSection({ id, index, title, plannedContent }: PlaceholderSectionProps) {
  const headingId = `${id}-heading`

  return (
    <section id={id} aria-labelledby={headingId} className="border-t border-line">
      <Container className="grid gap-8 py-24 md:grid-cols-[200px_1fr] md:py-32">
        <p className="font-mono text-sm text-muted">
          <span className="text-accent">{index}</span> / {id}
        </p>

        <div>
          <h2 id={headingId} className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
            {title}
          </h2>
          <div className="mt-8 rounded-lg border border-dashed border-line bg-surface/40 p-6">
            <p className="font-mono text-xs uppercase tracking-wider text-accent">
              Status: in progress
            </p>
            <p className="mt-3 text-muted">{plannedContent}</p>
          </div>
        </div>
      </Container>
    </section>
  )
}

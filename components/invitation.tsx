import { Reveal } from '@/components/reveal'
import { Flourish } from '@/components/flourish'

export function Invitation() {
  return (
    <section id="invitation" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-2xl text-center">
        <Reveal>
          <Flourish className="mb-8" />
        </Reveal>

        <Reveal delay={100}>
          <p className="mb-6 text-xs uppercase tracking-[0.35em] text-[color:var(--gold)]">
            An Invitation
          </p>
        </Reveal>

        <Reveal delay={150}>
          <h2 className="font-serif text-3xl font-light leading-tight text-balance sm:text-4xl">
            Together with our families
          </h2>
        </Reveal>

        <Reveal delay={250}>
          <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            We warmly invite you to celebrate our engagement. Your presence will
            make our special day even more meaningful.
          </p>
        </Reveal>

        <Reveal delay={350}>
          <Flourish className="mt-10" />
        </Reveal>
      </div>
    </section>
  )
}

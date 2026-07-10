import { MapPin, Navigation } from 'lucide-react'
import { Reveal } from '@/components/reveal'

// Replace this placeholder with your actual Google Maps link.
const GOOGLE_MAPS_URL = 'https://maps.google.com/?q=Divine+Garden'

export function Location() {
  return (
    <section className="relative px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-2xl">
        <Reveal>
          <div className="glass shadow-luxe flex flex-col items-center rounded-[2rem] px-8 py-12 text-center">
            <span className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[color:var(--gold)]/12 text-[color:var(--gold)] ring-1 ring-[color:var(--gold)]/25">
              <MapPin className="h-7 w-7" strokeWidth={1.5} />
            </span>

            <p className="mb-2 text-xs uppercase tracking-[0.35em] text-[color:var(--gold)]">
              Location
            </p>
            <h2 className="font-serif text-3xl font-light sm:text-4xl">
              Divine Garden
            </h2>
            <p className="mt-3 max-w-md text-pretty text-muted-foreground">
              We would be honored to welcome you. Tap below for directions to the
              venue.
            </p>

            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center gap-2.5 rounded-full bg-[color:var(--gold)] px-8 py-3.5 text-sm font-medium uppercase tracking-[0.2em] text-[color:var(--primary-foreground)] shadow-luxe transition-all duration-300 hover:scale-[1.03] hover:brightness-105 active:scale-95"
            >
              <Navigation className="h-4 w-4 transition-transform group-hover:-rotate-12" />
              Open in Google Maps
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

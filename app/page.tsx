import { Hero } from '@/components/hero'
import { Invitation } from '@/components/invitation'
import { EventDetails } from '@/components/event-details'
import { Location } from '@/components/location'
import { Gallery } from '@/components/gallery'
import { Closing } from '@/components/closing'
import { MusicButton } from '@/components/music-button'

export default function Page() {
  return (
    <main className="relative overflow-x-hidden">
      {/* Soft floral / glow background decorations */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
      >
        <div className="absolute -left-24 top-40 h-72 w-72 rounded-full bg-[color:var(--blush)]/40 blur-3xl" />
        <div className="absolute right-[-6rem] top-[45%] h-80 w-80 rounded-full bg-[color:var(--gold-soft)]/25 blur-3xl" />
        <div className="absolute bottom-32 left-1/3 h-72 w-72 rounded-full bg-[color:var(--blush)]/30 blur-3xl" />
      </div>

      <Hero />
      <Invitation />
      <EventDetails />
      <Location />
      <Gallery />
      <Closing />

      <footer className="px-6 py-8 text-center">
        <p className="text-xs tracking-[0.25em] text-muted-foreground uppercase">
          Nethmina &amp; Kavisha &middot; 30 . 07 . 2026
        </p>
      </footer>

      <MusicButton />
    </main>
  )
}

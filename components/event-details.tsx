import { Calendar, Clock, MapPin } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const details = [
  {
    icon: Calendar,
    label: 'Date',
    value: '30 July 2026',
    sub: 'Thursday',
  },
  {
    icon: Clock,
    label: 'Time',
    value: '9:30 AM',
    sub: 'Morning Ceremony',
  },
  {
    icon: MapPin,
    label: 'Venue',
    value: 'Divine Garden',
    sub: 'Reception to follow',
  },
]

export function EventDetails() {
  return (
    <section className="relative px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-4xl">
        <Reveal className="mb-12 text-center">
          <p className="mb-3 text-xs uppercase tracking-[0.35em] text-[color:var(--gold)]">
            The Celebration
          </p>
          <h2 className="font-serif text-3xl font-light sm:text-4xl">
            Event Details
          </h2>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-3">
          {details.map((item, i) => (
            <Reveal key={item.label} delay={i * 120}>
              <div className="glass shadow-luxe flex h-full flex-col items-center rounded-3xl px-6 py-10 text-center">
                <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[color:var(--gold)]/12 text-[color:var(--gold)] ring-1 ring-[color:var(--gold)]/25">
                  <item.icon className="h-6 w-6" strokeWidth={1.5} />
                </span>
                <p className="text-[0.7rem] uppercase tracking-[0.3em] text-muted-foreground">
                  {item.label}
                </p>
                <p className="mt-2 font-serif text-2xl font-medium">
                  {item.value}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{item.sub}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

import Image from 'next/image'
import { Reveal } from '@/components/reveal'
import { Flourish } from '@/components/flourish'
import { GoldenParticles } from '@/components/golden-particles'

export function Closing() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative flex min-h-[70svh] items-center justify-center px-6 py-24">
        <Image
          src="/images/couple-2.png"
          alt="The couple sharing a tender moment"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/70" />
        <GoldenParticles count={18} />

        <div className="relative z-10 mx-auto max-w-xl text-center text-white">
          <Reveal>
            <Flourish className="mb-8 [&_span]:from-transparent [&_span]:to-white/50 [&_svg]:text-[color:var(--gold-soft)]" />
          </Reveal>
          <Reveal delay={150}>
            <h2 className="font-serif text-3xl font-light leading-tight text-balance sm:text-5xl">
              We look forward to celebrating with you.
            </h2>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-8 flex items-center justify-center gap-4">
              <span className="font-serif text-xl sm:text-2xl">Nethmina</span>
              <span className="text-[color:var(--gold-soft)]">&amp;</span>
              <span className="font-serif text-xl sm:text-2xl">Kavisha</span>
            </div>
          </Reveal>
          <Reveal delay={400}>
            <p className="mt-6 text-xs uppercase tracking-[0.35em] text-white/70">
              With love &amp; gratitude
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

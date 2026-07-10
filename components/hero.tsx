'use client'

import Image from 'next/image'
import { ChevronDown } from 'lucide-react'
import { GoldenParticles } from '@/components/golden-particles'

export function Hero() {
  const scrollToInvitation = () => {
    document
      .getElementById('invitation')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden">
      {/* Background photo */}
      <Image
        src="/images/couple-hero.png"
        alt="Nethmina Kelum and Kavisha Devindi together in a garden"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Cinematic overlay for legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/25 to-black/60" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.45)_100%)]" />

      <GoldenParticles count={26} />

      {/* Content */}
      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-6 text-center text-white">
        <p className="mb-5 text-xs uppercase tracking-[0.4em] text-white/80 sm:text-sm">
          Engagement Ceremony
        </p>

        <h1 className="font-serif text-4xl font-light leading-[1.05] tracking-tight text-balance sm:text-6xl md:text-7xl">
          We&apos;re Getting Engaged
        </h1>

        <div className="my-8 flex items-center gap-4 sm:gap-6">
          <span className="font-serif text-2xl font-medium sm:text-4xl">
            Nethmina
          </span>
          <span className="font-serif text-xl text-[color:var(--gold-soft)] sm:text-3xl">
            &amp;
          </span>
          <span className="font-serif text-2xl font-medium sm:text-4xl">
            Kavisha
          </span>
        </div>

        <p className="mb-9 text-sm tracking-wide text-white/85 sm:text-base">
          30 July 2026 &middot; Divine Garden
        </p>

        <button
          type="button"
          onClick={scrollToInvitation}
          className="group rounded-full bg-[color:var(--gold)] px-8 py-3.5 text-sm font-medium uppercase tracking-[0.2em] text-[color:var(--primary-foreground)] shadow-luxe transition-all duration-300 hover:scale-[1.03] hover:brightness-105 active:scale-95"
        >
          Open Invitation
        </button>
      </div>

      {/* Scroll hint */}
      <button
        type="button"
        onClick={scrollToInvitation}
        aria-label="Scroll to invitation"
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 text-white/70 transition-colors hover:text-white"
      >
        <ChevronDown
          className="h-6 w-6"
          style={{ animation: 'soft-pulse 2s ease-in-out infinite' }}
        />
      </button>
    </section>
  )
}

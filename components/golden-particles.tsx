'use client'

import { useEffect, useState } from 'react'

type Particle = {
  left: number
  size: number
  duration: number
  delay: number
  drift: number
  opacity: number
}

export function GoldenParticles({ count = 22 }: { count?: number }) {
  // Generate only on the client after mount to avoid SSR hydration mismatch.
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    setParticles(
      Array.from({ length: count }).map(() => ({
        left: Math.random() * 100,
        size: 3 + Math.random() * 6,
        duration: 14 + Math.random() * 16,
        delay: Math.random() * 18,
        drift: -40 + Math.random() * 80,
        opacity: 0.35 + Math.random() * 0.5,
      })),
    )
  }, [count])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute bottom-0 rounded-full bg-gold-soft"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            boxShadow: '0 0 8px 1px oklch(0.82 0.09 84 / 0.7)',
            animation: `float-up ${p.duration}s linear ${p.delay}s infinite`,
            // custom props consumed by the keyframes
            ['--drift' as string]: `${p.drift}px`,
            ['--particle-opacity' as string]: `${p.opacity}`,
          }}
        />
      ))}
    </div>
  )
}

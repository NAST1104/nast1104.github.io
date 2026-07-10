'use client'

import { useEffect, useRef, useState } from 'react'
import { Music, Pause } from 'lucide-react'
import { cn } from '@/lib/utils'

export function MusicButton() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const audio = new Audio()
    audio.preload = 'none'
    audio.loop = true
    audio.volume = 0.35
    // Add your track at /public/audio/ambient.mp3 to enable playback.
    audio.src = '/audio/ambient.mp3'
    audioRef.current = audio
    return () => {
      audio.pause()
      audioRef.current = null
    }
  }, [])

  const toggle = async () => {
    const audio = audioRef.current
    if (!audio) return
    try {
      if (playing) {
        audio.pause()
        setPlaying(false)
      } else {
        await audio.play()
        setPlaying(true)
      }
    } catch {
      // Audio file not available or blocked — fail gracefully.
      setPlaying(false)
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={playing ? 'Pause background music' : 'Play background music'}
      aria-pressed={playing}
      className={cn(
        'fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full',
        'glass shadow-luxe text-[color:var(--gold)] transition-transform duration-300',
        'hover:scale-105 active:scale-95',
      )}
    >
      {playing ? (
        <Pause className="h-5 w-5" />
      ) : (
        <Music className="h-5 w-5" />
      )}
      {playing && (
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border border-[color:var(--gold)]/40"
          style={{ animation: 'soft-pulse 2s ease-in-out infinite' }}
        />
      )}
    </button>
  )
}

import { cn } from '@/lib/utils'

export function Flourish({ className }: { className?: string }) {
  return (
    <div
      className={cn('flex items-center justify-center gap-3', className)}
      aria-hidden="true"
    >
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-[color:var(--gold)]/60 sm:w-20" />
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        className="text-[color:var(--gold)]"
      >
        <path
          d="M12 2c1.5 3 1.5 5 0 7-1.5-2-1.5-4 0-7Zm0 20c-1.5-3-1.5-5 0-7 1.5 2 1.5 4 0 7ZM2 12c3-1.5 5-1.5 7 0-2 1.5-4 1.5-7 0Zm20 0c-3 1.5-5 1.5-7 0 2-1.5 4-1.5 7 0Z"
          fill="currentColor"
          opacity="0.9"
        />
        <circle cx="12" cy="12" r="1.6" fill="currentColor" />
      </svg>
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-[color:var(--gold)]/60 sm:w-20" />
    </div>
  )
}

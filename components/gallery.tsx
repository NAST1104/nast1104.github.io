import Image from 'next/image'
import { Reveal } from '@/components/reveal'
import { Flourish } from '@/components/flourish'

const photos = [
  { src: '/images/couple-1.png', alt: 'Nethmina and Kavisha smiling together', tall: true },
  { src: '/images/couple-2.png', alt: 'Kavisha gazing up at Nethmina', tall: true },
  { src: '/images/couple-3.png', alt: 'Nethmina and Kavisha standing together', tall: true },
  { src: '/images/couple-5.png', alt: 'Portrait of Nethmina', tall: false },
  { src: '/images/couple-4.png', alt: 'Kavisha in a flowing gown with roses', tall: true },
]

export function Gallery() {
  return (
    <section className="relative px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <Reveal className="mb-12 text-center">
          <p className="mb-3 text-xs uppercase tracking-[0.35em] text-[color:var(--gold)]">
            Our Moments
          </p>
          <h2 className="font-serif text-3xl font-light sm:text-4xl">Gallery</h2>
          <Flourish className="mt-6" />
        </Reveal>

        <div className="columns-2 gap-4 sm:gap-5 md:columns-2 lg:columns-3">
          {photos.map((photo, i) => (
            <Reveal key={photo.src} delay={(i % 3) * 120} className="mb-4 sm:mb-5">
              <div className="shadow-luxe group overflow-hidden rounded-3xl ring-1 ring-[color:var(--gold)]/15">
                <Image
                  src={photo.src || '/placeholder.svg'}
                  alt={photo.alt}
                  width={800}
                  height={photo.tall ? 1100 : 800}
                  sizes="(max-width: 640px) 45vw, (max-width: 1024px) 45vw, 30vw"
                  className="h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

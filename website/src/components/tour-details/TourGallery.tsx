import { useState } from 'react'
import { cn } from '../../utils/cn'

// Main photo + clickable thumbnails. Clicking a thumbnail swaps the main photo.

interface TourGalleryProps {
  images: string[]
  title: string
}

export default function TourGallery({ images, title }: TourGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-sand-100 sm:aspect-[16/8]">
        {/* key forces React to create a new <img>, which re-runs the fade-in */}
        <img
          key={images[activeIndex]}
          src={images[activeIndex]}
          alt={`${title} — photo ${activeIndex + 1} of ${images.length}`}
          fetchPriority="high"
          className="size-full object-cover motion-safe:animate-fade-in"
        />
        <span className="absolute right-4 bottom-4 rounded-full bg-ink/60 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
          {activeIndex + 1} / {images.length}
        </span>
      </div>

      {images.length > 1 && (
        <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show photo ${index + 1}`}
              aria-pressed={index === activeIndex}
              className={cn(
                'h-16 w-24 shrink-0 overflow-hidden rounded-xl ring-2 ring-offset-2 transition sm:h-20 sm:w-32',
                index === activeIndex ? 'ring-forest-600' : 'opacity-70 ring-transparent hover:opacity-100',
              )}
            >
              <img src={image} alt="" loading="lazy" className="size-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

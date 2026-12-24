import { useEffect, useRef, useState } from 'react'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import type { Screen } from '@/data/screens'
import { cn } from '@/lib/utils'

interface ScreenGalleryProps {
  screens: Screen[]
  /** accessible name, e.g. "PRECIA screenshots" */
  label: string
  /** `stage`: one 16:10 slide at a time. `strip`: several phone screens side by side. */
  variant?: 'stage' | 'strip'
  /** what the gallery sits on: a colour block or a white card */
  surface?: 'band' | 'card'
}

/** Screenshots in a carousel; clicking one opens the whole set large. */
export function ScreenGallery({
  screens,
  label,
  variant = 'stage',
  surface = 'band',
}: ScreenGalleryProps) {
  const [openAt, setOpenAt] = useState<number | null>(null)
  const [api, setApi] = useState<CarouselApi>()
  const current = useSelectedSlide(api)
  const opener = useRef<HTMLElement | null>(null)

  const open = (screen: Screen, element: HTMLElement) => {
    opener.current = element
    setOpenAt(screens.indexOf(screen))
  }

  const slides = variant === 'stage' ? groupPhones(screens) : screens.map((screen) => [screen])
  const buttonVariant = surface === 'band' ? 'secondary' : 'outline'
  const buttonClass = 'static my-0 size-11'

  return (
    <>
      <Carousel setApi={setApi} opts={{ align: 'start', loop: true }} aria-label={label}>
        <CarouselContent className={cn(variant === 'strip' && 'items-start')}>
          {slides.map((slide) =>
            variant === 'strip' ? (
              <CarouselItem
                key={slide[0].src}
                className={
                  slide[0].device === 'phone' ? 'basis-3/5 sm:basis-1/3' : 'basis-full self-center'
                }
              >
                <Shot screen={slide[0]} onOpen={open} className="rounded-3xl" />
                <p className="mt-3 text-sm font-medium">{slide[0].title}</p>
              </CarouselItem>
            ) : (
              <CarouselItem key={slide[0].src}>
                {slide[0].device === 'desktop' ? (
                  <Shot screen={slide[0]} onOpen={open} className="rounded-2xl" />
                ) : (
                  <div className="flex aspect-16/10 items-center justify-center gap-[3%] rounded-2xl bg-current/8 p-[3%]">
                    {slide.map((screen) => (
                      <Shot
                        key={screen.src}
                        screen={screen}
                        onOpen={open}
                        className="h-full w-auto rounded-lg sm:rounded-xl"
                      />
                    ))}
                  </div>
                )}
              </CarouselItem>
            ),
          )}
        </CarouselContent>

        {slides.length > 1 && (
          <div className="mt-3 flex items-center gap-3">
            {variant === 'stage' && (
              <>
                <p className="min-w-0 flex-1 text-sm leading-snug font-medium">
                  {slides[current]?.map((screen) => screen.title).join(' · ')}
                </p>
                <p className="text-sm tabular-nums opacity-70">
                  {current + 1} / {slides.length}
                </p>
              </>
            )}
            <div className="ml-auto flex gap-2">
              <CarouselPrevious variant={buttonVariant} className={buttonClass} />
              <CarouselNext variant={buttonVariant} className={buttonClass} />
            </div>
          </div>
        )}
      </Carousel>

      <Dialog open={openAt !== null} onOpenChange={(isOpen) => !isOpen && setOpenAt(null)}>
        {openAt !== null && (
          <Viewer
            screens={screens}
            startIndex={openAt}
            label={label}
            onClosed={() => opener.current?.focus()}
          />
        )}
      </Dialog>
    </>
  )
}

interface ShotProps {
  screen: Screen
  onOpen: (screen: Screen, element: HTMLElement) => void
  className?: string
}

function Shot({ screen, onOpen, className }: ShotProps) {
  return (
    <button
      type="button"
      aria-label={`Enlarge: ${screen.alt}`}
      onClick={(event) => onOpen(screen, event.currentTarget)}
      className={cn(
        'block w-full cursor-zoom-in overflow-hidden bg-white focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset',
        screen.device === 'phone' ? 'aspect-390/844' : 'aspect-16/10',
        className,
      )}
    >
      <img
        src={screen.src}
        alt={screen.alt}
        loading="lazy"
        className="size-full object-cover object-top"
      />
    </button>
  )
}

interface ViewerProps {
  screens: Screen[]
  startIndex: number
  label: string
  onClosed: () => void
}

/** The large view: every screenshot of one project, uncropped. */
function Viewer({ screens, startIndex, label, onClosed }: ViewerProps) {
  const [api, setApi] = useState<CarouselApi>()
  const current = useSelectedSlide(api, startIndex)
  const region = useRef<HTMLDivElement>(null)

  return (
    <DialogContent
      aria-describedby={undefined}
      // The arrows are still disabled at this point, so focus the carousel itself:
      // the arrow keys only work with focus inside it.
      onOpenAutoFocus={(event) => {
        event.preventDefault()
        region.current?.focus()
      }}
      onCloseAutoFocus={(event) => {
        event.preventDefault()
        onClosed()
      }}
      className="w-[95vw] max-w-7xl rounded-3xl bg-neutral-950 px-3 pt-14 pb-3 text-white sm:max-w-7xl sm:px-4 sm:pb-4"
    >
      <Carousel
        ref={region}
        tabIndex={-1}
        setApi={setApi}
        opts={{ startIndex, loop: true }}
        aria-label={label}
        className="min-w-0 outline-none"
      >
        <CarouselContent>
          {screens.map((screen) => (
            <CarouselItem key={screen.src}>
              <div className="flex h-[calc(100dvh-11rem)] items-center justify-center">
                <img
                  src={screen.src}
                  alt={screen.alt}
                  className="max-h-full max-w-full rounded-lg bg-white object-contain"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="mt-3 flex items-center gap-3 px-1">
          <DialogTitle className="min-w-0 flex-1 leading-snug">{screens[current].title}</DialogTitle>
          <p className="text-sm tabular-nums opacity-80" aria-live="polite">
            {current + 1} / {screens.length}
          </p>
          <CarouselPrevious variant="secondary" className="static my-0 size-11" />
          <CarouselNext variant="secondary" className="static my-0 size-11" />
        </div>
      </Carousel>
    </DialogContent>
  )
}

function useSelectedSlide(api: CarouselApi, initial = 0) {
  const [index, setIndex] = useState(initial)

  useEffect(() => {
    if (!api) return
    const update = () => setIndex(api.selectedScrollSnap())
    update()
    api.on('select', update).on('reInit', update)
    return () => {
      api.off('select', update).off('reInit', update)
    }
  }, [api])

  return index
}

/** Up to three neighbouring phone screens share one slide. */
function groupPhones(screens: Screen[]) {
  const slides: Screen[][] = []
  for (const screen of screens) {
    const last = slides[slides.length - 1]
    if (screen.device === 'phone' && last?.[0].device === 'phone' && last.length < 3) {
      last.push(screen)
    } else {
      slides.push([screen])
    }
  }
  return slides
}

import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { cn } from '@/lib/utils'

interface ImageLightboxProps {
  src: string
  alt: string
  /** frame: size, radius, background */
  className?: string
  imageClassName?: string
}

/** An image in a frame; clicking it opens the same image large in a dialog. */
export function ImageLightbox({ src, alt, className, imageClassName }: ImageLightboxProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label={`Enlarge: ${alt}`}
          className={cn(
            'group/shot block w-full cursor-zoom-in overflow-hidden focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none',
            className,
          )}
        >
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className={cn(
              'size-full object-cover transition-transform duration-300 motion-safe:group-hover/shot:scale-[1.02]',
              imageClassName,
            )}
          />
        </button>
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="inset-0 m-auto size-fit translate-x-0 translate-y-0 border-none bg-transparent p-0 shadow-none"
      >
        <DialogTitle className="sr-only">{alt}</DialogTitle>
        <img
          src={src}
          alt={alt}
          className="max-h-[88vh] max-w-full rounded-lg bg-white object-contain"
        />
      </DialogContent>
    </Dialog>
  )
}

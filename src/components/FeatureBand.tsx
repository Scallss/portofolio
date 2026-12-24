import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const tones = {
  pilah: { band: 'bg-pilah text-[#f3f8f4]', soft: 'text-[#b7d4c3]' },
  precia: { band: 'bg-precia text-[#eef1fc]', soft: 'text-[#b4bfe4]' },
}

interface FeatureBandProps {
  id: string
  tone: keyof typeof tones
  title: string
  subtitle?: string
  meta: string
  text: string
  stack: string[]
  links?: { label: string; href: string }[]
  /** the project's screenshots */
  children: ReactNode
}

/** A full-width colour block for one featured project. */
export function FeatureBand({
  id,
  tone,
  title,
  subtitle,
  meta,
  text,
  stack,
  links,
  children,
}: FeatureBandProps) {
  const { band, soft } = tones[tone]

  return (
    <section id={id} className={cn('page-x section-y md:scroll-mt-16', band)}>
      <div className="wrap grid items-center gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14">
        <div className="flex flex-col gap-4">
          <h2 className="heading-feature">{title}</h2>
          {subtitle && <p className={cn('-mt-1 text-lg', soft)}>{subtitle}</p>}
          <p className="leading-relaxed font-semibold">{meta}</p>
          <p className="max-w-[62ch] text-[1.0625rem] leading-relaxed">{text}</p>
          <p className={cn('text-[0.9375rem]', soft)}>{stack.join(', ')}</p>
          {links && (
            <div className="mt-2 flex flex-wrap gap-3">
              {links.map((link) => (
                <Button
                  key={link.href}
                  asChild
                  variant="secondary"
                  className="h-12 gap-2 rounded-2xl px-6 text-base font-semibold"
                >
                  <a href={link.href} target="_blank" rel="noreferrer">
                    {link.label} <ArrowUpRight />
                  </a>
                </Button>
              ))}
            </div>
          )}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  )
}

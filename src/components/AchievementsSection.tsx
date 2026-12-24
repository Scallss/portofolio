import { ImageLightbox } from '@/components/ImageLightbox'
import { achievements } from '@/data/achievements'
import { cn } from '@/lib/utils'

export function AchievementsSection() {
  return (
    <section id="achievements" className="page-x section-y pt-0 scroll-mt-6 md:scroll-mt-20">
      <div className="wrap">
        <h2 className="heading-section mb-9">Achievements</h2>

        <ul className="grid gap-x-6 gap-y-10 md:grid-cols-2">
          {achievements.map((item) => (
            <li key={item.event} className="flex flex-col gap-3">
              <ImageLightbox
                src={item.image}
                alt={item.alt}
                className="aspect-4/3 rounded-3xl bg-card"
                imageClassName={cn(item.fit === 'contain' && 'object-contain p-3')}
              />
              <h3 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.05] font-semibold tracking-[-0.02em]">
                {item.title}
              </h3>
              <p className="font-semibold text-brand">{item.event}</p>
              <p className="max-w-[62ch] text-[1.0625rem] leading-relaxed text-muted-foreground">
                {item.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

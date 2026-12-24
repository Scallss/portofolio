import { timeline } from '@/data/timeline'
import { cn } from '@/lib/utils'

export function ExperienceEducation() {
  return (
    <section id="experience" className="page-x section-y pt-0 scroll-mt-6 md:scroll-mt-20">
      <div className="wrap">
        <h2 className="heading-section mb-10">Experience and education</h2>

        <ol className="flex flex-col gap-9 border-l border-border">
          {timeline.map((entry, i) => (
            <li
              key={`${entry.role}-${entry.org}`}
              className="relative grid gap-x-8 gap-y-2 pl-7 md:grid-cols-[11rem_minmax(0,1fr)] md:pl-9 lg:grid-cols-[13rem_minmax(0,1fr)_minmax(0,1fr)]"
            >
              <span
                aria-hidden="true"
                className={cn(
                  'absolute top-1.5 -left-[6px] size-[11px] rounded-full',
                  i === 0 ? 'bg-brand' : 'bg-[#8e9294]',
                )}
              />
              <p className="text-[0.9375rem] text-muted-foreground tabular-nums">{entry.period}</p>
              <div>
                <h3 className="text-lg leading-snug font-semibold">{entry.role}</h3>
                <p className="text-[0.9375rem] text-muted-foreground">{entry.org}</p>
              </div>
              {entry.note && (
                <p className="leading-relaxed md:col-start-2 lg:col-start-auto">{entry.note}</p>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

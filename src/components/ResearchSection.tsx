import { EcgSteps } from '@/components/EcgSteps'
import { ScreeningChart } from '@/components/charts/ScreeningChart'
import { research } from '@/data/projects'

const body = 'max-w-[62ch] text-[1.0625rem] leading-relaxed'
const subheading = 'font-display text-[1.625rem] font-semibold'

export function ResearchSection() {
  const { digitization, screening } = research

  return (
    <section id="work" className="ecg-paper page-x section-y md:scroll-mt-16">
      <div className="wrap flex flex-col gap-10">
        <div className="flex flex-col gap-3.5">
          <h2 className="heading-feature max-w-[18em] text-balance">{research.title}</h2>
          <p className="text-[1.0625rem] leading-relaxed">{research.meta}</p>
        </div>

        <div className="flex flex-col gap-2.5">
          <h3 className={subheading}>{digitization.title}</h3>
          <p className={body}>{digitization.text}</p>
          <p className="text-[0.9375rem] text-muted-foreground">{digitization.stack.join(', ')}</p>
        </div>

        <EcgSteps />

        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,5fr)]">
          <div className="flex flex-col gap-3.5">
            <h3 className={subheading}>{screening.title}</h3>
            <p className={body}>{screening.text}</p>
            <p className="text-[0.9375rem] text-muted-foreground">{screening.stack.join(', ')}</p>
            <p className="mt-3 text-sm text-muted-foreground">{screening.limit}</p>
          </div>
          <ScreeningChart />
        </div>
      </div>
    </section>
  )
}

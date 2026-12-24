import { screeningModels } from '@/data/projects'
import { cn } from '@/lib/utils'

// Every axis starts at zero, so bar lengths compare fairly.
const metrics = [
  { key: 'cpu', title: 'Time per scan on a regular processor (CPU), in milliseconds', max: 2780 },
  { key: 'gpu', title: 'Time per scan on a graphics card (GPU), in milliseconds', max: 324 },
] as const

export function ScreeningChart() {
  return (
    <div className="flex flex-col gap-7 rounded-3xl bg-card p-5 sm:p-9">
      {metrics.map((metric) => (
        <figure key={metric.key} className="flex flex-col gap-3.5">
          <figcaption className="font-semibold">{metric.title}</figcaption>
          <ul className="flex flex-col gap-2.5">
            {screeningModels.map((model) => (
              <li
                key={model.label}
                className="grid grid-cols-[6.5rem_minmax(0,1fr)_3rem] items-center gap-3 sm:grid-cols-[8.25rem_minmax(0,1fr)_3rem]"
              >
                <span className="text-[0.8125rem] leading-4 text-muted-foreground">
                  {model.label}
                </span>
                <span aria-hidden="true" className="h-3 rounded-r-[4px] bg-muted">
                  <span
                    className={cn(
                      'block h-3 rounded-r-[4px]',
                      model.mine ? 'bg-trace' : 'bg-[#8e9294]',
                    )}
                    style={{ width: `${(100 * model[metric.key]) / metric.max}%` }}
                  />
                </span>
                <span className="text-right text-sm tabular-nums">
                  {model[metric.key]}
                </span>
              </li>
            ))}
          </ul>
        </figure>
      ))}
    </div>
  )
}

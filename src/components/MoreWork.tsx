import { ArrowUpRight } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { ScreenGallery } from '@/components/ScreenGallery'
import { moreProjects } from '@/data/projects'

export function MoreWork() {
  return (
    <section className="page-x section-y">
      <div className="wrap">
        <h2 className="heading-section mb-9">More work</h2>

        <ul className="grid gap-6 lg:grid-cols-3">
          {moreProjects.map((project) => (
            <li key={project.title} className="flex">
              <Card className="w-full gap-0 rounded-3xl py-0 text-base ring-0 md:flex-row lg:flex-col">
                <div className="min-w-0 shrink-0 p-3 md:w-1/2 md:p-4 md:pr-0 lg:w-full lg:p-3">
                  <ScreenGallery
                    surface="card"
                    label={`${project.title} screenshots`}
                    screens={project.screens}
                  />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <h3 className="font-display text-[1.625rem] font-semibold">{project.title}</h3>
                  <p className="text-sm leading-relaxed">
                    <span className="font-semibold">{project.role}</span>
                    <br />
                    <span className="text-muted-foreground">{project.stack.join(', ')}</span>
                  </p>
                  <p className="flex-1 text-[0.9375rem] leading-relaxed text-muted-foreground">
                    {project.text}
                  </p>
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 self-start text-[0.9375rem] font-semibold underline underline-offset-4"
                  >
                    View code <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

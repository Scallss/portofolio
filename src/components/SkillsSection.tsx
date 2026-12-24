import { Badge } from '@/components/ui/badge'
import { practices, skills } from '@/data/skills'
import { cn } from '@/lib/utils'

export function SkillsSection() {
  return (
    <section id="skills" className="page-x section-y pt-0 scroll-mt-6 md:scroll-mt-20">
      <div className="wrap">
        <h2 className="heading-section mb-9">Skills</h2>

        <div className="flex flex-col gap-6 rounded-3xl bg-card p-5 sm:p-10">
          {/* One list: AI/ML chips carry the accent outline, with no divider. */}
          <ul className="flex flex-wrap gap-2.5">
            {skills.map(({ name, icon: Icon, color, ai }) => (
              <li key={name}>
                <Badge
                  variant="outline"
                  className={cn(
                    'h-11 gap-2.5 px-4 text-base [&>svg]:size-[1.125rem]!',
                    ai && 'border-brand',
                  )}
                >
                  <Icon aria-hidden="true" style={{ color }} />
                  {name}
                </Badge>
              </li>
            ))}
          </ul>
          <p className="text-[1.0625rem] text-muted-foreground">{practices}</p>
        </div>
      </div>
    </section>
  )
}

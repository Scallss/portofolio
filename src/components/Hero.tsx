import { FileText, Mail } from 'lucide-react'
import { SiGithub } from '@icons-pack/react-simple-icons'
import { Button } from '@/components/ui/button'
import { LinkedInIcon } from '@/components/icons/LinkedInIcon'
import { profile } from '@/data/profile'
import pascalPhoto from '@/assets/pascal.avif'

const action = 'h-12 gap-2.5 rounded-2xl px-6 text-base font-semibold'
// A `size-` class on the icon overrides the button's default icon size.
const logo = 'size-[1.125rem]'

export function Hero() {
  return (
    <section className="page-x pt-2 pb-10">
      <div className="wrap grid gap-6 md:grid-cols-[3fr_2fr] lg:grid-cols-[2fr_1fr]">
        <div className="reveal flex flex-col justify-between gap-10 rounded-[2rem] bg-brand p-6 text-white sm:p-10 lg:p-14">
          <h1 className="font-display text-[clamp(2.5rem,5vw,4.625rem)] leading-none font-semibold tracking-[-0.035em] text-balance">
            {profile.headline}
          </h1>

          <div className="flex flex-col gap-7">
            <p className="max-w-[50ch] text-lg leading-normal lg:text-xl">{profile.intro}</p>

            <div className="flex flex-wrap gap-3">
              <Button asChild className={action}>
                <a href={profile.resume} target="_blank" rel="noreferrer">
                  <FileText aria-hidden="true" className={logo} />
                  Resume
                </a>
              </Button>
              <Button asChild variant="secondary" className={action}>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  <SiGithub aria-hidden="true" className={logo} />
                  GitHub
                </a>
              </Button>
              <Button asChild variant="secondary" className={action}>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  <LinkedInIcon className={`${logo} text-[#0a66c2]`} />
                  LinkedIn
                </a>
              </Button>
              <Button asChild variant="secondary" className={action}>
                <a href={`mailto:${profile.email}`}>
                  <Mail aria-hidden="true" className={logo} />
                  Email
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="reveal relative aspect-4/5 md:aspect-auto md:min-h-[32rem] [animation-delay:0.12s]">
          <img
            src={pascalPhoto}
            alt={profile.name}
            className="absolute inset-0 size-full rounded-[2rem] object-cover object-[50%_15%]"
          />
        </div>
      </div>
    </section>
  )
}

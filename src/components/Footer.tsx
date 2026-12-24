import { profile } from '@/data/profile'

const link = 'inline-flex min-h-11 items-center underline underline-offset-4'

export function Footer() {
  return (
    <footer className="page-x bg-foreground pt-20 pb-12 text-white">
      <div className="wrap flex flex-col gap-7">
        <a
          href={`mailto:${profile.email}`}
          className="py-2 font-display text-[clamp(1.25rem,5vw,4.25rem)] font-semibold tracking-[-0.03em] wrap-anywhere underline-offset-8 hover:underline"
        >
          {profile.email}
        </a>
        <div className="flex flex-wrap gap-x-7">
          <a href={profile.resume} target="_blank" rel="noreferrer" className={link}>
            Resume
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className={link}>
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className={link}>
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  )
}

import { Button } from '@/components/ui/button'
import { profile } from '@/data/profile'

const links = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'skills', label: 'Skills' },
]

/** Sticky from tablet width up. On phones it is two rows and scrolls away. */
export function Navbar() {
  return (
    <header className="page-x py-3 md:sticky md:top-0 md:z-40 md:bg-background/90 md:backdrop-blur-md">
      <nav className="wrap flex flex-wrap items-center gap-y-1">
        <a href="#main" className="mr-auto py-2 font-display text-xl font-semibold">
          {profile.name}
        </a>

        <ul className="order-last flex w-full flex-wrap gap-x-5 font-medium md:order-none md:mr-7 md:w-auto md:gap-x-7">
          {links.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} className="block py-2.5 underline-offset-4 hover:underline">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <Button asChild className="h-11 rounded-xl px-5 text-base font-semibold">
          <a href={profile.resume} target="_blank" rel="noreferrer">
            Resume
          </a>
        </Button>
      </nav>
    </header>
  )
}

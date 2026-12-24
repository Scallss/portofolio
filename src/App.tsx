import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/Hero'
import { ProjectsSection } from '@/components/ProjectsSection'
import { ExperienceEducation } from '@/components/ExperienceEducation'
import { AchievementsSection } from '@/components/AchievementsSection'
import { SkillsSection } from '@/components/SkillsSection'
import { Footer } from '@/components/Footer'

function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-lg bg-card font-semibold shadow-md focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:px-4 focus:py-3"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <ProjectsSection />
        <ExperienceEducation />
        <AchievementsSection />
        <SkillsSection />
      </main>
      <Footer />
    </>
  )
}

export default App

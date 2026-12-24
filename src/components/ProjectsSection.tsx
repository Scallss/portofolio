import { ResearchSection } from '@/components/ResearchSection'
import { FeatureBand } from '@/components/FeatureBand'
import { MoreWork } from '@/components/MoreWork'
import { ScreenGallery } from '@/components/ScreenGallery'
import { pilah, precia } from '@/data/projects'

/** The three featured projects in priority order, then the rest. */
export function ProjectsSection() {
  return (
    <>
      <ResearchSection />

      <FeatureBand id="pilah" tone="pilah" {...pilah}>
        <ScreenGallery variant="strip" label="PILAH 2.0 screenshots" screens={pilah.screens} />
      </FeatureBand>

      <FeatureBand id="precia" tone="precia" {...precia}>
        <ScreenGallery label="PRECIA screenshots" screens={precia.screens} />
      </FeatureBand>

      <MoreWork />
    </>
  )
}

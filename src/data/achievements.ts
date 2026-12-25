import techsprintPhoto from '@/assets/techsprint.avif'
import ssfunsCertificate from '@/assets/ssfuns-certificate.avif'

export const achievements = [
  {
    title: '1st Runner-up and Best Data Insight',
    event: 'TechSprint 2026, 24-hour offline competition',
    text: 'Our team’s pipeline checks 170,000+ messy sales records against warehouse stock in under 1 second, catches 9 in 10 cases where an ingredient needed restocking, with no false alarms, and narrows missing-stock warnings from 631 to 29 by filtering out bad data.',
    image: techsprintPhoto,
    alt: 'The team on stage with their TechSprint 2026 award',
    fit: 'cover' as const,
  },
  {
    title: 'Finalist',
    event: 'SSFUNS 2026, data science division',
    text: 'Our team forecast water levels at 30 river stations 8 months ahead from 84,000+ readings, typically within 12% of each station’s usual rise and fall.',
    image: ssfunsCertificate,
    alt: 'SSFUNS 2026 certificate naming Pascal Hafidz Fajri an SSDS finalist',
    // A certificate: show all of it rather than cropping.
    fit: 'contain' as const,
  },
]

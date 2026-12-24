import pilah00 from '@/assets/screens/pilah/landing.avif'
import pilah01 from '@/assets/screens/pilah/payout-draft-editor.avif'
import pilah03 from '@/assets/screens/pilah/payout-confirmation.avif'
import pilah04 from '@/assets/screens/pilah/edit-deposit.avif'
import pilah06 from '@/assets/screens/pilah/membership-appeal-timeline.avif'
import pilah07 from '@/assets/screens/pilah/team-handover-removal.avif'
import pilah08 from '@/assets/screens/pilah/price-history-desktop.avif'
import precia00 from '@/assets/screens/precia/landing.avif'
import precia01 from '@/assets/screens/precia/mitral-lead-importance.avif'
import precia02 from '@/assets/screens/precia/mitral-screening-result.avif'
import compfest00 from '@/assets/screens/compfest/landing.avif'
import compfest01 from '@/assets/screens/compfest/academy-dashboard.avif'
import compfest02 from '@/assets/screens/compfest/walkin-interview-queue.avif'
import compfest03 from '@/assets/screens/compfest/company-detail.avif'
import compfest05 from '@/assets/screens/compfest/walkin-registration.avif'
import compfest04 from '@/assets/screens/compfest/academy-notifications.avif'
import compfest07 from '@/assets/screens/compfest/points-history.avif'
import vessel00 from '@/assets/screens/vessel/landing.avif'
import vessel01 from '@/assets/screens/vessel/investment-modal.avif'
import vessel02 from '@/assets/screens/vessel/admin-kyc-review.avif'
import vessel06 from '@/assets/screens/vessel/funding-pool-detail.avif'
import vessel07 from '@/assets/screens/vessel/pool-marketplace.avif'
import vessel05 from '@/assets/screens/vessel/investor-dashboard.avif'
import vessel03 from '@/assets/screens/vessel/catalyst-risk-consent.avif'
import vigilnet00 from '@/assets/screens/vigilnet/landing.avif'
import vigilnet01 from '@/assets/screens/vigilnet/live-venue-heatmap.avif'
import vigilnet02 from '@/assets/screens/vigilnet/crowd-hotspot-zoom.avif'
import vigilnet03 from '@/assets/screens/vigilnet/phone-crowd-density.avif'
import vigilnet05 from '@/assets/screens/vigilnet/phone-hold-to-sos.avif'
import vigilnet08 from '@/assets/screens/vigilnet/phone-event-pairing.avif'
import vigilnet04 from '@/assets/screens/vigilnet/event-alert-overview.avif'

export interface Screen {
  src: string
  /** short name shown with the slide */
  title: string
  alt: string
  device: 'desktop' | 'phone'
}

// Every name, figure and ECG trace in these screenshots is synthetic.
export const screens = {
  pilah: [
    {
      src: pilah00,
      title: 'Sign in',
      alt: 'PILAH sign-in page at pilah.live',
      device: 'phone',
    },
    {
      src: pilah01,
      title: 'Batch payout draft (currently switched off)',
      alt: 'A payout draft for 14 customers showing one customer\'s balance, deduction and amount paid above the batch totals.',
      device: 'phone',
    },
    {
      src: pilah03,
      title: 'Payout confirmation (currently switched off)',
      alt: 'A confirmation sheet stating that 14 customers will be paid Rp 2.307.000 and their balances reduced.',
      device: 'phone',
    },
    {
      src: pilah04,
      title: 'Edit a deposit',
      alt: 'A deposit edit sheet with the new total, the customer\'s balance, an edited twice badge and the waste items.',
      device: 'phone',
    },
    {
      src: pilah06,
      title: 'Membership appeal timeline',
      alt: 'An applicant\'s home screen showing a membership request that was rejected, appealed and is under review again.',
      device: 'phone',
    },
    {
      src: pilah07,
      title: 'Team handover and removal',
      alt: 'The team list with a member\'s menu offering to make them head manager, hand over the role or remove them.',
      device: 'phone',
    },
    {
      src: pilah08,
      title: 'Waste price history',
      alt: 'A table of waste types and buying prices beside a timeline of one item\'s past prices.',
      device: 'desktop',
    },
  ],
  precia: [
    {
      src: precia00,
      title: 'Sign in',
      alt: 'PRECIA sign-in page',
      device: 'desktop',
    },
    {
      src: precia01,
      title: 'ECG lead importance view',
      alt: 'A synthetic digitized 12-lead ECG shaded to show how much each lead contributed to a mitral regurgitation screening result.',
      device: 'desktop',
    },
    {
      src: precia02,
      title: 'Mitral screening result',
      alt: 'A screening result showing class probabilities with an explanation of each class above a synthetic digitized ECG.',
      device: 'desktop',
    },
  ],
  compfest: [
    {
      src: compfest00,
      title: 'Home page',
      alt: 'COMPFEST 17 home page',
      device: 'desktop',
    },
    {
      src: compfest01,
      title: 'Academy student dashboard',
      alt: 'Student dashboard showing joined academies, upcoming assignments, a calendar and recent notifications.',
      device: 'desktop',
    },
    {
      src: compfest02,
      title: 'Walk-in interview queue',
      alt: 'Confirmation page showing the company, the student\'s name and the booked interview time slot.',
      device: 'desktop',
    },
    {
      src: compfest03,
      title: 'Company exhibition profile',
      alt: 'Company profile page with logo, location, number of open positions and a company description.',
      device: 'desktop',
    },
    {
      src: compfest05,
      title: 'Walk-in interview registration',
      alt: 'Registration form for a walk-in interview with prefilled contact details and an attached CV.',
      device: 'desktop',
    },
    {
      src: compfest04,
      title: 'Academy notifications',
      alt: 'Notification list with a tab per academy, showing unread and read messages with timestamps.',
      device: 'desktop',
    },
    {
      src: compfest07,
      title: 'Points history',
      alt: 'History of points earned, grouped into today, yesterday and this month.',
      device: 'desktop',
    },
  ],
  vessel: [
    {
      src: vessel00,
      title: 'Home page',
      alt: 'Vessel home page',
      device: 'desktop',
    },
    {
      src: vessel01,
      title: 'Invest in funding pool',
      alt: 'Modal where an investor picks the priority tranche and enters an IDRX amount, with limits and wallet balance shown.',
      device: 'desktop',
    },
    {
      src: vessel02,
      title: 'Business verification review',
      alt: 'Admin page showing an exporter\'s company profile and legal documents with buttons to approve or reject the application.',
      device: 'desktop',
    },
    {
      src: vessel06,
      title: 'Funding pool detail',
      alt: 'Pool detail page with the funding target, on-chain verification link and a return simulator.',
      device: 'desktop',
    },
    {
      src: vessel07,
      title: 'Funding pool marketplace',
      alt: 'Marketplace grid of invoice funding pools with yields, tenor, grade and funding progress.',
      device: 'desktop',
    },
    {
      src: vessel05,
      title: 'Investor asset overview',
      alt: 'Investor dashboard with wallet balance, returns, tranche split and a table of active investments.',
      device: 'desktop',
    },
    {
      src: vessel03,
      title: 'Catalyst tranche consent',
      alt: 'Phone view of the investment modal for the higher-risk catalyst tranche with three risk acknowledgements ticked.',
      device: 'phone',
    },
  ],
  vigilnet: [
    {
      src: vigilnet00,
      title: 'Operator sign in',
      alt: 'VigilNet event operator sign-in page',
      device: 'desktop',
    },
    {
      src: vigilnet01,
      title: 'Live venue heatmap',
      alt: 'VigilNet dashboard showing a dark street map of an event park with a crowd density heatmap, alert markers, and a live incident feed beside it.',
      device: 'desktop',
    },
    {
      src: vigilnet02,
      title: 'Zoomed crowd hotspot',
      alt: 'Zoomed-in map where a cluster of phones near a stage glows red and a tooltip reports a density anomaly with 38 nearby devices.',
      device: 'desktop',
    },
    {
      src: vigilnet03,
      title: 'Bluetooth crowd density',
      alt: 'Phone app Scan tab reporting high density with 14 nearby VigilNet devices and a Scan now button.',
      device: 'phone',
    },
    {
      src: vigilnet05,
      title: 'Hold to send SOS',
      alt: 'Phone app with a large SOS button whose progress ring fills while the user keeps holding it.',
      device: 'phone',
    },
    {
      src: vigilnet08,
      title: 'Pair phone to event',
      alt: 'Phone onboarding screen asking for location, Bluetooth and notification access plus a six-digit event code.',
      device: 'phone',
    },
    {
      src: vigilnet04,
      title: 'Event alert overview',
      alt: 'Event operator dashboard with alert totals and two donut charts breaking alerts down by type and status.',
      device: 'desktop',
    },
  ],
} satisfies Record<string, Screen[]>

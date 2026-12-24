import { screens } from '@/data/screens'

// Research is private and unpublished: it never gets a code or weights link.
export const research = {
  title: 'Screening mitral valve disease from paper ECGs',
  meta: 'Research in MLCV Lab, Fasilkom UI',
  digitization: {
    title: 'Paper ECG digitization',
    text: 'Many ECGs exist only as paper printouts. I built a digitizer that turns a scan into a calibrated 12-lead signal, and included an overlap-aware trace tracker. It has no learned parts, marks where traces overlap, and was run on 5,626 scans.',
    stack: ['Python', 'OpenCV'],
    steps: [
      'Ink extraction',
      'Rows and columns',
      'Lead crops',
      'Trace following',
      'Calibration and overlap marks',
    ],
  },
  screening: {
    title: 'Signal-based screening',
    text: 'Echocardiography is not available everywhere, but ECGs are cheap. I tested whether a 1D ResNet on the recovered signal can screen for mitral regurgitation and stenosis as well as a model reading a picture of the scan. On 3,626 scans it had never seen, it was about as accurate as the image model, about 2x faster on GPU and 4x on CPU.',
    stack: ['Python', 'PyTorch', 'scikit-learn'],
    limit: 'Single-centre data, not yet validated by practitioners.',
  },
}

/** Thesis tables 4.1 and 4.5. The image model is from an earlier study (mine: false). */
export const screeningModels = [
  { label: 'Image model (earlier study)', mine: false, cpu: 2780, gpu: 324 },
  { label: 'Signal, plain digitizer', mine: true, cpu: 645, gpu: 165 },
  { label: 'Signal, tracking digitizer', mine: true, cpu: 677, gpu: 177 },
]

export const pilah = {
  title: 'PILAH 2.0',
  meta: 'Software Engineer and Scrum Master, team of 7. Sep–Dec 2026.',
  text: 'A waste bank app where deposited recyclables become money in a customer’s balance, built for a real client. I built the payout and deposit ledger, member registration and approval, product analytics and parts of the shared design system, ran mutation testing on the money code, and also served as Scrum Master.',
  stack: ['Django REST', 'Flutter', 'PostgreSQL', 'PostHog'],
  screens: screens.pilah,
  links: [
    { label: 'pilah.live', href: 'https://pilah.live' },
    {
      label: 'Google Play',
      href: 'https://play.google.com/store/apps/details?id=com.mobile.pilahapp',
    },
  ],
}

export const precia = {
  title: 'PRECIA',
  subtitle: 'Precision and Intelligent Analytics for Medicine',
  meta: 'Developed AI Registry and Mitral Service Pages',
  text: 'A clinical AI platform for cardiology screening. I built the mitral classification service end to end (ONNX ensemble, image quality check, Docker with GPU) and the AI Registry, which manages each AI module’s lifecycle and access, across the Django backend and Next.js frontend.',
  stack: ['FastAPI', 'Django', 'Next.js', 'MLflow'],
  screens: screens.precia,
}

export const moreProjects = [
  {
    title: 'COMPFEST 17',
    role: 'Software Engineering Staff',
    stack: ['React Router', 'NestJS', 'Prisma', 'PostgreSQL'],
    text: 'Event platform for a large student tech festival. I built the points-history API with tests and docs, notification and academy dashboard endpoints, the Academy student dashboard, and the walk-in interview registration and queue flow.',
    repo: 'https://github.com/COMPFEST/furnace',
    screens: screens.compfest,
  },
  {
    title: 'Vessel',
    role: 'Developer',
    stack: ['Next.js', 'TypeScript', 'Rust'],
    text: 'A Web2/Web3 trade-finance platform: invoices become NFTs and funding pools live on-chain while investors transact in rupiah. I built the investor funding flow and the admin business-verification dashboard, and fixed backend funding and invoice-approval error handling.',
    repo: 'https://github.com/MaulRai/vessel',
    screens: screens.vessel,
  },
  {
    title: 'VigilNet',
    role: 'Developer',
    stack: ['React', 'TypeScript', 'Capacitor'],
    text: 'An event safety and SOS platform. I built Bluetooth LE peer-to-peer crowd-density detection as a native Android plugin with a TypeScript bridge, and replaced a placeholder map with a live Leaflet heatmap.',
    repo: 'https://github.com/VigilNet/mobile',
    screens: screens.vigilnet,
  },
]

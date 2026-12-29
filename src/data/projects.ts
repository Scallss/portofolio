import { screens } from '@/data/screens'

// Research is private and unpublished: it never gets a code or weights link.
export const research = {
  title: 'Screening mitral valve disease from paper ECGs',
  meta: 'Research in MLCV Lab, Fasilkom UI',
  digitization: {
    title: 'Paper ECG digitization',
    text: 'Many ECGs exist only as paper printouts. I built a computer vision pipeline that turns a scan into a digital signal, with special handling for places where the printed lines overlap. It was run on 5,626 scans.',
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
    text: 'Heart ultrasound (echocardiography) is not available everywhere, but ECGs are cheap. I trained deep learning models to screen those digital signals for mitral valve disease and compared them with having a model read the scanned picture directly. On 3,626 scans they had never seen, they were about as accurate, about 2x faster on a graphics card (GPU) and 4x on a regular processor (CPU).',
    stack: ['Python', 'PyTorch', 'scikit-learn'],
    limit: 'Single-centre data, not yet validated by practitioners.',
  },
}

/** Thesis tables 4.1 and 4.5. The image model is from an earlier study (mine: false). */
export const screeningModels = [
  { label: 'Reading the scanned picture (earlier study)', mine: false, cpu: 2780, gpu: 324 },
  { label: 'Reading the digital signal, basic version', mine: true, cpu: 645, gpu: 165 },
  { label: 'Reading the digital signal, with overlap handling', mine: true, cpu: 677, gpu: 177 },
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
  text: 'A clinical AI platform that brings medical AI research into clinical workflows. I built the mitral classification service end to end (ONNX ensemble, image quality check, Docker with GPU) and the AI Registry, which manages each AI module’s lifecycle and access, across the Django backend and Next.js frontend.',
  stack: ['FastAPI', 'Django', 'Next.js', 'MLflow'],
  screens: screens.precia,
}

export const moreProjects = [
  {
    title: 'COMPFEST 17',
    role: 'Software Engineering Staff',
    stack: ['React Router', 'NestJS', 'Prisma', 'PostgreSQL'],
    text: 'I built full-stack features for the website of a student-run university tech festival: a dashboard for its IT bootcamp students, with notifications and reward points, and online sign-up and queueing for company job interviews.',
    screens: screens.compfest,
  },
  {
    title: 'Vessel',
    role: 'Developer',
    stack: ['Next.js', 'TypeScript', 'Rust'],
    text: 'A Web2/Web3 trade-finance platform: invoices become NFTs and funding pools live on-chain while investors transact in rupiah. I built the investor funding flow and the admin business-verification dashboard, and fixed backend funding and invoice-approval error handling.',
    screens: screens.vessel,
  },
  {
    title: 'VigilNet',
    role: 'Developer',
    stack: ['React', 'TypeScript', 'Capacitor'],
    text: 'An event safety and SOS platform. I built Bluetooth LE peer-to-peer crowd-density detection as a native Android plugin with a TypeScript bridge, and replaced a placeholder map with a live Leaflet heatmap.',
    screens: screens.vigilnet,
  },
]

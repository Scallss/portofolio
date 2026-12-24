export interface TimelineEntry {
  period: string
  role: string
  org: string
  note?: string
}

/** Newest end date first; education last. */
export const timeline: TimelineEntry[] = [
  {
    period: 'Feb – Oct 2026',
    role: 'AI Research Intern',
    org: 'MLCV Lab, Faculty of Computer Science, UI',
    note: 'Paper ECG digitization, mitral valve screening models, PRECIA',
  },
  {
    period: 'Apr – Nov 2025',
    role: 'Software Engineering Staff',
    org: 'COMPFEST 17',
    note: 'Full-stack work on the event platform',
  },
  {
    period: 'Feb – Jun 2025',
    role: 'Teaching Assistant',
    org: 'Programming Foundations 2, Faculty of Computer Science, UI',
    note: 'Object-oriented programming in Java',
  },
  {
    period: 'Oct 2024 – May 2025',
    role: 'Private Mathematics Tutor',
    org: 'IB Mathematics SL, part-time',
    note: 'Tutored a Grade 12 student one-on-one to a final IB grade of 5/7',
  },
  {
    period: 'Jun 2024 – Jan 2025',
    role: 'Community Service Staff',
    org: 'BEM Fasilkom UI',
    note: 'Led PEDAS, an education fundraiser for faculty staff’s children, and more than doubled its average monthly donations',
  },
  {
    period: 'Aug 2023 – Dec 2026 (expected)',
    role: 'Bachelor of Computer Science',
    org: 'Universitas Indonesia',
  },
]

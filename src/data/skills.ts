import {
  SiDart,
  SiDjango,
  SiDocker,
  SiFastapi,
  SiFlutter,
  SiGithubactions,
  SiLatex,
  SiMlflow,
  SiNestjs,
  SiNextdotjs,
  SiNumpy,
  SiOnnx,
  SiOpencv,
  SiOpenjdk,
  SiPandas,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiPytorch,
  SiReact,
  SiRust,
  SiScikitlearn,
  SiTypescript,
} from '@icons-pack/react-simple-icons'
import { Database, FileSpreadsheet, FileText } from 'lucide-react'
import type { ComponentType, SVGProps } from 'react'

export interface Skill {
  name: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
  /** brand colour of the logo */
  color: string
  ai?: boolean
}

// AI/ML first, then software engineering, then document tools. SQL, Word and
// Excel have no brand logo in Simple Icons, so they use plain glyphs.
export const skills: Skill[] = [
  { name: 'Python', icon: SiPython, color: '#3776AB', ai: true },
  { name: 'PyTorch', icon: SiPytorch, color: '#EE4C2C', ai: true },
  { name: 'scikit-learn', icon: SiScikitlearn, color: '#F7931E', ai: true },
  { name: 'OpenCV', icon: SiOpencv, color: '#5C3EE8', ai: true },
  { name: 'pandas', icon: SiPandas, color: '#150458', ai: true },
  { name: 'NumPy', icon: SiNumpy, color: '#013243', ai: true },
  { name: 'MLflow', icon: SiMlflow, color: '#0194E2', ai: true },
  { name: 'ONNX', icon: SiOnnx, color: '#005CED', ai: true },
  { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
  { name: 'Dart', icon: SiDart, color: '#0175C2' },
  { name: 'Java', icon: SiOpenjdk, color: '#161819' },
  { name: 'Rust', icon: SiRust, color: '#161819' },
  { name: 'SQL', icon: Database, color: '#4F5456' },
  { name: 'Django', icon: SiDjango, color: '#092E20' },
  { name: 'FastAPI', icon: SiFastapi, color: '#009688' },
  { name: 'NestJS', icon: SiNestjs, color: '#E0234E' },
  { name: 'Next.js', icon: SiNextdotjs, color: '#161819' },
  { name: 'React', icon: SiReact, color: '#149ECA' },
  { name: 'Flutter', icon: SiFlutter, color: '#02569B' },
  { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
  { name: 'Prisma', icon: SiPrisma, color: '#2D3748' },
  { name: 'Docker', icon: SiDocker, color: '#2496ED' },
  { name: 'GitHub Actions', icon: SiGithubactions, color: '#2088FF' },
  { name: 'LaTeX', icon: SiLatex, color: '#008080' },
  { name: 'Microsoft Word', icon: FileText, color: '#4F5456' },
  { name: 'Microsoft Excel', icon: FileSpreadsheet, color: '#4F5456' },
]

export const practices = 'Practices: Test-Driven Development, Mutation Testing, Scrum.'

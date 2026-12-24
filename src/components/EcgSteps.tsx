import { research } from '@/data/projects'

// Drawings of the five digitizer steps. The waveform is synthetic: it is drawn
// from these curves, never from a patient signal.
function beat(x: number, y: number, width: number, amp: number) {
  const p = (f: number, dy = 0) => `${(x + f * width).toFixed(1)} ${(y + dy * amp).toFixed(1)}`
  return [
    `L${p(0.1)} Q${p(0.16, -0.2)} ${p(0.22)}`,
    `L${p(0.32)} L${p(0.36, 0.12)} L${p(0.4, -1)} L${p(0.44, 0.28)} L${p(0.48)}`,
    `L${p(0.6)} Q${p(0.7, -0.42)} ${p(0.8)} L${p(1)}`,
  ].join(' ')
}

function wave(x: number, y: number, width: number, amp: number, beats: number) {
  const each = width / beats
  const path = Array.from({ length: beats }, (_, i) => beat(x + i * each, y, each, amp))
  return `M${x} ${y} ${path.join(' ')}`
}

const paperGrid = [
  ...Array.from({ length: 10 }, (_, i) => `M${i * 10} 0V110`),
  ...Array.from({ length: 12 }, (_, i) => `M0 ${i * 10}H90`),
].join(' ')

const trackedPoints: [number, number][] = [
  [0.02, 0],
  [0.16, -0.1],
  [0.32, 0],
  [0.4, -1],
  [0.44, 0.28],
  [0.6, 0],
  [0.7, -0.21],
  [0.9, 0],
]

const ink = { className: 'stroke-foreground', strokeWidth: 1.6 }
const mark = { className: 'stroke-trace', strokeWidth: 1.3, strokeDasharray: '4 4' }

function InkExtraction() {
  return (
    <>
      <path d={paperGrid} stroke="#f2c3bb" strokeWidth={1} />
      <path d={wave(6, 60, 188, 30, 3)} {...ink} />
      <path d="M100 8V102" {...mark} />
    </>
  )
}

function RowsAndColumns() {
  return (
    <>
      {[26, 62, 98].map((y) => (
        <path key={y} d={wave(8, y, 184, 14, 4)} {...ink} />
      ))}
      <path d="M0 40H200 M0 76H200 M100 4V106" {...mark} />
    </>
  )
}

function LeadCrops() {
  return (
    <>
      {[30, 80].map((y) =>
        [6, 72, 138].map((x) => (
          <g key={`${x}-${y}`}>
            <rect x={x} y={y - 22} width={56} height={40} rx={3} className="stroke-trace" />
            <path d={wave(x + 4, y + 4, 48, 16, 1)} {...ink} strokeWidth={1.3} />
          </g>
        )),
      )}
    </>
  )
}

function TraceFollowing() {
  return (
    <>
      <path d={wave(8, 70, 184, 46, 2)} {...ink} />
      {[8, 100].map((x) =>
        trackedPoints.map(([f, dy]) => (
          <circle key={`${x}-${f}`} cx={x + f * 92} cy={70 + dy * 46} r={3} className="fill-trace" />
        )),
      )}
    </>
  )
}

function CalibrationAndOverlaps() {
  return (
    <>
      <path d="M8 66H16V30H34V66H42" {...ink} strokeWidth={1.8} />
      <rect x={103} y={16} width={34} height={84} rx={4} className="fill-trace/15 stroke-trace" />
      <path d={wave(48, 50, 144, 26, 2)} {...ink} />
      <path d={wave(62, 84, 130, 40, 1)} {...ink} />
    </>
  )
}

const drawings = [InkExtraction, RowsAndColumns, LeadCrops, TraceFollowing, CalibrationAndOverlaps]

export function EcgSteps() {
  return (
    <ol className="grid grid-cols-2 gap-3 md:grid-cols-5">
      {research.digitization.steps.map((step, i) => {
        const Drawing = drawings[i]
        return (
          <li
            key={step}
            className="flex flex-col gap-3 rounded-2xl bg-card p-3 last:col-span-2 md:last:col-span-1 lg:p-4"
          >
            <svg
              viewBox="0 0 200 110"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="w-full max-md:max-h-32"
            >
              <Drawing />
            </svg>
            <span className="text-[0.9375rem] leading-snug font-semibold">
              {i + 1}. {step}
            </span>
          </li>
        )
      })}
    </ol>
  )
}

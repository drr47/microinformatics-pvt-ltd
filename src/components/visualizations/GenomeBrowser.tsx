'use client'

// Illustrative genome-browser panel for the home page hero: ruler, gene model,
// coverage track, aligned reads and a variant call. All data is synthetic and
// deterministic (labelled "Demo data"), so server and client renders match.

import { motion, useReducedMotion } from 'framer-motion'

const REF = 'ATGGCTTCAGGACCTGAAGCTGGATCCATGGCAGTCGACT'
const N = REF.length // 40 positions, 10 SVG units each
const CELL = 10
const VARIANT = 24 // index of the called variant
const ALT = 'A'
const START = 43057027 // genomic coordinate of position 0

// Standard genome-viewer base colours (real-world convention, not theme colours)
const BASE: Record<string, string> = { A: '#16a34a', C: '#2563eb', G: '#d97706', T: '#dc2626' }

// Coverage depth per position: smooth hump plus fixed jitter
const depth = Array.from({ length: N }, (_, i) => 24 + Math.round(14 * Math.sin((i / N) * Math.PI) + ((i * 7) % 5)))

// Aligned reads: [row, start, length]; reads spanning VARIANT on odd rows carry the alt base
const reads: [number, number, number][] = [
  [0, 0, 17], [0, 19, 21], [1, 3, 22], [1, 27, 13], [2, 8, 19], [2, 29, 11],
  [3, 0, 10], [3, 12, 24], [4, 6, 15], [4, 22, 18], [5, 15, 20], [6, 1, 14], [6, 18, 22], [7, 10, 23],
]

const Y_RULER = 10
const Y_GENE = 30
const Y_COV = 50
const COV_H = 44
const Y_READS = Y_COV + COV_H + 10
const READ_H = 7
const READ_GAP = 3
const Y_SEQ = Y_READS + 8 * (READ_H + READ_GAP) + 12
const H = Y_SEQ + 8

export function GenomeBrowser() {
  const reduce = useReducedMotion()
  const fade = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.4, delay } }
  const maxDepth = Math.max(...depth)

  return (
    <figure className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-[0_30px_60px_-20px_rgba(15,23,42,0.25)] overflow-hidden">
      {/* toolbar */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-800">
        <div className="min-w-0 font-mono text-xs text-slate-600 dark:text-slate-300 truncate">
          sample_042.bam <span className="text-slate-400 dark:text-slate-500">·</span> chr17:{START.toLocaleString('en-US')}-{(START + N - 1).toLocaleString('en-US')}
        </div>
        <span className="shrink-0 rounded-full bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">Demo data</span>
      </div>

      <svg viewBox={`0 0 ${N * CELL} ${H}`} className="block w-full h-auto px-4 pt-3" role="img" aria-label="Genome browser showing aligned sequencing reads and a called variant">
        {/* ruler */}
        {Array.from({ length: N / 5 + 1 }, (_, k) => k * 5).map((i) => (
          <g key={i}>
            <line x1={i * CELL} x2={i * CELL} y1={Y_RULER + 2} y2={Y_RULER + (i % 10 === 0 ? 7 : 5)} className="stroke-slate-300 dark:stroke-slate-600" strokeWidth={0.6} />
            {i % 10 === 0 && i < N && (
              <text x={i * CELL + 1.5} y={Y_RULER} fontSize={5.5} className="fill-slate-400 dark:fill-slate-500 font-mono">{(START + i).toLocaleString('en-US')}</text>
            )}
          </g>
        ))}

        {/* gene model: intron line with two exons */}
        <line x1={0} x2={N * CELL} y1={Y_GENE + 4} y2={Y_GENE + 4} className="stroke-slate-300 dark:stroke-slate-600" strokeWidth={0.8} />
        <rect x={30} y={Y_GENE} width={130} height={8} rx={1.5} className="fill-slate-700 dark:fill-slate-300" />
        <rect x={210} y={Y_GENE} width={150} height={8} rx={1.5} className="fill-slate-700 dark:fill-slate-300" />
        <text x={2} y={Y_GENE + 6.5} fontSize={5.5} className="fill-slate-400 dark:fill-slate-500">gene</text>

        {/* coverage track; the variant column shows the alt-allele share */}
        {depth.map((d, i) => {
          const h = (d / maxDepth) * COV_H
          const isVar = i === VARIANT
          return (
            <motion.g key={i} {...fade(0.15 + i * 0.012)}>
              <rect x={i * CELL + 1} y={Y_COV + COV_H - h} width={CELL - 2} height={h} className={isVar ? 'fill-slate-300 dark:fill-slate-600' : 'fill-slate-200 dark:fill-slate-700'} />
              {isVar && <rect x={i * CELL + 1} y={Y_COV + COV_H - h * 0.47} width={CELL - 2} height={h * 0.47} fill={BASE[ALT]} />}
            </motion.g>
          )
        })}

        {/* highlight column through reads */}
        <rect x={VARIANT * CELL} y={Y_COV - 2} width={CELL} height={Y_SEQ - Y_COV + 4} className="fill-emerald-500/10 stroke-emerald-500/40" strokeWidth={0.5} />

        {/* aligned reads */}
        {reads.map(([row, s, len], k) => {
          const y = Y_READS + row * (READ_H + READ_GAP)
          const carries = s <= VARIANT && VARIANT < s + len && row % 2 === 1
          return (
            <motion.g key={k} {...fade(0.5 + k * 0.05)}>
              <rect x={s * CELL} y={y} width={len * CELL - 1} height={READ_H} rx={1.5} className="fill-slate-300/80 dark:fill-slate-600/80" />
              {carries && <rect x={VARIANT * CELL + 1} y={y} width={CELL - 2} height={READ_H} fill={BASE[ALT]} />}
            </motion.g>
          )
        })}

        {/* reference sequence */}
        {REF.split('').map((b, i) => (
          <text key={i} x={i * CELL + CELL / 2} y={Y_SEQ} fontSize={7} textAnchor="middle" fontWeight={600} className="font-mono" fill={BASE[b]}>{b}</text>
        ))}
      </svg>

      {/* variant call summary */}
      <motion.figcaption {...fade(1.2)} className="m-4 mt-2 grid grid-cols-3 gap-px rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-200 dark:bg-slate-800 text-xs">
        {[
          ['Variant', `chr17:${(START + VARIANT).toLocaleString('en-US')} ${REF[VARIANT]}>${ALT}`],
          ['Depth · VAF', `${depth[VARIANT]}× · 0.47`],
          ['Model score', '0.94'],
        ].map(([k, v]) => (
          <div key={k} className="bg-white dark:bg-slate-900 px-3 py-2.5">
            <div className="text-slate-500 dark:text-slate-400">{k}</div>
            <div className="mt-0.5 font-mono font-medium text-slate-900 dark:text-white truncate">{v}</div>
          </div>
        ))}
      </motion.figcaption>
    </figure>
  )
}

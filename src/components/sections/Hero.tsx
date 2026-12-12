'use client'

// Home page sections: hero, stats, divisions, course preview, learning path, call to action.

import { motion, useReducedMotion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { GenomeBrowser } from '@/components/visualizations/GenomeBrowser'
import { courses } from '@/lib/courses'

const container = 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'
const eyebrow = 'text-sm font-semibold text-emerald-700 dark:text-emerald-400'
const h2 = 'mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-white'
const primaryBtn = 'inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-base font-semibold text-white shadow-sm hover:bg-emerald-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 transition-colors'
const textLink = 'group inline-flex items-center gap-1.5 font-semibold text-slate-900 dark:text-white hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors'

const backers = [
  { name: 'NIC Faisalabad', role: 'Incubated' },
  { name: 'Ignite', role: 'Funded' },
  { name: 'Beaconhouse International College', role: 'Partner' },
  { name: 'Government of Pakistan', role: 'Recognized' },
]

export function Hero() {
  const reduce = useReducedMotion()
  const rise = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay } }

  return (
    <section className="relative overflow-hidden bg-white dark:bg-slate-950">
      {/* faint grid, faded out toward the edges */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-50 dark:opacity-25 [background-image:linear-gradient(to_right,rgb(148_163_184/0.15)_1px,transparent_1px),linear-gradient(to_bottom,rgb(148_163_184/0.15)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
      />
      <div className={`relative ${container} pt-14 pb-20 lg:pt-24 lg:pb-28`}>
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 min-w-0">
            <motion.p {...rise(0)} className={eyebrow}>Bio-IT &amp; Healthcare AI · Faisalabad, Pakistan</motion.p>
            <motion.h1 {...rise(0.08)} className="mt-4 text-[2.5rem] leading-[1.08] sm:text-5xl lg:text-6xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Bridging life sciences with <span className="text-emerald-600 dark:text-emerald-400">advanced computing</span>.
            </motion.h1>
            <motion.p {...rise(0.16)} className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-xl">
              Microinformatics trains the next generation of bioinformaticians, AI researchers and healthcare innovators, and builds the tools they use.
            </motion.p>
            <motion.div {...rise(0.24)} className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7">
              <Link href="/courses#apply" className={primaryBtn}>
                Explore courses <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/genomics" className={`${textLink} justify-center sm:justify-start py-2`}>
                View interactive genomics <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </motion.div>

            <motion.dl {...rise(0.32)} className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 gap-x-6 gap-y-5">
              {backers.map((b) => (
                <div key={b.name}>
                  <dt className="text-xs font-medium uppercase tracking-wider text-slate-400 dark:text-slate-500">{b.role}</dt>
                  <dd className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">{b.name}</dd>
                </div>
              ))}
            </motion.dl>
          </div>

          <motion.div {...(reduce ? {} : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: 0.2 } })} className="lg:col-span-6 min-w-0">
            <GenomeBrowser />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

const stats = [
  { value: '100+', label: 'Students trained' },
  { value: '15+', label: 'Research publications' },
  { value: '3', label: 'Incubation centers' },
  { value: '5+', label: 'AI models deployed' },
]

export function Stats() {
  return (
    <section className="border-y border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
      <dl className={`${container} grid grid-cols-2 lg:grid-cols-4`}>
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`flex flex-col-reverse py-10 lg:py-12 px-4 sm:px-6 ${i % 2 === 1 ? 'border-l' : ''} ${i >= 2 ? 'border-t lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''} border-slate-200 dark:border-slate-800`}
          >
            <dt className="mt-2 text-sm text-slate-600 dark:text-slate-400">{s.label}</dt>
            <dd className="text-4xl lg:text-5xl font-semibold tracking-tight text-slate-900 dark:text-white">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

const divisions = [
  { title: 'Computational Biology & Bioinformatics', desc: 'NGS analysis, multiomics, computer-aided drug design and cheminformatics, taught and practised on real data.', href: '/genomics', tags: ['WGS / WES', 'Multiomics', 'CADD', 'Cheminformatics'] },
  { title: 'AI / ML for Healthcare', desc: 'Machine-learning diagnostics, generative AI and prompt engineering applied to biology and medicine.', href: '/ai-ml', tags: ['ML diagnostics', 'Generative AI', 'Prompt engineering'] },
  { title: 'AI Center of Excellence', desc: 'A flagship center in Pakistan for medical AI research, drug discovery and industry partnerships.', href: '/ai-center', tags: ['Research', 'Drug discovery', 'Partnerships'] },
]

export function Services() {
  return (
    <section className="py-20 lg:py-28 bg-white dark:bg-slate-950">
      <div className={container}>
        <div className="max-w-2xl">
          <p className={eyebrow}>What we do</p>
          <h2 className={h2}>Three divisions, from the classroom to the lab.</h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">For undergraduates, researchers and industry professionals working across bioinformatics, AI and digital health.</p>
        </div>

        <div className="mt-14 grid md:grid-cols-3 border-t border-slate-200 dark:border-slate-800">
          {divisions.map((d, i) => (
            <Link
              key={d.title}
              href={d.href}
              className={`group flex flex-col pt-8 pb-10 md:px-8 md:first:pl-0 md:last:pr-0 ${i > 0 ? 'border-t md:border-t-0 md:border-l' : ''} border-slate-200 dark:border-slate-800`}
            >
              <span className="font-mono text-sm text-slate-400 dark:text-slate-500">0{i + 1}</span>
              <h3 className="mt-4 text-xl font-semibold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">{d.title}</h3>
              <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed flex-1">{d.desc}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {d.tags.map((t) => (
                  <li key={t} className="rounded-full border border-slate-200 dark:border-slate-700 px-3 py-1 text-xs font-medium text-slate-600 dark:text-slate-300">{t}</li>
                ))}
              </ul>
              <span className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

const FEATURED = ['ngs', 'ai-ml', 'python-bio']

export function Courses() {
  const featured = courses.filter((c) => FEATURED.includes(c.id))
  return (
    <section className="py-20 lg:py-28 bg-slate-50 dark:bg-slate-900/50 border-y border-slate-200 dark:border-slate-800">
      <div className={container}>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className={eyebrow}>Courses</p>
            <h2 className={h2}>Hands-on programs, beginner to advanced.</h2>
          </div>
          <Link href="/courses" className={textLink}>
            All {courses.length} courses <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {featured.map((c) => (
            <Link
              key={c.id}
              href="/courses"
              className="group flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 hover:border-emerald-600/50 hover:shadow-lg hover:shadow-slate-900/5 transition-all"
            >
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span>{c.level}</span><span aria-hidden>·</span><span>{c.duration}</span>
              </div>
              <h3 className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">{c.title}</h3>
              <p className="mt-2 text-slate-600 dark:text-slate-300 leading-relaxed flex-1">{c.desc}</p>
              <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-900 dark:text-white">{c.price}</span>
                <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition-all" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

const path = [
  { step: 'Learn', title: 'Take a course', desc: 'Structured programs in NGS, multiomics, Python and healthcare AI, taught on real datasets.', href: '/courses', cta: 'Browse courses' },
  { step: 'Practise', title: 'Join an internship', desc: 'Work on live projects with mentors and build a portfolio you can show employers.', href: '/courses#internship', cta: 'Apply for internship' },
  { step: 'Research', title: 'Publish with the AI Center', desc: 'Contribute to medical AI and drug-discovery research with our partners.', href: '/ai-center', cta: 'See the AI Center' },
]

export function Path() {
  return (
    <section className="py-20 lg:py-28 bg-white dark:bg-slate-950">
      <div className={container}>
        <div className="max-w-2xl">
          <p className={eyebrow}>Your path</p>
          <h2 className={h2}>From your first script to published research.</h2>
        </div>
        <ol className="mt-14 grid md:grid-cols-3 gap-10 md:gap-8">
          {path.map((p, i) => (
            <li key={p.step}>
              <div className="flex items-center gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-sm font-semibold text-white">{i + 1}</span>
                <span className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">{p.step}</span>
                {i < path.length - 1 && <span aria-hidden className="hidden md:block h-px flex-1 bg-slate-200 dark:bg-slate-800" />}
              </div>
              <h3 className="mt-5 text-xl font-semibold text-slate-900 dark:text-white">{p.title}</h3>
              <p className="mt-2 text-slate-600 dark:text-slate-300 leading-relaxed">{p.desc}</p>
              <Link href={p.href} className={`${textLink} mt-4 text-sm`}>
                {p.cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function CTA() {
  return (
    <section className="pb-20 lg:pb-28 bg-white dark:bg-slate-950">
      <div className={container}>
        <div className="relative overflow-hidden rounded-3xl bg-slate-900 ring-1 ring-slate-800 px-6 py-14 sm:px-12 lg:px-16 lg:py-20">
          <div aria-hidden className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl" />
          <div className="relative grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">Start your career in bioinformatics and healthcare AI.</h2>
              <p className="mt-4 text-lg text-slate-300 max-w-2xl">Programs, mentorship and a research community for students, researchers and professionals.</p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 lg:justify-end">
              <Link href="/courses#apply" className={`${primaryBtn} focus-visible:ring-offset-slate-900`}>Apply now</Link>
              <Link href="/contact" className="inline-flex items-center justify-center rounded-xl px-6 py-3.5 text-base font-semibold text-white ring-1 ring-inset ring-white/25 hover:bg-white/10 transition-colors">Talk to us</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

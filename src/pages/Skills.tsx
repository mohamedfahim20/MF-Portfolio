import { useState } from 'react'
import { motion } from 'framer-motion'
import { skillGroups } from '../data/skills'
import { useTitle } from '../hooks/useTitle'
import Heading from '../components/Heading'
import Reveal from '../components/Reveal'

export default function Skills() {
  useTitle('Skills', 'Programming, frontend, backend, design, IoT and professional skills.')
  const [filter, setFilter] = useState('All')
  const shown = skillGroups.filter((g) => filter === 'All' || g.title === filter)
  return (
    <>
      <Heading title="Skills" sub="The languages, tools and habits I work with. Pick a category to focus on it." />
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter skills">
        {['All', ...skillGroups.map((g) => g.title)].map((t) => (
          <button key={t} type="button" aria-pressed={filter === t} onClick={() => setFilter(t)}
            className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors ${filter === t ? 'border-mint bg-mint text-forest' : 'border-leaf/40 text-sage hover:text-white'}`}>
            {t}
          </button>
        ))}
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((g, i) => (
          <Reveal key={g.title} delay={i * 0.05}>
            <section className="glass lift h-full p-6">
              <g.icon className="size-8 text-mint" aria-hidden="true" />
              <h2 className="mt-4 text-lg font-semibold">{g.title}</h2>
              <ul className="mt-4 space-y-3">
                {g.skills.map((s, n) => (
                  <li key={s.name} className="group">
                    <div className="flex justify-between gap-3 text-sm">
                      <span>{s.name}</span>
                      {s.note && <span className="text-sage">{s.note}</span>}
                    </div>
                    {/* Decorative line, equal for every skill: it does not rate proficiency. */}
                    <div className="mt-1.5 h-px bg-leaf/20" aria-hidden="true">
                      <motion.div className="h-px origin-left bg-gradient-to-r from-leaf to-mint group-hover:h-0.5"
                        initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: n * 0.08 }} />
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        ))}
      </div>
    </>
  )
}

import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { jobs } from '../data/experience'
import { hackathonCount } from '../data/achievements'
import { useTitle } from '../hooks/useTitle'
import Picture from '../components/Picture'
import ResumeButton from '../components/ResumeButton'
import Reveal from '../components/Reveal'

const labels = [
  ['Figma', 'left-0 top-[14%]', '0s'],
  ['JavaScript', 'right-0 top-[24%]', '1.2s'],
  ['Arduino', 'left-0 bottom-[20%]', '2.1s'],
  ['Python', 'right-[4%] bottom-[10%]', '3s'],
]

function Roles() {
  const [i, setI] = useState(0)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setI((n) => (n + 1) % profile.roles.length), 2600)
    return () => clearInterval(t)
  }, [reduce])
  return (
    <p className="mt-4 flex h-16 items-center text-xl font-medium text-mint sm:h-10 sm:text-2xl">
      <span className="sr-only">{profile.roles.join(', ')}</span>
      <AnimatePresence mode="wait">
        <motion.span key={i} aria-hidden="true" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }}>
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </p>
  )
}

export default function Home() {
  useTitle('Home', 'Mohamed Fahim M: Computer Science and Design student, UI/UX designer and frontend developer.')
  const stats = [
    [jobs.length, 'Internships', '/experience'],
    [projects.length, 'Featured projects', '/projects'],
    [hackathonCount, 'Hackathons', '/achievements'],
  ] as const

  return (
    <>
      <section className="relative grid items-center gap-12 py-12 lg:min-h-[calc(100dvh-13rem)] lg:grid-cols-2">
        <div className="dots pointer-events-none absolute inset-0 -z-10" />
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
          <p className="text-lg text-sage">Hello, I'm</p>
          <h1 className="mt-2 text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl lg:text-[5.25rem]">Mohamed Fahim</h1>
          <Roles />
          <p className="mt-4 max-w-md text-sage">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap items-start gap-3">
            <Link to="/projects" className="btn btn-solid">Explore My Work <ArrowRight className="size-4" /></Link>
            <ResumeButton />
          </div>
        </motion.div>

        <motion.div className="relative mx-auto aspect-square w-full max-w-[30rem]" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>
          <div className="absolute inset-[18%] rounded-full bg-leaf/25 blur-3xl" />
          <div className="absolute inset-0 overflow-hidden rounded-full">
          <svg className="orbit h-full w-full text-leaf" viewBox="0 0 400 400" fill="none" aria-hidden="true">
            <circle cx="200" cy="200" r="184" stroke="currentColor" strokeOpacity=".45" />
            <circle cx="200" cy="200" r="162" stroke="currentColor" strokeOpacity=".3" strokeDasharray="3 9" />
            <circle cx="384" cy="200" r="6" fill="#A5E6B5" />
            <circle cx="70" cy="70" r="4" fill="#5CBA7B" />
          </svg>
          </div>
          <div className="absolute inset-[13%] rounded-full border border-mint/60 p-2">
            <Picture src="/images/profile.jpg" alt="Portrait of Mohamed Fahim" eager className="h-full w-full rounded-full" />
          </div>
          {labels.map(([text, pos, delay]) => (
            <span key={text} className={`float glass absolute ${pos} !rounded-full px-4 py-2 text-xs font-medium sm:text-sm`} style={{ animationDelay: delay }}>{text}</span>
          ))}
        </motion.div>
      </section>

      <Reveal>
        <section aria-label="At a glance" className="grid grid-cols-3 divide-x divide-leaf/30 border-y border-leaf/30">
          {stats.map(([n, label, to]) => (
            <Link key={label} to={to} className="px-2 py-7 text-center transition-colors hover:bg-moss/60">
              <span className="block text-4xl font-semibold text-mint md:text-5xl">{n}</span>
              <span className="mt-1 block text-xs text-sage sm:text-sm">{label}</span>
            </Link>
          ))}
        </section>
      </Reveal>
    </>
  )
}

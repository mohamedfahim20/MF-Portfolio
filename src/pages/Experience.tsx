import { useRef, useState } from 'react'
import { motion, useScroll } from 'framer-motion'
import { Award } from 'lucide-react'
import { jobs, type Job } from '../data/experience'
import { useTitle } from '../hooks/useTitle'
import Heading from '../components/Heading'
import Reveal from '../components/Reveal'
import Lightbox from '../components/Lightbox'

function Certificate({ job }: { job: Job }) {
  const [view, setView] = useState<{ src: string | null } | null>(null)
  const file = job.certificate.split('/').pop()!
  function open() {
    const img = new Image()
    img.onload = () => setView({ src: job.certificate })
    img.onerror = () => setView({ src: null })
    img.src = job.certificate
  }
  return (
    <>
      <button type="button" onClick={open} className="btn btn-line mt-5"><Award className="size-4" /> View certificate</button>
      {view && <Lightbox src={view.src} alt={`${job.company} certificate`} file={file} onClose={() => setView(null)} />}
    </>
  )
}

export default function Experience() {
  useTitle('Experience', 'UI/UX design and robotics internships.')
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
  return (
    <>
      <Heading title="Experience" />
      <ol ref={ref} className="relative max-w-3xl">
        <span className="absolute bottom-0 left-2 top-0 w-px bg-leaf/25" aria-hidden="true" />
        <motion.span className="absolute bottom-0 left-2 top-0 w-px origin-top bg-mint" style={{ scaleY: scrollYProgress }} aria-hidden="true" />
        {jobs.map((j) => (
          <li key={j.company} className="relative pb-10 pl-10 last:pb-0">
            <span className="absolute left-0 top-8 size-4 rounded-full border-4 border-forest bg-mint ring-1 ring-leaf" />
            <Reveal>
              <div className="glass lift p-6 md:p-8">
                {j.period && <p className="text-sm text-mint">{j.period}</p>}
                <h2 className="mt-1 text-2xl font-semibold">{j.role}</h2>
                <p className="text-sage">{j.company}, {j.place}</p>
                {j.grade && <p className="mt-3 inline-block rounded-full bg-mint px-3 py-1 text-xs font-semibold text-forest">{j.grade}</p>}
                {j.points.length > 0 && (
                  <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-sage marker:text-leaf">
                    {j.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                )}
                <div><Certificate job={j} /></div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </>
  )
}

import { GraduationCap } from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile } from '../data/profile'
import { jobs } from '../data/experience'
import { useTitle } from '../hooks/useTitle'
import Heading from '../components/Heading'
import Picture from '../components/Picture'
import Reveal from '../components/Reveal'

export default function About() {
  useTitle('About', 'Education, journey, interests and strengths of Mohamed Fahim M.')
  const journey = [
    ...jobs.map((j) => ({ title: j.role, text: `${j.company}, ${j.place}${j.period ? `. ${j.period}` : ''}` })),
  ]
  const chips = (list: string[]) => (
    <ul className="flex flex-wrap gap-2">
      {list.map((x) => <li key={x} className="rounded-full border border-leaf/40 bg-pine px-4 py-2 text-sm">{x}</li>)}
    </ul>
  )
  return (
    <>
      <Heading title="About me" />
      <div className="grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <Picture src="/images/profile.jpg" alt="Portrait of Mohamed Fahim" zoom className="mx-auto aspect-[4/5] max-w-sm rounded-t-full rounded-b-3xl border border-leaf/50" />
        </Reveal>
        <div className="space-y-12 lg:col-span-8">
          <Reveal><p className="max-w-2xl text-lg leading-relaxed text-sage md:text-xl">{profile.about}</p></Reveal>
          <Reveal>
            <section className="glass flex flex-col gap-4 p-6 sm:flex-row sm:items-center">
              <GraduationCap className="size-10 shrink-0 text-mint" aria-hidden="true" />
              <div>
                <h2 className="text-xl font-semibold">{profile.education.degree}</h2>
                <p className="text-sage">{profile.education.school}</p>
                <p className="text-sm text-mint">{profile.education.year}</p>
              </div>
            </section>
          </Reveal>
          <Reveal>
            <h2 className="mb-4 text-2xl font-semibold">Professional journey</h2>
            <ul className="border-l border-leaf/50">
              {journey.map((j) => (
                <li key={j.text} className="relative pb-6 pl-6 last:pb-0">
                  <span className="absolute -left-1.5 top-2 size-3 rounded-full bg-mint" />
                  <h3 className="font-medium">{j.title}</h3>
                  <p className="text-sm text-sage">{j.text}</p>
                </li>
              ))}
            </ul>
            <Link to="/experience" className="mt-5 inline-block text-sm text-mint underline underline-offset-4">See full experience</Link>
          </Reveal>
          <Reveal><h2 className="mb-4 text-2xl font-semibold">Interests</h2>{chips(profile.interests)}</Reveal>
          <Reveal><h2 className="mb-4 text-2xl font-semibold">Strengths</h2>{chips(profile.strengths)}</Reveal>
        </div>
      </div>
    </>
  )
}

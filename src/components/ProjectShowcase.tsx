import { Link } from 'react-router-dom'
import { ArrowRight, FolderGit2 } from 'lucide-react'
import type { Project } from '../data/projects'
import Picture from './Picture'
import LinkButton from './LinkButton'
import Reveal from './Reveal'

/** Alternates sides: odd rows put the image on the right, even rows on the left. */
export default function ProjectShowcase({ project, index }: { project: Project; index: number }) {
  const imageRight = index % 2 === 0
  const showFullImage = project.slug === 'visual-stock-ai'
  return (
    <Reveal>
      <article className="grid items-center gap-8 border-t border-leaf/25 py-12 lg:grid-cols-12 lg:gap-12 lg:py-20">
        <div className={`lg:col-span-7 ${imageRight ? 'lg:order-2' : ''}`}>
          <div className="lift rounded-3xl border border-leaf/35 bg-pine p-2">
            <Picture
              src={project.image}
              alt={`${project.title} screenshot`}
              zoom
              fit={showFullImage ? 'contain' : 'cover'}
              className={`${showFullImage ? 'aspect-[626/290] flex items-center justify-center' : 'aspect-[16/10]'} rounded-2xl`}
            />
          </div>
        </div>
        <div className="min-w-0 lg:col-span-5">
          <h2 className="text-3xl font-semibold tracking-tight">{project.title}</h2>
          <p className="mt-1 text-mint">{project.tagline}</p>
          <p className="mt-4 text-sage">{project.description}</p>
          <ul className="mt-5 grid gap-x-4 gap-y-1.5 text-sm sm:grid-cols-2">
            {project.features.map((f) => (
              <li key={f} className="border-l border-leaf pl-3">{f}</li>
            ))}
          </ul>
          <Tech list={project.technologies} />
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to={`/projects/${project.slug}`} className="btn btn-solid">View Project <ArrowRight className="size-4" /></Link>
            <LinkButton href={project.github} what="link"><FolderGit2 className="size-4" /> GitHub</LinkButton>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export function Tech({ list }: { list: string[] }) {
  if (!list.length) return <p className="mt-5 text-sm text-sage">Technology stack to be added.</p>
  return (
    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
      {list.map((t) => <li key={t} className="rounded-full border border-leaf/40 px-3 py-1 text-xs text-mint">{t}</li>)}
    </ul>
  )
}

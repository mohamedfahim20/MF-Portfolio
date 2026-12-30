import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, FolderGit2 } from 'lucide-react'
import { projects } from '../data/projects'
import { useTitle } from '../hooks/useTitle'
import Picture from '../components/Picture'
import LinkButton from '../components/LinkButton'
import { Tech } from '../components/ProjectShowcase'
import NotFound from './NotFound'

export default function ProjectDetail() {
  const { slug } = useParams()
  const index = projects.findIndex((p) => p.slug === slug)
  if (index < 0) return <NotFound />
  return <Detail index={index} />
}

function Detail({ index }: { index: number }) {
  const p = projects[index]
  const next = projects[(index + 1) % projects.length]
  const showFullImage = p.slug === 'visual-stock-ai'
  useTitle(p.title, p.description)
  return (
    <article>
      <Link to="/projects" className="mb-8 inline-flex items-center gap-2 text-sm text-mint"><ArrowLeft className="size-4" /> All projects</Link>
      <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">{p.title}</h1>
      <p className="mt-2 text-lg text-mint">{p.tagline}</p>
      <div className="mt-8 rounded-3xl border border-leaf/35 bg-pine p-2">
        <Picture
          key={p.slug}
          src={p.image}
          alt={`${p.title} screenshot`}
          zoom
          eager
          fit={showFullImage ? 'contain' : 'cover'}
          className={`${showFullImage ? 'aspect-[626/290] flex items-center justify-center' : 'aspect-[16/9]'} rounded-2xl`}
        />
      </div>
      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold">Overview</h2>
          <p className="mt-3 text-sage">{p.description}</p>
          <Tech list={p.technologies} />
          <div className="mt-6 flex flex-wrap gap-3">
            <LinkButton href={p.github} what="link"><FolderGit2 className="size-4" /> GitHub</LinkButton>
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-semibold">Main features</h2>
          <ul className="mt-3 divide-y divide-leaf/20">
            {p.features.map((f) => <li key={f} className="flex gap-3 py-3"><Check className="size-5 shrink-0 text-mint" aria-hidden="true" />{f}</li>)}
          </ul>
        </div>
      </div>
      <Link to={`/projects/${next.slug}`} className="glass lift mt-14 flex items-center justify-between gap-4 p-6">
        <span><span className="block text-sm text-sage">Next project</span><span className="text-xl font-semibold">{next.title}</span></span>
        <ArrowRight className="size-6 shrink-0 text-mint" />
      </Link>
    </article>
  )
}

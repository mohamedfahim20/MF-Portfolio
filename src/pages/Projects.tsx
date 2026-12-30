import { projects } from '../data/projects'
import { useTitle } from '../hooks/useTitle'
import Heading from '../components/Heading'
import ProjectShowcase from '../components/ProjectShowcase'

export default function Projects() {
  useTitle('Projects', 'Visual Stock AI and PulseGuard AI, projects by Mohamed Fahim M.')
  return (
    <>
      <Heading title="Projects" sub="Two ideas, one for local shopping and one for heart patients." />
      {projects.map((p, i) => <ProjectShowcase key={p.slug} project={p} index={i} />)}
    </>
  )
}

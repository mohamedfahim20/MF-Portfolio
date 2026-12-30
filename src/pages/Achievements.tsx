import { achievements } from '../data/achievements'
import { Award as AwardIcon } from 'lucide-react'
import { useTitle } from '../hooks/useTitle'
import Heading from '../components/Heading'
import Picture from '../components/Picture'
import Reveal from '../components/Reveal'

export default function Achievements() {
  useTitle('Achievements', 'Awards, certifications and hackathons.')
  return (
    <>
      <Heading title="Achievements and certifications" sub="Select a certificate to view it larger." />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.map((a, i) => (
          <Reveal key={a.title} delay={(i % 3) * 0.08} className={i === 0 ? 'sm:col-span-2 lg:col-span-3' : ''}>
            <article className={`glass lift flex h-full flex-col overflow-hidden ${a.fullScreenLightbox ? 'border-leaf/55 bg-pine shadow-lg shadow-forest/30' : ''}`}>
              <Picture
                src={a.image}
                alt={`${a.title} certificate`}
                zoom
                fit="contain"
                intrinsicSize
                zoomLabel={a.certificateActionLabel}
                fullScreen={a.fullScreenLightbox}
                className="bg-forest"
              />
              <div className="flex-1 border-t border-leaf/25 p-5">
                <p className="flex items-center gap-2 text-sm text-mint">
                  {a.kind === 'Award' && <AwardIcon className="size-4" aria-hidden="true" />}
                  {a.kind}
                </p>
                <h2 className={`mt-1 font-semibold leading-snug ${a.certificateActionLabel ? 'text-xl' : 'text-lg'}`}>{a.title}</h2>
                <p className="mt-1 text-sm text-sage">{a.detail}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </>
  )
}

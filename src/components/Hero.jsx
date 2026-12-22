import { PROFILE } from '../data/portfolio'
import ExternalLink from './ExternalLink'
import Portrait from './Portrait'

export default function Hero() {
  return (
    <section id="top" className="bg-night text-canvas">
      <Portrait />
      <div className="shell py-7 lg:py-8 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="heading text-[1.6rem] sm:text-3xl xl:text-[2.4rem] max-w-[24em]">
            {PROFILE.headline}
          </p>
        </div>
        <div className="lg:col-span-5">
          <p className="text-base leading-relaxed text-ash">
            {PROFILE.role}, {PROFILE.location}. {PROFILE.summary}
          </p>
          <div className="mt-5 grid grid-cols-2 sm:flex sm:flex-wrap gap-3">
            <a
              href="#work"
              className="btn col-span-2 bg-sun border-sun text-night hover:bg-canvas hover:border-canvas"
            >
              View work
            </a>
            <a href={PROFILE.cvUrl} download className="btn hover:bg-canvas hover:text-night">
              General CV
            </a>
            <a
              href={PROFILE.researchCvUrl}
              download
              className="btn hover:bg-canvas hover:text-night"
            >
              Research CV
            </a>
          </div>
          <div className="mt-2 flex flex-wrap gap-x-6">
            <ExternalLink href={PROFILE.github}>GitHub</ExternalLink>
            <ExternalLink href={PROFILE.linkedin}>LinkedIn</ExternalLink>
            <ExternalLink href={PROFILE.orcid}>ORCID</ExternalLink>
          </div>
        </div>
      </div>
    </section>
  )
}

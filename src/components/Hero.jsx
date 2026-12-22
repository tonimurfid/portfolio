import { HERO_HIGHLIGHTS, PROFILE } from '../data/portfolio'
import { typeset } from '../lib/format'
import ExternalLink from './ExternalLink'

export default function Hero() {
  return (
    <section id="top" className="pt-8 sm:pt-10">
      <div className="shell">
        <h1 className="hero-name text-ink">{PROFILE.name}</h1>

        <div className="mt-8 lg:mt-10 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          <div className="md:col-span-6 lg:col-span-5 flex flex-col">
            <p className="font-display text-2xl lg:text-[1.75rem] font-semibold leading-tight tracking-[-0.02em] text-accent">
              {PROFILE.role}
            </p>
            <p className="mt-1 text-base text-muted">{PROFILE.location}</p>

            <p className="mt-6 max-w-[34rem] text-xl lg:text-[1.375rem] font-medium leading-snug text-ink">
              {PROFILE.headline}
            </p>
            <p className="mt-3 max-w-[34rem] text-base leading-relaxed text-muted">
              {PROFILE.summary}
            </p>

            <div className="mt-7 grid grid-cols-2 lg:flex lg:flex-wrap gap-3">
              <a href="#work" className="btn btn-solid col-span-2">
                View work
              </a>
              <a href={PROFILE.cvUrl} download className="btn">
                General CV
              </a>
              <a href={PROFILE.researchCvUrl} download className="btn">
                Research CV
              </a>
            </div>

            <div className="mt-3 flex flex-wrap gap-x-6">
              <ExternalLink href={PROFILE.github}>GitHub</ExternalLink>
              <ExternalLink href={PROFILE.linkedin}>LinkedIn</ExternalLink>
              <ExternalLink href={PROFILE.orcid}>ORCID</ExternalLink>
              <a href={`mailto:${PROFILE.email}`} className="text-link">
                Email
              </a>
            </div>
          </div>

          <figure className="md:col-span-6 lg:col-span-7 flex flex-col">
            <img
              src={PROFILE.photoUrl}
              alt={PROFILE.name}
              width="1152"
              height="648"
              fetchPriority="high"
              className="w-full aspect-[4/3] md:aspect-auto md:h-0 md:min-h-[20rem] md:grow lg:min-h-[24rem] object-cover object-[52%_30%] bg-surface"
            />
            <figcaption className="mt-3 text-sm text-muted">{PROFILE.photoCaption}</figcaption>
          </figure>
        </div>

        <ul className="mt-10 lg:mt-12 border-t-2 border-ink grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-rule">
          {HERO_HIGHLIGHTS.map((item) => (
            <li key={item.value} className="md:px-6 md:first:pl-0 md:last:pr-0">
              <a href={item.href} className="group block py-5 lg:py-6">
                <span className="block font-display text-3xl lg:text-4xl font-semibold tracking-[-0.03em] text-ink group-hover:text-accent transition-colors">
                  {typeset(item.value)}
                </span>
                <span className="mt-1.5 block text-sm leading-relaxed text-muted group-hover:text-ink transition-colors">
                  {item.label}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

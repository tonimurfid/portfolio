import { PROFILE, PUBLICATIONS, RESEARCH_INTERESTS } from '../data/portfolio'
import { typeset } from '../lib/format'
import DomainShiftChart from './DomainShiftChart'
import ExternalLink from './ExternalLink'

export default function Research() {
  const [accepted, ...submitted] = PUBLICATIONS

  return (
    <section id="research" className="bg-canvas">
      <div className="shell py-16 lg:py-24">
        <h2 className="display text-[14vw] lg:text-[9vw]">Research</h2>
        <div className="mt-6 flex flex-wrap gap-x-8">
          <ExternalLink href={PROFILE.researchCvUrl}>Research CV (PDF)</ExternalLink>
          <ExternalLink href={PROFILE.orcid}>ORCID {PROFILE.orcidId}</ExternalLink>
        </div>

        <article className="mt-10 lg:mt-14 border-t-2 border-night pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
          <div className="lg:col-span-8">
            <h3 className="heading text-3xl sm:text-5xl xl:text-6xl">{accepted.title}</h3>
          </div>
          <div className="lg:col-span-4 text-base leading-relaxed">
            <p className="font-bold">
              {accepted.status}, {accepted.date}. First author.
            </p>
            <p className="mt-1">{accepted.venue}</p>
            <p className="mt-1 text-muted">{accepted.authors}</p>
            <p className="mt-4 text-muted">{typeset(accepted.summary)}</p>
            <ExternalLink href={accepted.linkUrl} className="text-link mt-2">
              {accepted.linkLabel}
            </ExternalLink>
          </div>
        </article>

        <div className="mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-12 gap-y-10">
          {submitted.map((paper) => (
            <article key={paper.title} className="border-t border-control pt-5">
              <h3 className="heading text-2xl lg:text-3xl leading-[1.1]">{paper.title}</h3>
              <p className="mt-4 text-base font-bold">
                {paper.status}, {paper.date}
              </p>
              <p className="mt-1 text-base">{paper.venue}</p>
              <p className="mt-1 text-base text-muted">{paper.authors}</p>
              <p className="mt-3 text-base leading-relaxed text-muted">{paper.summary}</p>
            </article>
          ))}
        </div>

        <p className="mt-12 lg:mt-16 max-w-5xl text-base lg:text-lg leading-relaxed">
          <strong>Interests:</strong> {RESEARCH_INTERESTS.join(', ')}.
        </p>
      </div>
      <DomainShiftChart />
    </section>
  )
}

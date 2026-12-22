import {
  CERTIFICATION,
  EDUCATION,
  PROFILE,
  PUBLICATIONS,
  RESEARCH_INTERESTS,
} from '../data/portfolio'
import { typeset } from '../lib/format'
import DomainShiftChart from './DomainShiftChart'
import ExternalLink from './ExternalLink'

function Research() {
  const [accepted, ...submitted] = PUBLICATIONS

  return (
    <section id="research" className="night py-20 lg:py-28 bg-ink text-canvas">
      <div className="shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 lg:items-end">
          <h2 className="lg:col-span-7 section-title">Research &amp; Publications</h2>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-night-muted">
              Peer-reviewed work and active manuscripts in medical and dental imaging.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
              <ExternalLink href={PROFILE.researchCvUrl} className="btn">
                Research CV (PDF)
              </ExternalLink>
              <ExternalLink href={PROFILE.orcid}>ORCID {PROFILE.orcidId}</ExternalLink>
            </div>
          </div>
        </div>

        <article className="mt-14 lg:mt-20 border-t-2 border-canvas pt-6 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          <div className="md:col-span-4 lg:col-span-3">
            <p className="text-base font-semibold text-night-accent">{accepted.status}</p>
            <p className="mt-1 font-mono text-xs text-night-muted">{accepted.date}</p>
            <p className="mt-3 text-sm leading-relaxed text-night-muted">{accepted.venue}</p>
            <p className="mt-3 text-sm">First author</p>
          </div>
          <div className="md:col-span-8 lg:col-span-9">
            <h3 className="max-w-[52rem] font-display text-[1.75rem] sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.08] tracking-[-0.03em]">
              {accepted.title}
            </h3>
            <p className="mt-4 text-base">{accepted.authors}</p>
            <p className="mt-4 max-w-[44rem] text-base leading-relaxed text-night-muted">
              {typeset(accepted.summary)}
            </p>
            <ExternalLink href={accepted.linkUrl} className="text-link mt-3">
              {accepted.linkLabel}
            </ExternalLink>
          </div>
        </article>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-12 gap-y-10">
          {submitted.map((paper) => (
            <article key={paper.title} className="border-t border-night-border pt-5">
              <p className="flex flex-wrap items-baseline justify-between gap-x-4">
                <span className="text-sm font-semibold text-night-accent">{paper.status}</span>
                <span className="font-mono text-xs text-night-muted">{paper.date}</span>
              </p>
              <h3 className="mt-4 font-display text-xl font-semibold leading-snug tracking-[-0.015em]">
                {paper.title}
              </h3>
              <p className="mt-3 text-sm">{paper.authors}</p>
              <p className="mt-1 text-sm text-night-muted">{paper.venue}</p>
              <p className="mt-3 text-base leading-relaxed text-night-muted">{paper.summary}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 lg:mt-24 border-t border-night-border pt-8">
          <DomainShiftChart />
        </div>

        <div className="mt-16 lg:mt-20 border-t border-night-border pt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <h3 className="lg:col-span-4 font-display text-2xl font-semibold tracking-[-0.02em]">
            Research interests
          </h3>
          <ul className="lg:col-span-8 lg:pl-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
            {RESEARCH_INTERESTS.map((interest) => (
              <li key={interest} className="text-base leading-snug text-night-muted">
                {interest}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Credentials() {
  return (
    <section id="education" className="py-20 lg:py-24">
      <div className="shell grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
        <div className="md:col-span-8 md:pr-8">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-ink">
            Education
          </h2>
          <div className="mt-6 border-t-2 border-ink pt-5 grid grid-cols-1 sm:grid-cols-8 gap-6 sm:gap-8">
            <div className="sm:col-span-3">
              <p className="font-display text-4xl lg:text-5xl font-semibold tracking-[-0.04em] text-accent whitespace-nowrap">
                {EDUCATION.gpa.split(' / ')[0]}
              </p>
              <p className="mt-1 text-sm text-muted">GPA out of {EDUCATION.gpa.split(' / ')[1]}</p>
            </div>
            <div className="sm:col-span-5">
              <h3 className="text-lg font-semibold text-ink">{EDUCATION.institution}</h3>
              <p className="mt-1 text-base text-ink">
                {EDUCATION.degree}, {EDUCATION.faculty}
              </p>
              <p className="mt-2 font-mono text-xs text-muted">{EDUCATION.period}</p>
              <p className="mt-1 text-sm text-muted">{EDUCATION.location}</p>
              <p className="mt-5 text-base leading-relaxed text-muted">
                <span className="font-semibold text-ink">Thesis:</span> {EDUCATION.thesis}
              </p>
              <p className="mt-3 text-base leading-relaxed text-muted">
                <span className="font-semibold text-ink">Coursework:</span> {EDUCATION.coursework}
              </p>
            </div>
          </div>
        </div>

        <div className="md:col-span-4">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-ink">
            Certification
          </h2>
          <div className="mt-6 border-t-2 border-ink pt-5">
            <h3 className="text-lg font-semibold text-ink">{CERTIFICATION.title}</h3>
            <p className="mt-1 text-base text-muted">{CERTIFICATION.issuer}</p>
            <p className="mt-2 font-mono text-xs text-muted">{CERTIFICATION.date}</p>
            <ExternalLink href={CERTIFICATION.credentialUrl} className="text-link mt-2">
              Verify credential
            </ExternalLink>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function ResearchAndCredentials() {
  return (
    <>
      <Research />
      <Credentials />
    </>
  )
}

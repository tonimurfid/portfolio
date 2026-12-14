import {
  CERTIFICATION,
  EDUCATION,
  PROFILE,
  PUBLICATIONS,
  RESEARCH_INTERESTS,
} from '../data/portfolio'

export default function ResearchAndCredentials() {
  const [featuredPub, ...submittedPubs] = PUBLICATIONS

  return (
    <section id="research" className="py-16 sm:py-24">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="mb-10 sm:mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl leading-[1.12] tracking-[-0.02em] text-ink">
              Research &amp; Publications
            </h2>
            <p className="mt-2 text-sm text-muted">
              Peer-reviewed work, active manuscripts, and academic credentials.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono text-xs">
            <a
              href={PROFILE.orcid}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center text-ink hover:text-accent underline underline-offset-4 decoration-control-border hover:decoration-accent transition-colors"
            >
              ORCID: {PROFILE.orcidId}
              <span className="sr-only"> (opens in new tab)</span>
            </a>
            <a
              href={PROFILE.researchCvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-3.5 inline-flex items-center border border-control-border text-ink hover:border-ink hover:bg-surface active:translate-y-px transition-colors"
            >
              Research CV (PDF)
            </a>
          </div>
        </div>

        <div className="mb-8 pb-6 border-b border-rule grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 items-baseline">
          <p className="md:col-span-3 font-mono text-xs uppercase tracking-[0.06em] text-muted">
            Research Interests
          </p>
          <p className="md:col-span-9 text-[15px] leading-relaxed text-ink">
            {RESEARCH_INTERESTS.join(', ')}
          </p>
        </div>

        <article className="bg-surface border border-rule p-6 sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-muted mb-3">
            <span className="uppercase tracking-[0.06em] text-accent font-medium">
              {featuredPub.status} ({featuredPub.date})
            </span>
            <span>{featuredPub.venue}</span>
          </div>

          <h3 className="font-display font-bold text-xl sm:text-2xl leading-[1.25] tracking-[-0.015em] text-ink max-w-3xl">
            {featuredPub.title}
          </h3>

          <p className="mt-2 font-mono text-xs text-ink">
            {featuredPub.authors}
          </p>

          <p className="mt-3 text-[15px] leading-[1.68] text-muted max-w-3xl">
            {featuredPub.summary}
          </p>

          <div className="mt-5 pt-4 border-t border-rule flex flex-wrap items-center gap-6 font-mono text-xs">
            {featuredPub.linkUrl && (
              <a
                href={featuredPub.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center text-ink font-medium hover:text-accent underline underline-offset-4 decoration-control-border hover:decoration-accent transition-colors"
              >
                {featuredPub.linkLabel}
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            )}
            <span className="text-muted">First Author, IEEE 12th ITIS ({featuredPub.date})</span>
          </div>
        </article>

        <div className="mt-6 border-b border-rule divide-y divide-rule">
          {submittedPubs.map((pub) => (
            <article
              key={pub.title}
              className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-start"
            >
              <div className="md:col-span-3">
                <p className="font-mono text-xs text-accent font-medium">{pub.status}</p>
                <p className="tabular-nums-mono text-xs text-muted mt-1">{pub.date}</p>
                <p className="text-xs text-muted mt-1 leading-snug">{pub.venue}</p>
              </div>
              <div className="md:col-span-9">
                <h3 className="text-base sm:text-lg font-semibold tracking-tight text-ink leading-snug">
                  {pub.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-ink/85">{pub.authors}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{pub.summary}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 border-y border-rule divide-y md:divide-y-0 md:divide-x divide-rule">
          <div className="py-7 md:pr-10">
            <p className="font-mono text-xs uppercase tracking-[0.06em] text-muted mb-3">
              Education
            </p>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-semibold tracking-tight text-ink">
                {EDUCATION.institution}
              </h3>
              <span className="tabular-nums-mono text-xs text-muted shrink-0">
                {EDUCATION.period}
              </span>
            </div>
            <p className="text-sm text-ink mt-1">
              {EDUCATION.degree}, {EDUCATION.faculty}
            </p>
            <p className="mt-3 tabular-nums-mono text-sm font-medium text-accent">
              GPA {EDUCATION.gpa}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              <span className="font-medium text-ink">Thesis:</span>{' '}
              <span className="italic">{EDUCATION.thesis}</span>
            </p>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              <span className="font-mono text-ink">Coursework:</span> {EDUCATION.coursework}
            </p>
          </div>

          <div className="py-7 md:pl-10">
            <p className="font-mono text-xs uppercase tracking-[0.06em] text-muted mb-3">
              Certification
            </p>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-semibold tracking-tight text-ink">
                {CERTIFICATION.title}
              </h3>
              <span className="tabular-nums-mono text-xs text-muted shrink-0">
                {CERTIFICATION.date}
              </span>
            </div>
            <p className="text-sm text-muted mt-1">{CERTIFICATION.issuer}</p>

            {CERTIFICATION.credentialUrl && (
              <a
                href={CERTIFICATION.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center mt-2 font-mono text-xs font-medium text-ink hover:text-accent underline underline-offset-4 decoration-control-border hover:decoration-accent transition-colors"
              >
                Verify Credential
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

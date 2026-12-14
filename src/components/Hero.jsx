import { HERO_HIGHLIGHTS, PROFILE } from '../data/portfolio'

export default function Hero() {
  return (
    <section id="top" className="pt-10 pb-14 sm:pt-14 sm:pb-20">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-12 items-start">
          <div className="md:col-span-8">
            <h1 className="font-display font-bold text-[2.35rem] sm:text-[3.2rem] lg:text-[3.65rem] leading-[1.06] tracking-[-0.03em] text-ink">
              {PROFILE.name}
            </h1>

            <p className="mt-3 text-lg sm:text-xl font-medium text-accent">
              {PROFILE.role}, {PROFILE.location}
            </p>

            <p className="mt-5 text-base sm:text-[17px] leading-[1.68] text-muted max-w-2xl">
              {PROFILE.summary}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="min-h-[44px] px-5 inline-flex items-center bg-ink text-canvas text-sm font-medium hover:bg-accent active:bg-accent-hover active:translate-y-px transition-colors"
              >
                Get in touch
              </a>

              <a
                href={PROFILE.cvUrl}
                download
                className="min-h-[44px] px-5 inline-flex items-center border border-control-border text-ink text-sm font-medium hover:border-ink hover:bg-surface active:translate-y-px transition-colors"
              >
                Download CV
              </a>

              <a
                href={PROFILE.researchCvUrl}
                download
                className="min-h-[44px] px-4 inline-flex items-center border border-control-border text-ink text-sm font-medium hover:border-ink hover:bg-surface active:translate-y-px transition-colors"
              >
                Research CV
              </a>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1 text-sm font-mono text-muted">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center hover:text-ink underline underline-offset-4 decoration-control-border hover:decoration-ink transition-colors"
              >
                GitHub
                <span className="sr-only"> (opens in new tab)</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center hover:text-ink underline underline-offset-4 decoration-control-border hover:decoration-ink transition-colors"
              >
                LinkedIn
                <span className="sr-only"> (opens in new tab)</span>
              </a>
              <a
                href={PROFILE.orcid}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center hover:text-ink underline underline-offset-4 decoration-control-border hover:decoration-ink transition-colors"
              >
                ORCID
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </div>
          </div>

          <figure className="md:col-span-4 max-w-[260px] md:max-w-none w-full">
            <div className="aspect-[4/5] w-full overflow-hidden border border-rule bg-surface">
              <img
                src={PROFILE.photoUrl}
                alt={PROFILE.name}
                width="640"
                height="800"
                fetchPriority="high"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <figcaption className="mt-3 font-mono text-xs leading-relaxed text-muted">
              {PROFILE.photoCaption}
            </figcaption>
          </figure>
        </div>

        <dl className="mt-12 sm:mt-16 border-y border-rule grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-rule">
          {HERO_HIGHLIGHTS.map((item, idx) => (
            <div
              key={item.value}
              className={`py-5 md:py-6 ${idx === 0 ? 'md:pr-6' : idx === 2 ? 'md:pl-6' : 'md:px-6'}`}
            >
              <dt className="sr-only">{item.label}</dt>
              <dd className="tabular-nums-mono text-xl sm:text-2xl font-medium tracking-tight text-ink">
                {item.value}
              </dd>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.label}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

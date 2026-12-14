import { EXPERIENCES } from '../data/portfolio'

export default function Experience() {
  return (
    <section id="experience" className="py-14 sm:py-20 bg-surface border-y border-rule">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="mb-9 sm:mb-11">
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em] text-ink">
            Experience
          </h2>
          <p className="mt-2 text-base text-muted">
            Industry engineering internships, startup pilots, and university research assistantships.
          </p>
        </div>

        <div className="border-b border-rule">
          {EXPERIENCES.map((exp) => (
            <article
              key={`${exp.company}-${exp.period}`}
              className="border-t border-rule py-7 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
            >
              <div className="md:col-span-4">
                <p className="tabular-nums-mono text-xs font-medium text-ink">
                  {exp.period}
                </p>
                <p className="text-xs text-muted mt-1">{exp.location}</p>
                <h3 className="text-lg font-semibold tracking-tight text-ink mt-3 leading-snug">
                  {exp.company}
                </h3>
                {exp.distinction && (
                  <p className="mt-2 font-mono text-xs text-accent font-medium">
                    {exp.distinction}
                  </p>
                )}
              </div>

              <div className="md:col-span-8">
                <p className="text-base font-semibold text-ink mb-3">{exp.role}</p>
                <ul className="space-y-2.5 list-disc pl-5 marker:text-control-border">
                  {exp.highlights.map((point) => (
                    <li
                      key={point}
                      className="text-[15px] leading-[1.65] text-muted pl-1"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

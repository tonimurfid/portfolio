import { COMPETITIONS } from '../data/portfolio'

export default function Competitions() {
  const [lead, ...others] = COMPETITIONS

  return (
    <section id="awards" className="py-20 lg:py-28 bg-surface">
      <div className="shell">
        <h2 className="section-title text-ink">Competitions &amp; Honors</h2>
        <p className="mt-4 text-base text-muted">
          National and university-level ML and AI competitions.
        </p>

        <div className="mt-10 lg:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <article className="lg:col-span-5 border-t-2 border-ink pt-5">
            <p className="font-mono text-xs text-muted">{lead.date}</p>
            <h3 className="mt-6 font-display text-5xl lg:text-6xl font-bold leading-[0.98] tracking-[-0.03em] text-accent">
              {lead.award}
            </h3>
            <p className="mt-6 text-lg font-semibold text-ink">{lead.event}</p>
            <p className="mt-1 text-base leading-relaxed text-muted">{lead.scope}</p>
            <p className="mt-3 text-sm text-muted">{lead.organizer}</p>
          </article>

          <ul className="lg:col-span-7 border-b border-control-border">
            {others.map((item) => (
              <li
                key={item.event}
                className="border-t border-control-border py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6"
              >
                <div className="sm:col-span-4">
                  <h3 className="font-display text-xl font-semibold leading-tight tracking-[-0.02em] text-ink">
                    {item.award}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-muted">{item.date}</p>
                </div>
                <div className="sm:col-span-8">
                  <p className="text-base font-semibold text-ink">{item.event}</p>
                  <p className="mt-0.5 text-base leading-relaxed text-muted">{item.scope}</p>
                  <p className="mt-1 text-sm text-muted">{item.organizer}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

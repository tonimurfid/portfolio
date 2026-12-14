import { SKILL_GROUPS } from '../data/portfolio'

export default function Skills() {
  return (
    <section id="skills" className="py-14 sm:py-20">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="mb-9 sm:mb-11">
          <h2 className="font-display font-bold text-3xl sm:text-4xl leading-[1.12] tracking-[-0.02em] text-ink">
            Technical Stack
          </h2>
          <p className="mt-2 text-sm text-muted">
            Frameworks, tooling, and infrastructure used across research and production.
          </p>
        </div>

        <dl className="border-y border-rule divide-y divide-rule">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 items-baseline"
            >
              <dt className="md:col-span-4 font-mono text-xs uppercase tracking-[0.06em] text-muted">
                {group.category}
              </dt>
              <dd className="md:col-span-8 text-[15px] sm:text-base text-ink leading-relaxed">
                {group.items.join(', ')}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

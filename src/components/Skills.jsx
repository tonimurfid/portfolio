import { SKILL_GROUPS } from '../data/portfolio'

export default function Skills() {
  return (
    <section id="skills" className="py-20 lg:py-28">
      <div className="shell">
        <h2 className="section-title text-ink">Technical Stack</h2>
        <p className="mt-4 text-base text-muted">
          Frameworks, tooling, and infrastructure used across research and production.
        </p>

        <div className="mt-10 lg:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-10">
          {SKILL_GROUPS.map((group) => (
            <div key={group.category} className="border-t-2 border-ink pt-4">
              <h3 className="text-base font-semibold leading-snug text-ink lg:min-h-[2.75rem] xl:min-h-0">
                {group.category}
              </h3>
              <ul className="mt-3 columns-2 sm:columns-1 gap-x-6 text-base leading-snug text-muted">
                {group.items.map((item) => (
                  <li key={item} className="pb-2 break-inside-avoid">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

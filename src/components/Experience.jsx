import { EXPERIENCES } from '../data/portfolio'
import { typeset } from '../lib/format'
import RoleTimeline from './RoleTimeline'

const ROLES = EXPERIENCES.map((role, index) => ({ ...role, id: `role-${index + 1}` }))
const LEAD_COUNT = 2

function RoleHeader({ role }) {
  return (
    <>
      <p className="font-mono text-xs text-ink">{role.period}</p>
      <h3 className="mt-3 font-display text-2xl font-semibold leading-[1.15] tracking-[-0.02em] text-ink">
        {role.role}
      </h3>
      <p className="mt-2 text-base leading-snug text-ink">{role.company}</p>
      <p className="mt-1 text-sm text-muted">{role.location}</p>
      {role.distinction && (
        <p className="mt-3 text-sm font-semibold text-accent">{role.distinction}</p>
      )}
    </>
  )
}

function Highlights({ items }) {
  return (
    <ul className="space-y-3 list-disc pl-5 marker:text-control-border">
      {items.map((item) => (
        <li key={item} className="pl-1 text-base leading-relaxed text-muted">
          {typeset(item)}
        </li>
      ))}
    </ul>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="py-20 lg:py-28 bg-surface">
      <div className="shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 lg:items-end">
          <h2 className="lg:col-span-7 section-title text-ink">Experience</h2>
          <p className="lg:col-span-5 text-base leading-relaxed text-muted max-w-md">
            Industry engineering internships, startup pilots, and university research
            assistantships.
          </p>
        </div>

        <div className="mt-10 lg:mt-14">
          <RoleTimeline roles={ROLES} />
        </div>

        <div className="mt-14 lg:mt-20">
          {ROLES.slice(0, LEAD_COUNT).map((role) => (
            <article
              key={role.id}
              id={role.id}
              className="border-t-2 border-ink pt-6 pb-12 lg:pb-16 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8"
            >
              <div className="md:col-span-4">
                <RoleHeader role={role} />
              </div>
              <div className="md:col-span-8">
                <Highlights items={role.highlights} />
              </div>
            </article>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-12 gap-y-12">
          {ROLES.slice(LEAD_COUNT).map((role) => (
            <article key={role.id} id={role.id} className="border-t border-control-border pt-6">
              <RoleHeader role={role} />
              <div className="mt-5">
                <Highlights items={role.highlights.slice(0, 1)} />
                <details className="group mt-1">
                  <summary className="text-link text-ink list-none [&::-webkit-details-marker]:hidden">
                    <span className="group-open:hidden">More detail</span>
                    <span className="hidden group-open:inline">Less detail</span>
                    <span className="sr-only"> about {role.role}, {role.company}</span>
                  </summary>
                  <div className="mt-2">
                    <Highlights items={role.highlights.slice(1)} />
                  </div>
                </details>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

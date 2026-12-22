import { EXPERIENCES } from '../data/portfolio'
import { parsePeriod, typeset } from '../lib/format'

const ROLES = EXPERIENCES.map((role) => ({ ...role, ...parsePeriod(role.period) })).sort(
  (a, b) => b.end - a.end || b.start - a.start,
)
const FIRST = Math.min(...ROLES.map((role) => role.start))
const LAST = Math.max(...ROLES.map((role) => role.end))
const percent = (months) => `${(months / (LAST - FIRST)) * 100}%`

export default function Experience() {
  return (
    <section id="experience" className="bg-night text-canvas">
      <div className="shell py-16 lg:py-24">
        <h2 className="display text-[14vw] lg:text-[9vw]">Experience</h2>

        <div className="mt-10 lg:mt-16 border-b border-control">
          {ROLES.map((role, index) => (
            <details
              key={role.period + role.company}
              open={index === 0}
              className="group border-t border-control"
            >
              <summary className="list-none [&::-webkit-details-marker]:hidden py-5 lg:py-6 grid grid-cols-[1fr_auto] lg:grid-cols-12 gap-x-8 gap-y-4 items-center hover:text-sun">
                <span className="lg:col-span-6">
                  <span className="block heading text-2xl lg:text-4xl">{role.role}</span>
                  <span className="mt-2 block text-base text-ash">{role.company}</span>
                </span>
                <span className="col-span-2 row-start-2 lg:row-start-1 lg:col-start-7 lg:col-span-5">
                  <span className="block text-sm">{role.period}</span>
                  <span className="relative mt-2 block h-2 bg-canvas/15" aria-hidden="true">
                    <span
                      className={`draw-from-left absolute inset-y-0 ${role.ongoing ? 'bg-sun' : 'bg-batik'}`}
                      style={{
                        left: percent(role.start - FIRST),
                        width: percent(role.end - role.start),
                      }}
                    />
                  </span>
                </span>
                <span
                  className="lg:col-start-12 justify-self-end text-3xl font-light leading-none"
                  aria-hidden="true"
                >
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">&minus;</span>
                </span>
              </summary>
              <div className="pb-10 grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-4">
                <div className="lg:col-span-4 text-base">
                  <p className="text-ash">{role.location}</p>
                  {role.distinction && (
                    <p className="mt-1 font-semibold text-sun">{role.distinction}</p>
                  )}
                </div>
                <ul className="lg:col-start-7 lg:col-span-6 space-y-4 text-base leading-relaxed">
                  {role.highlights.map((item) => (
                    <li key={item}>{typeset(item)}</li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

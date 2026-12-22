import { parsePeriod } from '../lib/format'

export default function RoleTimeline({ roles }) {
  const rows = roles
    .map((role) => ({ ...role, ...parsePeriod(role.period) }))
    .sort((a, b) => a.start - b.start)
  const first = rows[0].start
  const last = Math.max(...rows.map((row) => row.end))
  const position = (month) => ((month - first) / (last - first)) * 100

  const years = []
  for (let year = Math.ceil(first / 12); position(year * 12) < 92; year += 1) {
    years.push({ label: year, left: position(year * 12) })
  }

  return (
    <div className="relative">
      <div className="md:grid md:grid-cols-12 md:gap-8" aria-hidden="true">
        <div className="relative h-7 md:col-start-5 md:col-span-8 font-mono text-xs text-muted">
          <span className="absolute left-0">{Math.floor(first / 12)}</span>
          {years.map(({ label, left }) => (
            <span key={label} className="absolute" style={{ left: `${left}%` }}>
              {label}
            </span>
          ))}
        </div>
      </div>

      <ol className="border-b border-control-border">
        {rows.map((row) => (
          <li key={row.id} className="border-t border-control-border/40 first:border-control-border">
            <a
              href={`#${row.id}`}
              className="group min-h-[52px] py-3 md:py-0 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 md:items-stretch"
            >
              <span className="md:col-span-4 md:min-w-0 md:py-2.5 text-sm leading-snug">
                <span className="font-semibold text-ink group-hover:text-accent transition-colors">
                  {row.role}
                </span>
                <span className="block text-muted md:truncate">{row.company}</span>
                <span className="sr-only">{row.period}</span>
              </span>
              <span className="relative block h-3 md:h-auto md:col-span-8" aria-hidden="true">
                {years.map(({ label, left }) => (
                  <span
                    key={label}
                    className="absolute inset-y-0 w-px bg-control-border/40"
                    style={{ left: `${left}%` }}
                  />
                ))}
                <span
                  className={`draw-from-left absolute top-1/2 -mt-1.5 h-3 transition-colors ${
                    row.ongoing ? 'bg-accent' : 'bg-ink group-hover:bg-accent'
                  }`}
                  style={{
                    left: `${position(row.start)}%`,
                    width: `${position(row.end) - position(row.start)}%`,
                  }}
                />
              </span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  )
}

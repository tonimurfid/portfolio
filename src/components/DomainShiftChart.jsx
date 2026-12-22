import { DOMAIN_SHIFT } from '../data/portfolio'

const MIN = 50
const MAX = 100
const TICKS = [50, 60, 70, 80, 90, 100]
const position = (value) => ((value - MIN) / (MAX - MIN)) * 100

export default function DomainShiftChart() {
  const { metric, model, seeds, radiographs, sites } = DOMAIN_SHIFT

  return (
    <figure className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <figcaption className="lg:col-span-4">
        <h3 className="font-display text-2xl sm:text-3xl font-semibold leading-[1.12] tracking-[-0.025em]">
          Accuracy drop across institutions
        </h3>
        <p className="mt-4 text-base leading-relaxed text-night-muted">
          {metric} drops measured in my thesis study: a {seeds}-seed bidirectional {model}{' '}
          evaluation on {radiographs} adult dental panoramic radiographs from two institutions.
        </p>
      </figcaption>

      <div className="lg:col-span-8 lg:pl-8">
        {sites.map((site) => (
          <div key={site.name} className="mb-6">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <p className="text-base font-semibold">
                {site.name}{' '}
                <span className="font-normal text-sm text-night-muted">
                  {site.radiographs} radiographs
                </span>
              </p>
              <p className="font-mono text-sm text-night-accent">
                {(site.to - site.from).toFixed(2)} points
              </p>
            </div>
            <p className="sr-only">
              {metric} dropped from {site.from.toFixed(2)}% to {site.to.toFixed(2)}%.
            </p>

            <div className="relative mt-3 h-20" aria-hidden="true">
              {TICKS.map((tick) => (
                <span
                  key={tick}
                  className="absolute inset-y-0 w-px bg-night-rule"
                  style={{ left: `${position(tick)}%` }}
                />
              ))}
              <span
                className="draw-from-right absolute top-6 -mt-px h-0.5 bg-night-accent"
                style={{
                  left: `${position(site.to)}%`,
                  width: `${position(site.from) - position(site.to)}%`,
                }}
              />
              <span
                className="absolute top-6 size-4 -mt-2 -ml-2 rounded-full border-2 border-night-accent bg-ink"
                style={{ left: `${position(site.from)}%` }}
              />
              <span
                className="absolute top-6 size-4 -mt-2 -ml-2 rounded-full bg-night-accent"
                style={{ left: `${position(site.to)}%` }}
              />
              <span
                className="absolute top-10 pl-2 -ml-2 bg-ink font-mono text-sm sm:text-base"
                style={{ left: `${position(site.from)}%` }}
              >
                {site.from.toFixed(2)}
              </span>
              <span
                className="absolute top-10 px-1 -translate-x-full ml-2 bg-ink font-mono text-sm sm:text-base font-medium"
                style={{ left: `${position(site.to)}%` }}
              >
                {site.to.toFixed(2)}
              </span>
            </div>
          </div>
        ))}

        <div className="relative h-5 font-mono text-xs text-night-muted" aria-hidden="true">
          {TICKS.map((tick) => (
            <span
              key={tick}
              className={`absolute ${
                tick === MIN ? '' : tick === MAX ? '-translate-x-full' : '-translate-x-1/2'
              }`}
              style={{ left: `${position(tick)}%` }}
            >
              {tick}%
            </span>
          ))}
        </div>
        <p className="mt-2 text-sm text-night-muted">
          Axis starts at 50%, which is chance level for two-class balanced accuracy.
        </p>
      </div>
    </figure>
  )
}

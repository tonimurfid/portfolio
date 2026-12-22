import { DOMAIN_SHIFT } from '../data/portfolio'

const MIN = 50
const MAX = 100
const position = (value) => `${((value - MIN) / (MAX - MIN)) * 100}%`

export default function DomainShiftChart() {
  const { metric, model, seeds, radiographs, sites } = DOMAIN_SHIFT

  return (
    <figure className="bg-sun">
      <div className="shell py-14 lg:py-20">
        <figcaption className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <h3 className="lg:col-span-7 heading text-4xl sm:text-5xl xl:text-6xl">
            Accuracy drop across institutions
          </h3>
          <p className="lg:col-span-5 text-base lg:text-lg leading-relaxed">
            {metric} drops measured in my thesis study: a {seeds}-seed bidirectional {model}{' '}
            evaluation on {radiographs} adult dental panoramic radiographs from two institutions.
          </p>
        </figcaption>

        <div className="mt-12 lg:mt-16 space-y-12">
          {sites.map((site) => (
            <div key={site.name}>
              <p className="flex flex-wrap justify-between gap-x-6 text-base">
                <span>
                  <strong>{site.name}</strong>, {site.radiographs} radiographs
                </span>
                <strong>{(site.to - site.from).toFixed(2)} points</strong>
              </p>
              <p className="sr-only">
                {metric} dropped from {site.from.toFixed(2)}% to {site.to.toFixed(2)}%.
              </p>
              <div className="relative mt-3 h-20 lg:h-28 border-b-2 border-night" aria-hidden="true">
                <span
                  className="absolute inset-y-0 left-0 bg-night"
                  style={{ width: position(site.to) }}
                />
                <span
                  className="draw-from-right absolute inset-y-0 bg-[repeating-linear-gradient(135deg,var(--color-night)_0_2px,transparent_2px_9px)]"
                  style={{
                    left: position(site.to),
                    width: `calc(${position(site.from)} - ${position(site.to)})`,
                  }}
                />
                <span
                  className="absolute inset-y-0 border-r-2 border-night"
                  style={{ left: position(site.from) }}
                />
                <span
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-full pr-2 lg:pr-4 display text-lg sm:text-2xl lg:text-5xl text-canvas"
                  style={{ left: position(site.to) }}
                >
                  {site.to.toFixed(2)}
                </span>
                <span
                  className="absolute top-full pt-2 text-sm font-semibold"
                  style={{ right: `calc(100% - ${position(site.from)})` }}
                >
                  {site.from.toFixed(2)}
                </span>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-12 text-base">
          Solid is what remains, hatched is what was lost. Bars start at 50%, chance level for two
          classes.
        </p>
      </div>
    </figure>
  )
}

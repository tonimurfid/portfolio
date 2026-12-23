import { COMPETITIONS } from '../data/portfolio'

/* Type size follows the result: the better the placing, the larger the line. */
const SCALE = [
  'text-[17vw] lg:text-[13.5vw]',
  'text-[13vw] lg:text-[7.5vw]',
  'text-[11vw] lg:text-[5.5vw]',
  'text-[9vw] lg:text-[4vw]',
  'text-[8vw] lg:text-[3vw]',
]

export default function Competitions() {
  return (
    <section id="awards" className="bg-leaf">
      <div className="shell py-16 lg:py-24">
        <h2 className="heading text-3xl lg:text-4xl">Competitions and honors</h2>
        <ol className="mt-8">
          {COMPETITIONS.map((item, index) => (
            <li
              key={item.event}
              className="border-t-2 border-night py-5 lg:py-6 grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-3 items-end"
            >
              <h3 className={`lg:col-span-8 display ${SCALE[index] ?? SCALE.at(-1)}`}>
                {item.award}
              </h3>
              <div className="lg:col-span-4 text-base leading-snug">
                {item.photo && (
                  <img
                    src={item.photo.url}
                    alt={item.photo.alt}
                    width={item.photo.width}
                    height={item.photo.height}
                    loading="lazy"
                    className="mb-4 w-full h-auto"
                  />
                )}
                <p className="font-bold">{item.event}</p>
                <p className="mt-1">{item.scope}</p>
                <p className="mt-1">
                  {item.organizer}, {item.date}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

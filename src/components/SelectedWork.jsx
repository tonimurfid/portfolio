import { SELECTED_WORK } from '../data/portfolio'
import ExternalLink from './ExternalLink'

const project = Object.fromEntries(SELECTED_WORK.map((item) => [item.id, item]))

function ProjectCopy({ item, className = '' }) {
  return (
    <div className={className}>
      <p className="text-base lg:text-lg leading-relaxed">{item.description}</p>
      <p className="mt-4 text-sm font-semibold">{item.stack.join(', ')}</p>
      {item.links.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-x-6">
          {item.links.map((link) => (
            <ExternalLink key={link.href} href={link.href}>
              {link.label}
            </ExternalLink>
          ))}
        </div>
      )}
    </div>
  )
}

function ProjectHeader({ item, className = '' }) {
  return (
    <div className={className}>
      <h3 className="heading text-4xl sm:text-5xl xl:text-6xl">{item.title}</h3>
      <p className="mt-4 text-base">
        {item.organization}, {item.year}
        {item.status && `. ${item.status}.`}
      </p>
    </div>
  )
}

function DotChapter({ item }) {
  return (
    <article className="bg-sun">
      <div className="shell py-14 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <p className="display text-[27vw] lg:text-[23vw]">{item.after}</p>
          <p className="heading text-3xl lg:text-5xl lg:pb-[2vw]">
            down from
            <br />
            {item.before}
            <span className="mt-3 block text-base font-semibold tracking-normal lg:text-lg">
              {item.metricNote}
            </span>
          </p>
        </div>
        <div className="mt-10 lg:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <ProjectHeader item={item} className="lg:col-span-7" />
          <ProjectCopy item={item} className="lg:col-span-5" />
        </div>
      </div>
    </article>
  )
}

function OverlapChapter({ item }) {
  return (
    <article className="bg-night text-canvas">
      <div className="shell py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        <figure className="lg:col-span-6">
          <div
            className="grid grid-cols-[repeat(21,minmax(0,1fr))] lg:grid-cols-[repeat(16,minmax(0,1fr))] gap-[0.45vw]"
            aria-hidden="true"
          >
            {Array.from({ length: item.overlapCount }, (_, index) => (
              <span key={index} className="aspect-square rounded-full bg-sun" />
            ))}
          </div>
          <figcaption className="mt-5 text-base text-ash max-w-md">
            {item.overlapCount} patient IDs overlap across the official splits. One dot each.
          </figcaption>
        </figure>
        <div className="lg:col-span-6 flex flex-col justify-between gap-10">
          <ProjectHeader item={item} />
          <ProjectCopy item={item} />
        </div>
      </div>
    </article>
  )
}

function PilotChapter({ item }) {
  return (
    <article className="bg-leaf">
      <div className="shell py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 flex flex-col justify-between gap-10">
          <ProjectHeader item={item} />
          <ProjectCopy item={item} className="max-w-2xl" />
        </div>
        <p className="lg:col-span-5 lg:text-right self-end">
          <span className="display block text-[44vw] lg:text-[25vw]">3.1</span>
          <span className="mt-4 block text-base font-semibold">
            Mean absolute error of the deployed model
          </span>
        </p>
      </div>
    </article>
  )
}

function ScreenshotProject({ item }) {
  const [live] = item.links
  return (
    <article>
      <a
        href={live.href}
        target="_blank"
        rel="noopener noreferrer"
        className="block border-2 border-night overflow-hidden"
      >
        <img
          src={item.screenshot}
          alt={`Home screen of ${item.title.split(':')[0]}`}
          width="1440"
          height="900"
          loading="lazy"
          className="w-full transition-transform duration-500 hover:scale-[1.02]"
        />
        <span className="sr-only"> (opens in new tab)</span>
      </a>
      <h3 className="mt-6 heading text-3xl xl:text-4xl">{item.title}</h3>
      <p className="mt-3 text-base">
        {item.organization}, {item.year}
      </p>
      <ProjectCopy item={item} className="mt-5" />
    </article>
  )
}

export default function SelectedWork() {
  return (
    <section id="work" aria-label="Selected work">
      <h2 className="sr-only">Selected work</h2>
      <DotChapter item={project['dot-fsd']} />
      <OverlapChapter item={project['code-medgemma']} />
      <PilotChapter item={project.kulkita} />
      <div className="bg-canvas">
        <div className="shell py-14 lg:py-20 grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-12 gap-y-16">
          <ScreenshotProject item={project.krowten} />
          <ScreenshotProject item={project.noventis} />
        </div>
      </div>
    </section>
  )
}

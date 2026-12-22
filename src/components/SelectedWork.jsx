import { useRef, useState } from 'react'
import { SELECTED_WORK, WORK_CATEGORIES } from '../data/portfolio'
import { typeset } from '../lib/format'
import ExternalLink from './ExternalLink'

const LEAD_ID = 'dot-fsd'
const MINOR_IDS = ['krowten', 'noventis']

const inCategory = (category) =>
  category === 'All'
    ? SELECTED_WORK
    : SELECTED_WORK.filter((project) => project.category === category)

function ProjectMeta({ project }) {
  return (
    <p className="flex flex-wrap justify-between gap-x-6 gap-y-1 text-sm text-muted">
      <span>
        <span className="font-mono">{project.year}</span>, {project.organization}
      </span>
      {project.status && <span>{project.status}</span>}
    </p>
  )
}

function LeadProject({ project }) {
  return (
    <article className="bg-surface border-t-2 border-ink p-5 sm:p-8 lg:p-10">
      <ProjectMeta project={project} />
      <h3 className="mt-8 lg:mt-14 max-w-[12em] font-display font-bold text-[clamp(2.25rem,6vw,4.25rem)] leading-none tracking-[-0.03em] text-ink">
        {project.title}
      </h3>

      <div className="mt-8 lg:mt-14 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8">
        <div className="md:col-span-4">
          <p className="font-display text-3xl font-semibold leading-tight tracking-[-0.025em] text-accent">
            {typeset(project.metric)}
          </p>
          <p className="mt-1 text-base text-ink">{project.metricNote}</p>
        </div>
        <div className="md:col-span-8">
          <p className="text-base leading-relaxed text-muted">{project.description}</p>
          <p className="mt-4 text-sm text-ink">{project.stack.join(', ')}</p>
        </div>
      </div>
    </article>
  )
}

function Project({ project }) {
  return (
    <article className="border-t border-control-border pt-5 pb-4 lg:pb-6">
      <ProjectMeta project={project} />
      <h3 className="mt-4 max-w-[42rem] font-display text-2xl sm:text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-ink">
        {project.title}
      </h3>

      <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8">
        <div className="md:col-span-8">
          <p className="text-base leading-relaxed text-muted">{project.description}</p>
          <p className="mt-4 text-sm text-ink">{project.stack.join(', ')}</p>
        </div>
        <div className="md:col-span-4">
          <p className="font-display text-xl font-semibold leading-tight tracking-[-0.015em] text-accent">
            {typeset(project.metric)}
          </p>
          <p className="mt-1 text-sm text-muted">{project.metricNote}</p>
          {project.links.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-x-6 md:flex-col md:items-start">
              {project.links.map((link) => (
                <ExternalLink key={link.href} href={link.href}>
                  {link.label}
                </ExternalLink>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  )
}

function MinorProject({ project }) {
  return (
    <article className="border-t border-control-border pt-5">
      <ProjectMeta project={project} />
      <h3 className="mt-3 font-display text-xl font-semibold leading-tight tracking-[-0.02em] text-ink">
        {project.title}
      </h3>
      <p className="mt-3 text-base leading-relaxed text-muted">{project.description}</p>
      <p className="mt-3 text-sm text-ink">{project.stack.join(', ')}</p>
      <div className="mt-1 flex flex-wrap gap-x-6">
        {project.links.map((link) => (
          <ExternalLink key={link.href} href={link.href}>
            {link.label}
          </ExternalLink>
        ))}
      </div>
    </article>
  )
}

export default function SelectedWork() {
  const [selected, setSelected] = useState('All')
  const listRef = useRef(null)
  const projects = inCategory(selected)
  const major = projects.filter((project) => !MINOR_IDS.includes(project.id))
  const minor = projects.filter((project) => MINOR_IDS.includes(project.id))

  const handleSelect = (category) => {
    setSelected(category)
    // A shorter list can leave the reader past its end, so return to its start.
    requestAnimationFrame(() => {
      if (listRef.current?.getBoundingClientRect().top < 0) {
        listRef.current.scrollIntoView({ block: 'start' })
      }
    })
  }

  return (
    <section id="work" className="py-20 lg:py-28">
      <div className="shell grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        <div className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-24 lg:self-start">
          <h2 className="section-title text-ink">Selected Work</h2>
          <p className="mt-4 text-base leading-relaxed text-muted max-w-md">
            Production systems and research benchmarks shipped across industry and lab work.
          </p>

          <div
            role="group"
            aria-label="Filter projects by domain"
            className="mt-6 lg:mt-8 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-x-4 lg:border-b border-rule"
          >
            {WORK_CATEGORIES.map((category) => {
              const active = selected === category
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleSelect(category)}
                  className={`min-h-[48px] flex items-center justify-between gap-2 text-left text-sm border-t transition-colors ${
                    active
                      ? 'border-ink text-ink font-semibold shadow-[inset_0_2px_0_var(--color-ink)]'
                      : 'border-rule text-muted hover:text-ink hover:border-control-border'
                  }`}
                >
                  {category}
                  <span className="font-mono text-xs font-normal" aria-hidden="true">
                    {inCategory(category).length}
                  </span>
                </button>
              )
            })}
          </div>
          <p className="sr-only" role="status">
            Showing {projects.length} of {SELECTED_WORK.length} projects
          </p>
        </div>

        <div ref={listRef} className="lg:col-span-8 xl:col-span-9 space-y-10 scroll-mt-4">
          {major.map((project) =>
            project.id === LEAD_ID ? (
              <LeadProject key={project.id} project={project} />
            ) : (
              <Project key={project.id} project={project} />
            ),
          )}
          {minor.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
              {minor.map((project) => (
                <MinorProject key={project.id} project={project} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

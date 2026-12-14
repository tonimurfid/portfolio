import { useState } from 'react'
import { SELECTED_WORK, WORK_CATEGORIES } from '../data/portfolio'

export default function SelectedWork() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const visibleProjects =
    selectedCategory === 'All'
      ? SELECTED_WORK
      : SELECTED_WORK.filter((project) => project.category === selectedCategory)

  return (
    <section id="work" className="py-16 sm:py-22">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="mb-8 sm:mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-5">
          <div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em] text-ink">
              Selected Work
            </h2>
            <p className="mt-2 text-base text-muted">
              Production systems and research benchmarks shipped across industry and lab work.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by domain"
            className="flex flex-wrap items-center gap-2"
          >
            {WORK_CATEGORIES.map((category) => {
              const active = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[44px] px-3.5 text-xs font-mono font-medium border transition-colors active:translate-y-px ${
                    active
                      ? 'bg-ink text-canvas border-ink'
                      : 'bg-canvas text-ink border-control-border hover:border-ink hover:bg-surface'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        <div className="border-b border-rule">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="border-t border-rule py-8 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-start transition-colors hover:bg-surface/60 -mx-3 px-3 sm:-mx-4 sm:px-4"
            >
              <div className="md:col-span-4">
                <p className="tabular-nums-mono text-xs text-muted mb-1.5">
                  {project.year}, {project.category}
                </p>
                <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-ink leading-snug">
                  {project.title}
                </h3>
                <p className="text-sm text-muted mt-1">{project.organization}</p>

                <div className="mt-4 pt-3 border-t border-rule inline-block">
                  <span className="tabular-nums-mono text-sm font-medium text-accent">
                    {project.metric}
                  </span>
                  <span className="font-mono text-xs text-muted ml-2">
                    {project.metricNote}
                  </span>
                </div>
              </div>

              <div className="md:col-span-6">
                <p className="text-[15px] leading-[1.68] text-muted">
                  {project.description}
                </p>
                <p className="mt-4 font-mono text-xs text-ink">
                  {project.stack.join(', ')}
                </p>
              </div>

              <div className="md:col-span-2 flex flex-row flex-wrap md:flex-col items-start md:items-end justify-between gap-2">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center font-mono text-xs font-medium text-ink hover:text-accent underline underline-offset-4 decoration-control-border hover:decoration-accent transition-colors"
                  >
                    {link.label}
                    <span className="sr-only"> (opens in new tab)</span>
                  </a>
                ))}
                {project.status && (
                  <span className="py-2 font-mono text-xs text-muted md:text-right">
                    {project.status}
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

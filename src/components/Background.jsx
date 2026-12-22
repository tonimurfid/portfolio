import { CERTIFICATION, EDUCATION, SKILL_GROUPS } from '../data/portfolio'
import ExternalLink from './ExternalLink'

export default function Background() {
  return (
    <section id="background" className="bg-canvas">
      <div className="shell py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-14">
        <div className="lg:col-span-5">
          <h2 className="heading text-4xl lg:text-5xl">Education</h2>
          <h3 className="mt-6 text-xl font-bold">{EDUCATION.institution}</h3>
          <p className="mt-1 text-base leading-relaxed">
            {EDUCATION.degree}, {EDUCATION.faculty}
            <br />
            GPA {EDUCATION.gpa}
            <br />
            {EDUCATION.period}, {EDUCATION.location}
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted">
            <strong className="text-night">Thesis:</strong> {EDUCATION.thesis}
          </p>
          <p className="mt-2 text-base leading-relaxed text-muted">
            <strong className="text-night">Coursework:</strong> {EDUCATION.coursework}
          </p>
          <h3 className="mt-10 text-xl font-bold">{CERTIFICATION.title}</h3>
          <p className="mt-1 text-base">
            {CERTIFICATION.issuer}, {CERTIFICATION.date}
          </p>
          <ExternalLink href={CERTIFICATION.credentialUrl}>Verify credential</ExternalLink>
        </div>

        <div className="lg:col-span-7">
          <h2 className="heading text-4xl lg:text-5xl">Stack</h2>
          <dl className="mt-6">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.category}
                className="border-t border-rule py-4 grid grid-cols-1 sm:grid-cols-7 gap-x-6 gap-y-1"
              >
                <dt className="sm:col-span-2 text-base font-bold">{group.category}</dt>
                <dd className="sm:col-span-5 text-base leading-relaxed text-muted">
                  {group.items.join(', ')}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

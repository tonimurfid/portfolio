import { PROFILE } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="border-t border-rule bg-canvas py-6">
      <div className="shell flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm text-muted">
        <p>
          &copy; {new Date().getFullYear()} {PROFILE.name}, {PROFILE.location}
        </p>
        <a href="#top" className="text-link self-start text-ink">
          Back to top
        </a>
      </div>
    </footer>
  )
}

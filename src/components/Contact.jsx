import { useState } from 'react'
import { PROFILE } from '../data/portfolio'
import ContactForm from './ContactForm'
import SocialIcons from './SocialIcons'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  return (
    <section id="contact" className="bg-sun">
      <div className="shell py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-6">
          <h2 className="display text-[15vw] lg:text-[7.5vw]">Get in touch</h2>
          <p className="mt-5 max-w-md text-base lg:text-lg leading-relaxed">
            Open to AI/ML Engineering roles, research internships (medical imaging, VLMs, domain
            generalization), and applied LLM or Computer Vision collaborations.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={`mailto:${PROFILE.email}`}
              className="heading min-h-[44px] inline-flex items-center text-2xl sm:text-3xl hover:underline underline-offset-8 decoration-4"
            >
              {PROFILE.email}
            </a>
            <button type="button" onClick={handleCopyEmail} className="btn min-w-[8.5rem] hover:bg-night hover:border-night hover:text-canvas">
              {copied ? 'Copied' : 'Copy email'}
            </button>
            <span className="sr-only" role="status">
              {copied ? 'Email address copied' : ''}
            </span>
          </div>

          <SocialIcons className="mt-4" />
        </div>

        <div className="lg:col-span-6">
          <ContactForm />
        </div>
      </div>
    </section>
  )
}

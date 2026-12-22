import { useState } from 'react'
import { PROFILE } from '../data/portfolio'

const WEB3FORMS_URL = 'https://api.web3forms.com/submit'
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY
const EMPTY_FORM = { name: '', email: '', subject: '', message: '' }

const validate = (form) => {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Enter your name.'
  if (!form.email.trim()) errors.email = 'Enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
    errors.email = 'Enter a complete address, such as you@company.com.'
  if (!form.message.trim()) errors.message = 'Write a short message.'
  return errors
}

function Field({ name, label, as: Control = 'input', error, optional = false, ...props }) {
  const id = `contact-${name}`
  return (
    <div>
      <label htmlFor={id} className="block mb-2 text-sm font-semibold text-ink">
        {label}
        {optional && <span className="font-normal text-muted"> (optional)</span>}
      </label>
      <Control
        id={id}
        name={name}
        required={!optional}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full min-h-[48px] bg-canvas border px-3.5 py-3 text-base text-ink placeholder:text-placeholder focus:border-ink transition-colors ${
          error ? 'border-status-err' : 'border-control-border'
        }`}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-status-err">
          {error}
        </p>
      )}
    </div>
  )
}

function Notice({ title, tone, role = 'status', action, onAction, children }) {
  return (
    <div className="border border-control-border bg-canvas p-6 sm:p-8" role={role}>
      <p className={`font-display text-2xl font-semibold tracking-[-0.02em] ${tone}`}>{title}</p>
      <p className="mt-2 text-base leading-relaxed text-muted">{children}</p>
      <button type="button" onClick={onAction} className="btn mt-5">
        {action}
      </button>
    </div>
  )
}

export default function ContactForm() {
  const [status, setStatus] = useState('idle')
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const loading = status === 'loading'

  const fieldProps = (name) => ({
    name,
    value: form[name],
    error: errors[name],
    readOnly: loading,
    onChange: (e) => {
      setForm((prev) => ({ ...prev, [name]: e.target.value }))
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    },
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    const [firstInvalid] = Object.keys(found)
    if (firstInvalid) {
      e.currentTarget.elements[firstInvalid].focus()
      return
    }

    const name = form.name.trim()
    const email = form.email.trim()
    const subject = form.subject.trim()
    const message = form.message.trim()

    if (!ACCESS_KEY || ACCESS_KEY === 'your-access-key-here') {
      const draftSubject = encodeURIComponent(subject || `Portfolio Inquiry from ${name}`)
      const draftBody = encodeURIComponent(`${message}\n\n- ${name} (${email})`)
      window.location.href = `mailto:${PROFILE.email}?subject=${draftSubject}&body=${draftBody}`
      setStatus('mailto')
      return
    }

    setStatus('loading')
    try {
      const body = new FormData()
      body.append('access_key', ACCESS_KEY)
      body.append('name', name)
      body.append('email', email)
      body.append('subject', subject || 'Portfolio Contact')
      body.append('message', message)
      body.append('botcheck', '')

      const res = await fetch(WEB3FORMS_URL, { method: 'POST', body })
      const data = await res.json()
      setStatus(data.success ? 'success' : 'error')
    } catch {
      setStatus('error')
    }
  }

  const reset = () => {
    setStatus('idle')
    setForm(EMPTY_FORM)
  }

  if (status === 'success') {
    return (
      <Notice
        title="Message received"
        tone="text-status-ok"
        action="Send another message"
        onAction={reset}
      >
        Thanks for reaching out. I will get back to you shortly.
      </Notice>
    )
  }

  if (status === 'mailto') {
    return (
      <Notice
        title="Draft opened in your mail client"
        tone="text-accent"
        action="Back to the form"
        onAction={() => setStatus('idle')}
      >
        Your email client should open with a pre-filled draft to {PROFILE.email}. If it does not,
        copy the address and write to me directly.
      </Notice>
    )
  }

  if (status === 'error') {
    return (
      <Notice
        title="Delivery failed"
        tone="text-status-err"
        role="alert"
        action="Back to your message"
        onAction={() => setStatus('idle')}
      >
        The form could not be sent. Your message is still here, so you can try again or email{' '}
        <a href={`mailto:${PROFILE.email}`} className="text-ink underline underline-offset-4">
          {PROFILE.email}
        </a>{' '}
        directly.
      </Notice>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Field {...fieldProps('name')} label="Name" autoComplete="name" placeholder="Your name" />
        <Field
          {...fieldProps('email')}
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
        />
      </div>
      <Field
        {...fieldProps('subject')}
        label="Subject"
        optional
        autoComplete="off"
        placeholder="Role, research, or project"
      />
      <Field
        {...fieldProps('message')}
        label="Message"
        as="textarea"
        rows={6}
        placeholder="Share the role, research topic, or system you are working on."
      />
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="submit" disabled={loading} className="btn btn-solid">
          {loading ? 'Sending...' : 'Send message'}
        </button>
        <p className="text-sm text-muted">Replies typically within 24 to 48 hours.</p>
      </div>
    </form>
  )
}

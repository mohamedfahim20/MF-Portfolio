import { useState, type FormEvent } from 'react'
import { Mail, Briefcase, FolderGit2, Send } from 'lucide-react'
import { profile } from '../data/profile'
import { useTitle } from '../hooks/useTitle'
import Heading from '../components/Heading'

const endpoint: string = import.meta.env.VITE_FORM_ENDPOINT ?? ''
const fields = ['name', 'email', 'subject', 'message'] as const
type Field = (typeof fields)[number]
type Values = Record<Field, string>
const empty: Values = { name: '', email: '', subject: '', message: '' }

function validate(v: Values) {
  const e: Partial<Values> = {}
  if (v.name.trim().length < 2) e.name = 'Enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = 'Enter an email like name@example.com.'
  if (v.subject.trim().length < 3) e.subject = 'Enter a subject of at least 3 characters.'
  if (v.message.trim().length < 10) e.message = 'Write at least 10 characters.'
  return e
}

export default function Contact() {
  useTitle('Contact', 'Get in touch with Mohamed Fahim M.')
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState<Partial<Values>>({})
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null)

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    setStatus(null)
    const first = fields.find((f) => found[f])
    if (first) {
      (e.currentTarget.elements.namedItem(first) as HTMLElement).focus()
      return
    }
    if (endpoint) {
      setSending(true)
      try {
        const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(values) })
        if (!res.ok) throw new Error()
        setValues(empty)
        setStatus({ ok: true, text: 'Message sent. Thank you.' })
      } catch {
        setStatus({ ok: false, text: 'The message was not sent. Check your connection and try again.' })
      } finally {
        setSending(false)
      }
    } else if (profile.email) {
      const body = `${values.message}\n\nFrom: ${values.name} (${values.email})`
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`
      setStatus({ ok: true, text: `Your email app should open with a draft. It is not sent until you press send there. You can also write to ${profile.email}.` })
    } else {
      setStatus({ ok: false, text: 'Your message was not sent: this form is not connected to an email service yet.' })
    }
  }

  const input = (f: Field, label: string, type = 'text') => {
    const props = {
      id: f, name: f, className: 'field', value: values[f],
      'aria-invalid': !!errors[f], 'aria-describedby': errors[f] ? `${f}-error` : undefined,
      onChange: (ev: { target: { value: string } }) => {
        setValues({ ...values, [f]: ev.target.value })
        setErrors({ ...errors, [f]: undefined })
        setStatus(null)
      },
    }
    return (
      <div className={f === 'name' || f === 'email' ? '' : 'sm:col-span-2'}>
        <label htmlFor={f} className="mb-2 block text-sm">{label}</label>
        {f === 'message' ? <textarea rows={6} {...props} /> : <input type={type} autoComplete={f === 'subject' ? 'off' : f} {...props} />}
        {errors[f] && <p id={`${f}-error`} className="mt-1.5 text-sm text-[#ffb4a8]">{errors[f]}</p>}
      </div>
    )
  }

  const links = [
    { icon: Mail, label: 'Email', value: profile.email, href: profile.email && `mailto:${profile.email}` },
    { icon: Briefcase, label: 'LinkedIn', value: profile.linkedin, href: profile.linkedin },
    { icon: FolderGit2, label: 'GitHub', value: profile.github, href: profile.github },
  ]

  return (
    <>
      <Heading title="Contact" sub="Have a project, an internship or a question? Write to me." />
      <div className="grid gap-10 lg:grid-cols-12">
        <ul className="divide-y divide-leaf/25 border-y border-leaf/25 lg:col-span-4 lg:self-start">
          {links.map((l) => (
            <li key={l.label} className="flex items-center gap-4 py-5">
              <l.icon className="size-6 shrink-0 text-mint" aria-hidden="true" />
              <div className="min-w-0">
                <p className="font-medium">{l.label}</p>
                {l.href
                  ? <a href={l.href} target={l.label === 'Email' ? undefined : '_blank'} rel="noreferrer" className="break-all text-sm text-sage underline hover:text-mint">{l.value}</a>
                  : <p className="text-sm text-sage">Not added yet</p>}
              </div>
            </li>
          ))}
        </ul>
        <form onSubmit={submit} noValidate className="glass grid gap-5 p-5 sm:grid-cols-2 sm:p-8 lg:col-span-8">
          {input('name', 'Name')}
          {input('email', 'Email', 'email')}
          {input('subject', 'Subject')}
          {input('message', 'Message')}
          <div className="sm:col-span-2">
            <button type="submit" disabled={sending} className="btn btn-solid disabled:opacity-60">
              <Send className="size-4" /> {sending ? 'Sending' : 'Send message'}
            </button>
            <p role="status" className={`mt-3 text-sm ${status?.ok ? 'text-mint' : 'text-[#ffb4a8]'}`}>{status?.text}</p>
          </div>
        </form>
      </div>
    </>
  )
}

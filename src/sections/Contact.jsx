import { useState } from 'react'
import { ArrowUpRight, CheckCircle2, Github, Linkedin, Mail, Phone, Send } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { portfolio } from '../data/portfolio'
import { Action, Section } from '../components/ui'

export const contactLinks = [
  { label: 'Email', Icon: Mail, href: `mailto:${portfolio.email}` },
  { label: 'Call', Icon: Phone, href: `tel:${portfolio.phone}` },
  { label: 'LinkedIn', Icon: Linkedin, href: portfolio.linkedIn, external: true },
  { label: 'GitHub', Icon: Github, href: portfolio.github, external: true },
]

function ContactForm() {
  const reduced = useReducedMotion()
  const [draft, setDraft] = useState('')
  function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const fields = new FormData(form)
    for (const element of [form.elements.namedItem('name'), form.elements.namedItem('message')]) {
      element.setCustomValidity(element.value.trim() ? '' : 'Please fill in this field.')
    }
    if (!form.reportValidity()) return
    const name = fields.get('name').trim()
    const body = `${fields.get('message').trim()}\n\n${name}\n${fields.get('email').trim()}`
    const href = `mailto:${portfolio.email}?subject=${encodeURIComponent(`Portfolio inquiry from ${name}`)}&body=${encodeURIComponent(body)}`
    setDraft(href)
    window.location.href = href
  }

  return (
    <form className="contact-form glass" onSubmit={submit}
      onInput={(event) => { event.target.setCustomValidity?.(''); if (draft) setDraft('') }}>
      <div className="form-row">
        <label>Name<input name="name" autoComplete="name" placeholder="Your name" maxLength={100} required /></label>
        <label>Email<input name="email" type="email" autoComplete="email" placeholder="Your email" maxLength={254} required /></label>
      </div>
      <label>Message<textarea name="message" placeholder="Tell me what you’re working on" rows={5} maxLength={1200} required /></label>
      <div className="form-actions">
        <Action type="submit" className="button primary">Open Email Draft <Send size={16} /></Action>
        <span>Opens in your email app.</span>
      </div>
      <div role="status" aria-live="polite">{draft && (
        <motion.p className="form-success" initial={reduced ? false : { opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }}>
          <CheckCircle2 size={18} /> Draft ready. <a href={draft}>Open it again</a>
        </motion.p>
      )}</div>
    </form>
  )
}

export default function Contact() {
  return (
    <Section id="contact" title="Let’s build something together">
      <div className="contact-grid">
        <div className="contact-methods">
          <a className="contact-email" href={contactLinks[0].href}>{portfolio.email}</a>
          <p className="muted">{portfolio.location}</p>
          <div className="contact-links">
            {contactLinks.map(({ label, Icon, href, external }) => <a className="button secondary" key={label} href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
              <Icon size={17} />{label}<ArrowUpRight size={14} />
            </a>)}
          </div>
        </div>
        <ContactForm />
      </div>
    </Section>
  )
}

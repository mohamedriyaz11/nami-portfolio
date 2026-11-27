import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useReducedMotion } from 'framer-motion'
import { Activity, Award, Braces, Database, GraduationCap, Languages, Layers3, Server, Wrench } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import { Section, Tags } from '../components/ui'

function Counter({ value, digits = 0 }) {
  const ref = useRef(null)
  const visible = useInView(ref, { once: true })
  const reduced = useReducedMotion()
  const [display, setDisplay] = useState(null)
  useEffect(() => {
    if (!visible || reduced) return
    const controls = animate(0, value, { duration: 0.55, onUpdate: setDisplay })
    return () => controls.stop()
  }, [visible, reduced, value])
  return <span ref={ref}><span className="sr-only">{value.toFixed(digits)}</span><span aria-hidden="true">{(reduced ? value : display ?? value).toFixed(digits)}</span></span>
}

export function About() {
  const stats = [
    [portfolio.education.cgpa, 'CGPA', 2], [portfolio.experience.length, 'Internships'],
    [portfolio.projects.length, 'Major projects'], [portfolio.certifications.filter(({ issuer }) => issuer === 'Oracle University').length, 'Oracle certification'],
  ]
  return (
    <Section id="about" title="A little about me">
      <div className="about-grid">
        <div className="about-bio">
          <p>{portfolio.summary}</p>
          <div className="profile-detail"><Languages size={20} /><div><h3>Languages</h3><p>{portfolio.languages.join(' · ')}</p></div></div>
          <div className="profile-detail"><Activity size={20} /><div><h3>Interests</h3><Tags items={portfolio.interests} /></div></div>
        </div>
        <dl className="stats glass">
          {stats.map(([value, label, digits]) => <div key={label}><dt>{label}</dt><dd><Counter value={value} digits={digits} /></dd></div>)}
        </dl>
      </div>
    </Section>
  )
}

const skillIcons = [Braces, Layers3, Server, Database, Wrench]

export function Skills() {
  return (
    <Section id="skills" title="Technical skills">
      <div className="skills-grid">
        {portfolio.skills.map(({ group, items, learning }, index) => {
          const Icon = skillIcons[index] ?? Braces
          return (
            <article className="skill-card glass" key={group}>
              <div className="skill-icon"><Icon size={21} /></div>
              <h3>{group}</h3>
              <ul className="tags">{items.map((item) => <li key={item}>{item}{item === learning && <small>Learning</small>}</li>)}</ul>
            </article>
          )
        })}
      </div>
    </Section>
  )
}

export function Experience() {
  const reduced = useReducedMotion()
  return (
    <Section id="experience" title="Internship experience">
      <ol className="timeline">
        <motion.li role="presentation" className="timeline-line" initial={reduced ? false : { scaleY: 0 }} whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.45 }} transition={{ duration: 0.65 }} />
        {portfolio.experience.map((entry) => (
          <li className="timeline-item" key={entry.company}>
            <time>{entry.dates}</time>
            <article className="glass timeline-card">
              <h3>{entry.role}</h3>
              <p className="company">{entry.company}</p>
              {entry.badge && <span className="badge">{entry.badge}</span>}
              <ul className="detail-list">{entry.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export function Education() {
  const { education, certifications, location } = portfolio
  return (
    <Section id="education" title="Education & certifications">
      <div className="education-grid">
        <article className="glass college-card">
          <div className="college-top"><GraduationCap size={30} /></div>
          <h3>{education.college}</h3>
          <p>{education.degree}</p>
          <p className="muted">{location} · {education.years}</p>
          <p className="college-cgpa">{education.cgpa} <span>CGPA</span></p>
        </article>
        <div className="certs">
          {certifications.map(({ name, issuer, date }) => (
            <article key={name} className="glass cert-card">
              <div className="cert-icon"><Award size={23} /></div>
              <div><h3>{name}</h3><p>{issuer}{date && ` · ${date}`}</p></div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  )
}

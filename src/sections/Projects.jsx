import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Bell, BookOpen, CalendarDays, Github, Globe, GraduationCap, Layers3, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { portfolio } from '../data/portfolio'
import { Action, Section, Tags } from '../components/ui'
import { useTilt } from '../hooks/useTilt'

function CampusVisual({ title, modules }) {
  const icons = [BookOpen, CalendarDays, GraduationCap, Bell]
  return (
    <div className="project-visual campus-visual" aria-hidden="true" data-ui>
      <div className="campus-window">
        <div className="campus-header"><i /><i /><i /></div>
        <div className="campus-content"><div><Layers3 size={16} /> {title}</div>
          <div className="campus-modules">{modules.map((name, index) => {
            const Icon = icons[index] ?? Layers3
            return <div key={name}><Icon size={18} />{name}</div>
          })}</div>
        </div>
      </div>
    </div>
  )
}

function RadarVisual() {
  return (
    <div className="project-visual radar-visual" aria-hidden="true">
      <div className="radar">
        <div className="radar-sweep" /><i /><i /><i />
        <div className="radar-heat" /><span className="radar-origin" />
      </div>
    </div>
  )
}

function ProjectLinks({ project }) {
  const links = [[Globe, 'Live Demo', project.demo], [Github, 'GitHub', project.github]]
  return (
    <div className="project-links">
      {links.map(([Icon, text, url]) => url
        ? <a key={text} href={url} target="_blank" rel="noreferrer"><Icon size={16} />{text}<ArrowUpRight size={13} /></a>
        : <button type="button" disabled key={text} aria-label={`${text} link pending`}><Icon size={16} />{text}</button>)}
      {links.some(([, , url]) => !url) && <span>{links.every(([, , url]) => !url) ? 'Links pending' : 'Link pending'}</span>}
    </div>
  )
}

function ProjectCard({ project, open }) {
  const tilt = useTilt(4)
  return (
    <motion.article className="project-card glass" style={tilt.style} {...tilt.handlers}>
      {project.id === 'campus' ? <CampusVisual title={project.title} modules={project.modules} /> : <RadarVisual />}
      <div className="project-body">
        <h3>{project.title}</h3>
        <p className="project-subtitle">{project.subtitle}{project.date && <span className="project-date mono"> · {project.date}</span>}</p>
        <p className="muted">{project.description}</p>
        <Tags items={project.tags} />
        <div className="project-actions">
          <Action type="button" className="text-link" onClick={(event) => open(project, event.currentTarget)}>View details <ArrowUpRight size={16} /></Action>
          <ProjectLinks project={project} />
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState(null)
  const dialog = useRef(null)
  const trigger = useRef(null)

  useEffect(() => {
    const modal = dialog.current
    if (selected && !modal.open) modal.showModal()
  }, [selected])

  function open(project, button) {
    trigger.current = button
    setSelected(project)
  }

  function onClose() {
    setSelected(null)
    trigger.current?.focus()
  }

  return (
    <Section id="projects" title="Selected projects">
      <div className="projects-grid">{portfolio.projects.map((project) => <ProjectCard key={project.id} project={project} open={open} />)}</div>
      <dialog ref={dialog} className="project-dialog" aria-labelledby="project-dialog-title" onClose={onClose}
        onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close() }}>
        {selected && (
          <div className="dialog-content">
            <button className="icon-button dialog-close" type="button" aria-label="Close project details" onClick={() => dialog.current.close()} autoFocus><X size={21} /></button>
            <h3 id="project-dialog-title">{selected.title}</h3>
            <p className="project-subtitle">{selected.subtitle}</p>
            <p>{selected.description}</p>
            <ul className="detail-list">{selected.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
            <Tags items={selected.tags} />
            <ProjectLinks project={selected} />
          </div>
        )}
      </dialog>
    </Section>
  )
}

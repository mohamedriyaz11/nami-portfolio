import { useEffect, useState } from 'react'
import { ArrowDown, ArrowDownToLine, ArrowUpRight, Coffee, Crosshair, MapPin, Smartphone } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { siExpress, siJavascript, siMongodb, siNodedotjs, siReact } from 'simple-icons'
import { nameLines, portfolio } from '../data/portfolio'
import { Action } from '../components/ui'
import { useTilt } from '../hooks/useTilt'

const logos = { React: siReact, 'Node.js': siNodedotjs, MongoDB: siMongodb, 'Express.js': siExpress, JavaScript: siJavascript }
const orbitAngles = [-150, -92, -30, 32, 91, 151]

function Typewriter() {
  const reduced = useReducedMotion()
  const [frame, setFrame] = useState({ role: 0, length: portfolio.roles[0].length, erasing: false })
  const role = portfolio.roles[frame.role]
  useEffect(() => {
    if (reduced) return
    const complete = frame.length === role.length && !frame.erasing
    const timer = setTimeout(() => {
      if (complete) setFrame({ ...frame, erasing: true })
      else if (frame.erasing && frame.length === 0) setFrame({ role: (frame.role + 1) % portfolio.roles.length, length: 0, erasing: false })
      else setFrame({ ...frame, length: frame.length + (frame.erasing ? -1 : 1) })
    }, complete ? 2700 : frame.erasing ? 35 : 65)
    return () => clearTimeout(timer)
  }, [frame, reduced, role])

  return <p className="hero-role" aria-hidden="true"><span>{reduced ? portfolio.roles[0] : role.slice(0, frame.length)}<b /></span></p>
}

function Portrait() {
  const tilt = useTilt(9)
  const reduced = useReducedMotion()
  const [orientation, setOrientation] = useState(false)
  const [needsPermission, setNeedsPermission] = useState(false)
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 650], [0, 68])
  const aim = tilt.aim

  useEffect(() => {
    if (reduced || !window.matchMedia('(pointer: coarse)').matches || !window.DeviceOrientationEvent) return
    if (typeof window.DeviceOrientationEvent.requestPermission === 'function') setNeedsPermission(true)
    else setOrientation(true)
  }, [reduced])

  useEffect(() => {
    if (!orientation || reduced) return
    let baseline
    function onOrientation(event) {
      if (event.beta === null || event.gamma === null) return
      baseline ??= { beta: event.beta, gamma: event.gamma }
      const clamp = (value) => Math.max(-1, Math.min(1, value))
      aim(clamp((event.gamma - baseline.gamma) / 27), clamp((event.beta - baseline.beta) / 27))
    }
    window.addEventListener('deviceorientation', onOrientation)
    return () => window.removeEventListener('deviceorientation', onOrientation)
  }, [orientation, reduced, aim])

  async function enableOrientation() {
    try { setOrientation(await window.DeviceOrientationEvent.requestPermission() === 'granted') }
    catch { setOrientation(false) }
    finally { setNeedsPermission(false) }
  }

  return (
    <motion.div className="portrait-stage" style={reduced ? undefined : { y }} data-sensor-active={orientation || undefined}>
      <div className="orbital-frame" aria-hidden="true">
        <div className="orbital-axis orbital-axis-x" /><div className="orbital-axis orbital-axis-y" />
        <div className="orbital-ring ring-outer" /><div className="orbital-ring ring-middle" /><div className="orbital-ring ring-inner" />
        <span className="orbital-star star-one">+</span><span className="orbital-star star-two">+</span><span className="orbital-star star-three">+</span>
      </div>
      <motion.div className="portrait-tilt" style={tilt.style} {...tilt.handlers}>
        <div className="portrait-ring" />
        <div className="portrait-crop">
          <img src={portfolio.portrait} alt={`Portrait of ${portfolio.name}`} width="565" height="565" fetchPriority="high" />
          <span className="portrait-sheen" aria-hidden="true" />
        </div>
      </motion.div>
      <ul className="orbit" aria-label="Featured skills">
        {portfolio.orbit.map((skill, index) => (
          <li key={skill} style={{ '--angle': `${orbitAngles[index]}deg` }}>
            <span className="orbit-icon" tabIndex={0} aria-label={skill}>
              {logos[skill] ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d={logos[skill].path} /></svg> : <Coffee aria-hidden="true" />}
              <span className="orbit-tip" aria-hidden="true">{skill}</span>
            </span>
          </li>
        ))}
      </ul>
      {needsPermission && !reduced && <button className="sensor-button" type="button" onClick={enableOrientation}><Smartphone size={15} /> Enable tilt</button>}
    </motion.div>
  )
}

export default function Hero() {
  const reduced = useReducedMotion()
  return (
    <section id="home" className="hero shell" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="hero-main">
        <div className="hero-copy">
          <p className="hero-kicker"><i />{portfolio.goal}</p>
          <h1 id="hero-title" aria-label={`${portfolio.name}, ${portfolio.roles[0]}`}>
            {nameLines.map((part, line) => <span className={`name-line name-line-${line}`} key={part} aria-hidden="true">
              {Array.from(part).map((letter, index) => <motion.span key={index} initial={reduced ? false : { opacity: 0, y: '32%' }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduced ? 0 : (line * nameLines[0].length + index) * 0.052, duration: reduced ? 0 : 0.34 }}>{letter === ' ' ? '\u00a0' : letter}</motion.span>)}
            </span>)}
          </h1>
          <Typewriter />
          <p className="hero-tagline">{portfolio.tagline}</p>
          <div className="hero-actions">
            <Action className="button primary" href="#contact">Hire Me <ArrowUpRight size={18} /></Action>
            <Action className="button secondary" href={portfolio.resume} download>Download Resume <ArrowDownToLine size={16} /></Action>
          </div>
          <a href="#projects" className="text-link hero-project-link">View Projects <ArrowRightIcon /></a>
        </div>
        <Portrait />
      </div>
      <div className="hero-meta">
        <a className="scroll-cue" href="#about"><ArrowDown size={15} /> Scroll to explore</a>
        <span><MapPin size={15} /> {portfolio.location}</span>
        <span><Crosshair size={15} /> {portfolio.education.degree} · {portfolio.education.cgpa} CGPA</span>
      </div>
    </section>
  )
}

function ArrowRightIcon() { return <ArrowUpRight size={15} aria-hidden="true" /> }

import { useEffect, useState } from 'react'
import { ArrowUp, ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { portfolio, navigation } from './data/portfolio'
import { Action } from './components/ui'
import Atmosphere from './components/Atmosphere'
import Hero from './sections/Hero'
import { About, Education, Experience, Skills } from './sections/Profile'
import Projects from './sections/Projects'
import Contact, { contactLinks } from './sections/Contact'

function useActiveSection() {
  const [active, setActive] = useState('home')
  useEffect(() => {
    const sections = ['home', ...navigation.map(([id]) => id)].map((id) => document.getElementById(id))
    let frame = 0
    function update() {
      const line = Math.min(220, window.innerHeight * 0.36)
      const current = sections.findLast((section) => section.getBoundingClientRect().top <= line)
      const atBottom = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2
      setActive(atBottom ? 'contact' : current?.id ?? 'home')
    }
    function schedule() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])
  return active
}

function Header({ active, theme, toggleTheme, progress }) {
  const [menu, setMenu] = useState(false)
  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && menu) {
        setMenu(false)
        document.getElementById('menu-toggle').focus()
      }
    }}>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <div className="nav-inner shell">
        <a className="nav-brand" href="#home" onClick={() => setMenu(false)}>{portfolio.name}</a>
        <nav aria-label="Main navigation" className={menu ? 'nav-links is-open' : 'nav-links'}>
          {navigation.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)} aria-current={active === id ? 'location' : undefined}>{label}</a>)}
        </nav>
        <div className="nav-controls">
          <button className="icon-button" type="button" onClick={toggleTheme} aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>{theme === 'dark' ? <Sun size={19} /> : <Moon size={18} />}</button>
          <button className="icon-button menu-toggle" id="menu-toggle" type="button" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X size={21} /> : <Menu size={21} />}</button>
        </div>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <span>© {portfolio.name}</span>
        <div className="footer-social">{contactLinks.map(({ label, Icon, href, external }) => <a className="icon-button" key={label} aria-label={label} href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}><Icon size={17} /></a>)}</div>
        <a href="#home" className="text-link">Back to top <ArrowUp size={15} /></a>
      </div>
    </footer>
  )
}

export default function App() {
  const reduced = useReducedMotion()
  const [theme, setTheme] = useState(document.documentElement.dataset.theme)
  const [showHire, setShowHire] = useState(window.scrollY > 190)
  const active = useActiveSection()
  const { scrollY, scrollYProgress } = useScroll()
  const floatingOpacity = useTransform(scrollY, [0, 190, 300], [0, 0, 1])

  useEffect(() => {
    // The initial fragment can be processed before React mounts its section.
    const target = document.getElementById(window.location.hash.slice(1))
    if (!target) return
    const frame = requestAnimationFrame(() => target.scrollIntoView({ behavior: 'instant' }))
    return () => cancelAnimationFrame(frame)
  }, [])

  useEffect(() => scrollY.on('change', (value) => setShowHire(value > 190)), [scrollY])
  function changeTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.dataset.theme = next
    document.querySelector('meta[name="theme-color"]').content = next === 'light' ? '#fffdf9' : '#241913'
    try { localStorage.setItem('portfolio-theme', next) } catch {}
  }

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Atmosphere />
      <Header active={active} theme={theme} toggleTheme={changeTheme} progress={scrollYProgress} />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About /><Skills /><Experience /><Projects /><Education /><Contact />
      </main>
      <Footer />
      {showHire && active !== 'contact' && <motion.div className="floating-hire" style={reduced ? undefined : { opacity: floatingOpacity }}>
        <Action className="button primary" href="#contact">Hire Me <ArrowUpRight size={16} /></Action>
      </motion.div>}
    </>
  )
}

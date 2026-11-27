import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { Children } from 'react'

export function Action({ children, className = '', href, ...props }) {
  const reduced = useReducedMotion()
  const dx = useMotionValue(0)
  const dy = useMotionValue(0)
  const x = useSpring(dx, { stiffness: 260, damping: 19 })
  const y = useSpring(dy, { stiffness: 260, damping: 19 })
  const Tag = href ? motion.a : motion.button
  return (
    <Tag href={href} className={className} style={{ x, y }} whileTap={reduced ? undefined : { scale: 0.97 }}
      onPointerMove={(event) => {
        if (reduced || event.pointerType === 'touch') return
        const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
        dx.set((event.clientX - left - width / 2) * 0.13)
        dy.set((event.clientY - top - height / 2) * 0.18)
      }}
      onPointerLeave={() => { dx.set(0); dy.set(0) }} {...props}>
      {children}
    </Tag>
  )
}

export function Section({ id, title, children }) {
  const reduced = useReducedMotion()
  const variants = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.48 } } }
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="section shell" tabIndex={-1}>
      <motion.div initial={reduced ? false : 'hidden'} whileInView="visible" viewport={{ once: true, amount: 'some', margin: '0px 0px -45px 0px' }}
        variants={{ visible: { transition: { staggerChildren: 0.08 } } }}>
        <motion.h2 variants={variants} className="section-heading" id={`${id}-title`}>{title}</motion.h2>
        {Children.map(children, (child) => <motion.div variants={variants}>{child}</motion.div>)}
      </motion.div>
    </section>
  )
}

export function Tags({ items }) {
  return <ul className="tags" aria-label="Topics">{items.map((item) => <li key={item}>{item}</li>)}</ul>
}

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { useApp } from './AppContext.jsx'

export const luxe = [0.76, 0, 0.24, 1]
export const soft = [0.22, 1, 0.36, 1]

// Lines rise out of a mask. `onReady` holds them back until the splash has gone.
export function RevealLines({ as = 'h2', lines, className = '', delay = 0, onReady = false, stagger = 0.09 }) {
  const { ready } = useApp()
  const Tag = motion[as]
  const trigger = onReady
    ? { animate: ready ? 'in' : 'out' }
    : { whileInView: 'in', viewport: { once: true, amount: 0.3 } }

  return (
    <Tag className={className} initial="out" {...trigger} aria-label={lines.join(' ')}>
      {lines.map((line, i) => (
        <span key={i} aria-hidden className="block overflow-hidden pb-[0.12em]">
          <motion.span
            className="block"
            variants={{ out: { y: '115%' }, in: { y: '0%' } }}
            transition={{ duration: 1.2, ease: soft, delay: delay + i * stagger }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

export function FadeUp({ children, className = '', delay = 0, y = 28, as = 'div' }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.1, ease: soft, delay }}
    >
      {children}
    </Tag>
  )
}

// Children marked with StaggerItem arrive one after another.
export function Stagger({ children, className = '', as = 'div', gap = 0.08, amount = 0.15 }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{ show: { transition: { staggerChildren: gap } } }}
    >
      {children}
    </Tag>
  )
}

export function StaggerItem({ children, className = '', as = 'div' }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      variants={{
        hidden: { opacity: 0, y: 32 },
        show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: soft } },
      }}
    >
      {children}
    </Tag>
  )
}

export function SectionHeading({ eyebrow, title, text, dark = false, center = false, className = 'mb-12' }) {
  const muted = dark ? 'text-paper/65' : 'text-ash'
  return (
    <div className={`${center ? 'mx-auto max-w-2xl text-center' : 'max-w-xl'} ${className}`}>
      <div className={`mb-4 flex items-center gap-3 ${center ? 'justify-center' : ''}`}>
        <motion.span
          aria-hidden
          className={`h-px w-10 origin-left ${dark ? 'bg-paper/60' : 'bg-ink/50'}`}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: luxe }}
        />
        <p className={`eyebrow ${muted}`}>{eyebrow}</p>
      </div>
      <RevealLines lines={[title]} className="display display-xl" />
      {text && <FadeUp delay={0.15}><p className={`mt-4 leading-relaxed ${muted}`}>{text}</p></FadeUp>}
    </div>
  )
}

function Word({ word, progress, range }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  return <motion.span style={{ opacity }}>{word} </motion.span>
}

// Words ink in one at a time as the paragraph moves through the viewport.
export function WordScrub({ text, className = '' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className={`relative ${className}`} aria-label={text}>
      <span aria-hidden>
        {words.map((word, i) => (
          <Word
            key={i}
            word={word}
            progress={scrollYProgress}
            range={[i / words.length, (i + 1) / words.length]}
          />
        ))}
      </span>
    </p>
  )
}

const wipes = {
  up: 'inset(100% 0% 0% 0%)',
  down: 'inset(0% 0% 100% 0%)',
  left: 'inset(0% 0% 0% 100%)',
  right: 'inset(0% 100% 0% 0%)',
}

// Content wipes into view from one side. The outer box watches the viewport and is
// never clipped itself, so mobile browsers that skip clipped elements still start it.
// Give the outer box its size (and position) through `className`.
export function Wipe({ children, className = '', from = 'up', delay = 0, duration = 1.3 }) {
  return (
    <motion.div className={className} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.05 }}>
      <motion.div
        className="absolute inset-0"
        variants={{ hidden: { clipPath: wipes[from] }, shown: { clipPath: 'inset(0% 0% 0% 0%)' } }}
        transition={{ duration, ease: luxe, delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

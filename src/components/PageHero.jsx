import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'motion/react'
import { useApp } from './AppContext.jsx'
import { Picture } from './Photo.jsx'
import { RevealLines, luxe, soft } from './Motion.jsx'

export default function PageHero({ eyebrow, title, text, image, alt = '', position = 'center' }) {
  const { ready } = useApp()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section ref={ref} className="relative flex h-[66svh] min-h-[440px] items-end overflow-hidden bg-ink text-paper">
      <motion.div className="absolute inset-0" style={{ y }}>
        <div className={`size-full ${ready ? 'ken-burns' : ''}`}>
          <Picture name={image} alt={alt} priority className="size-full object-cover" style={{ objectPosition: position }} />
        </div>
      </motion.div>
      <div className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/35 to-ink/55" />

      <motion.div className="gutter relative w-full pb-10" style={{ opacity: fade }}>
        <motion.nav
          aria-label="Breadcrumb"
          className="eyebrow mb-4 flex gap-3 text-paper/80"
          initial={{ opacity: 0, y: 10 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8, ease: soft, delay: 0.1 }}
        >
          <Link to="/" className="link-line">Home</Link>
          <span aria-hidden>/</span>
          <span>{eyebrow}</span>
        </motion.nav>
        <RevealLines as="h1" lines={[title]} onReady delay={0.2} className="display display-hero" />
        {text && (
          <motion.p
            className="mt-3 max-w-lg leading-relaxed text-paper/80"
            initial={{ opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.9, ease: soft, delay: 0.45 }}
          >
            {text}
          </motion.p>
        )}
        <motion.div
          aria-hidden
          className="mt-7 h-px origin-left bg-paper/40"
          initial={{ scaleX: 0 }}
          animate={ready ? { scaleX: 1 } : undefined}
          transition={{ duration: 1.5, ease: luxe, delay: 0.3 }}
        />
      </motion.div>
    </section>
  )
}

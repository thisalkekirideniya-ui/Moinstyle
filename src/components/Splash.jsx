import { useEffect, useState } from 'react'
import { animate, motion, useMotionValue, useMotionValueEvent } from 'motion/react'
import { Mark, Name, Script } from './Logo.jsx'
import { useContent } from './ContentContext.jsx'
import { luxe, soft } from './Motion.jsx'
import { imageSrc, imageSrcSet } from '../data/helpers.js'

const HOLD = 2.5 // seconds the logo plays before the curtains open
const MAX_WAIT = 2000 // extra ms to wait on a slow connection

// Loads the first hero photo at the same size the hero will pick (phones get the
// smaller file), so the splash never waits on a download the page won't use.
const preload = (name) =>
  new Promise((resolve) => {
    const image = new Image()
    image.onload = image.onerror = resolve
    image.sizes = '100vw'
    image.srcset = imageSrcSet(name)
    image.src = imageSrc(name)
  })

// Plays in full on every device, even when the phone asks for reduced motion
// (many Android phones do this in battery saver), so mobile matches desktop.
export default function Splash({ onReveal, onDone }) {
  const { site, pages } = useContent()
  const firstSlide = pages.home.hero.slides[0]?.name
  const [leaving, setLeaving] = useState(false)
  const [percent, setPercent] = useState(0)
  const progress = useMotionValue(0)

  useMotionValueEvent(progress, 'change', (value) => setPercent(Math.round(value)))

  useEffect(() => {
    let live = true
    const assets = Promise.all([document.fonts?.ready, firstSlide ? preload(firstSlide) : null])
    const timeout = new Promise((resolve) => setTimeout(resolve, HOLD * 1000 + MAX_WAIT))
    const played = new Promise((resolve) => setTimeout(resolve, HOLD * 1000))
    // Count to 90 while the logo plays; the last stretch waits for the photo.
    let controls = animate(progress, 90, { duration: HOLD, ease: [0.45, 0, 0.2, 1] })

    Promise.all([played, Promise.race([assets, timeout])]).then(async () => {
      if (!live) return
      controls.stop()
      controls = animate(progress, 100, { duration: 0.35, ease: 'easeOut' })
      await controls
      if (!live) return
      setLeaving(true)
      setTimeout(() => live && onReveal(), 450)
      setTimeout(() => live && onDone(), 1350)
    })
    return () => {
      live = false
      controls.stop()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onDone, onReveal, progress])

  const panel = { duration: 1.15, ease: luxe }

  return (
    <div className="fixed inset-0 z-[100] text-paper" role="status" aria-label={`Loading ${site.name}`}>
      <motion.div className="absolute inset-x-0 top-0 h-[50.5%] bg-ink" animate={{ y: leaving ? '-100%' : '0%' }} transition={panel} />
      <motion.div className="absolute inset-x-0 bottom-0 h-[50.5%] bg-ink" animate={{ y: leaving ? '100%' : '0%' }} transition={panel} />

      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center gap-[clamp(1.5rem,4vh,2.75rem)]"
        animate={leaving ? { opacity: 0, scale: 0.94 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: soft }}
      >
        <div className="relative size-[clamp(112px,20vh,180px)]">
          <svg viewBox="0 0 100 100" className="absolute top-[-9%] left-[-9%] size-[118%] -rotate-90" fill="none" aria-hidden>
            <motion.circle
              cx="50"
              cy="50"
              r="49.5"
              stroke="currentColor"
              strokeWidth="0.35"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.3, ease: luxe }}
            />
          </svg>
          <motion.div
            initial={{ clipPath: 'circle(0% at 50% 50%)' }}
            animate={{ clipPath: 'circle(72% at 50% 50%)' }}
            transition={{ duration: 1.1, ease: luxe, delay: 0.5 }}
          >
            <Mark className="block size-full" />
          </motion.div>
        </div>

        <div className="relative aspect-[1080/480] w-[clamp(220px,34vh,340px)]">
          <div className="absolute inset-x-0 top-0 overflow-hidden">
            <motion.div
              initial={{ y: '105%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 1, ease: soft, delay: 1.05 }}
            >
              <Name className="block w-full" />
            </motion.div>
          </div>
          <motion.div
            className="absolute inset-x-0 top-[43.75%]"
            initial={{ clipPath: 'inset(0% 100% 0% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            transition={{ duration: 1.05, ease: [0.45, 0, 0.55, 1], delay: 1.45 }}
          >
            <Script className="block w-full" />
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="gutter absolute inset-x-0 bottom-7 flex items-end justify-between text-paper/60"
        animate={{ opacity: leaving ? 0 : 1 }}
        transition={{ duration: 0.3 }}
      >
        <span className="eyebrow">{site.country}</span>
        <span className="display text-2xl tabular-nums text-paper">{percent}</span>
      </motion.div>
      <motion.div
        className="absolute bottom-0 left-0 h-px w-full origin-left bg-paper/60"
        style={{ scaleX: percent / 100 }}
        animate={{ opacity: leaving ? 0 : 1 }}
      />
    </div>
  )
}

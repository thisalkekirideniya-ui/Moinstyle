import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { SectionHeading, soft } from './Motion.jsx'
import { useContent } from './ContentContext.jsx'

const AUTOPLAY_MS = 7000

const Star = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" className="size-4" aria-hidden>
    <path d="m10 1.8 2.5 5.3 5.8.8-4.2 4 1 5.8L10 14.2 4.9 17l1-5.8-4.2-4 5.8-.8L10 1.8Z" />
  </svg>
)

export default function Testimonials() {
  const { reviews } = useContent()
  const feedback = reviews.items
  const [[index, direction], setSlide] = useState([0, 1])
  const [paused, setPaused] = useState(false)

  const go = (by) => setSlide(([current]) => [(current + by + feedback.length) % feedback.length, by])

  useEffect(() => {
    if (paused || feedback.length < 2) return
    const timer = setTimeout(() => go(1), AUTOPLAY_MS)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, paused])

  if (!feedback.length) return null
  const item = feedback[Math.min(index, feedback.length - 1)]
  const arrow = 'grid size-12 place-items-center rounded-full border border-paper/30 transition-colors duration-300 hover:bg-paper hover:text-ink'

  return (
    <section className="gutter relative overflow-hidden bg-ink py-[clamp(4rem,12vh,7.5rem)] text-paper">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading
            dark
            eyebrow={reviews.eyebrow}
            title={reviews.title}
            text={reviews.text}
            className="mb-8"
          />
          <div className="flex gap-3">
            <button type="button" aria-label="Previous review" className={arrow} onClick={() => go(-1)}>←</button>
            <button type="button" aria-label="Next review" className={arrow} onClick={() => go(1)}>→</button>
          </div>
        </div>

        <div
          className="relative min-h-[300px] lg:col-span-7 lg:col-start-6"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <span aria-hidden className="display absolute -top-8 right-0 text-[8rem] leading-none text-paper/10 select-none">“</span>
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.figure
              key={index}
              className="relative"
              custom={direction}
              variants={{
                enter: (d) => ({ opacity: 0, x: 40 * d }),
                center: { opacity: 1, x: 0 },
                exit: (d) => ({ opacity: 0, x: -40 * d }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.6, ease: soft }}
            >
              <div className="mb-5 flex gap-1" role="img" aria-label={`Rated ${item.rating} out of 5`}>
                {Array.from({ length: Math.max(0, Math.min(5, Number(item.rating) || 0)) }, (_, i) => <Star key={i} />)}
              </div>
              <blockquote className="display display-lg leading-snug">{item.quote}</blockquote>
              <figcaption className="mt-7 flex items-center gap-4">
                <span className="display grid size-12 place-items-center rounded-full border border-paper/40 text-lg">
                  {(item.name || '').charAt(0)}
                </span>
                <span>
                  <span className="block">{item.name}</span>
                  <span className="text-sm text-paper/60">{item.service}</span>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>

          <div className="mt-8 flex gap-2">
            {feedback.map((entry, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show review ${i + 1}`}
                aria-current={i === index || undefined}
                onClick={() => setSlide([i, i > index ? 1 : -1])}
                className="py-3"
              >
                <span className={`block h-0.5 transition-all duration-500 ${i === index ? 'w-10 bg-paper' : 'w-5 bg-paper/30'}`} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

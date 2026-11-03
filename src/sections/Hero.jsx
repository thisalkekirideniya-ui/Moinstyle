import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react'
import Button from '../components/Button.jsx'
import RotatingBadge from '../components/RotatingBadge.jsx'
import { useApp } from '../components/AppContext.jsx'
import { Picture } from '../components/Photo.jsx'
import { luxe, soft } from '../components/Motion.jsx'

export const heroSlides = [
  {
    name: 'hair-02',
    tab: 'Hair',
    position: '60% 30%',
    alt: 'Stylist blow drying a client in the salon',
    eyebrow: 'Hair & colour',
    lines: ['Hair that turns', 'heads, every day'],
    text: 'Cuts, colour and care from one of Sri Lanka\'s most loved salons.',
    to: '/services#hair',
  },
  {
    name: 'bride-01',
    tab: 'Bridal',
    position: '50% 17%',
    alt: 'Bride in a red and gold saree',
    eyebrow: 'Bridal dressing',
    lines: ['Your most beautiful', 'day starts here'],
    text: 'Complete bridal hair, makeup and dressing for every tradition.',
    to: '/services#bridal',
  },
  {
    name: 'skin-01',
    tab: 'Skin',
    position: '50% 40%',
    alt: 'Facial treatment in the salon',
    eyebrow: 'Skin & beauty',
    lines: ['Time to relax,', 'glow and unwind'],
    text: 'Facials, nails and beauty treatments made for quiet moments.',
    to: '/services#skin',
  },
  {
    name: 'men-05',
    tab: 'Grooming',
    position: '50% 28%',
    alt: 'Barber styling a client',
    eyebrow: 'For gentlemen',
    lines: ['Sharp cuts,', 'clean grooming'],
    text: 'Haircuts, beard work and hot towel shaves done with care.',
    to: '/services#men',
  },
]

const SLIDE_MS = 6500
const spring = { stiffness: 60, damping: 20 }

export default function Hero() {
  const { ready } = useApp()
  const [step, setStep] = useState(0)
  const index = step % heroSlides.length
  const slide = heroSlides[index]

  // The photograph leans gently away from the pointer.
  const x = useSpring(useMotionValue(0), spring)
  const y = useSpring(useMotionValue(0), spring)
  const lean = (event) => {
    x.set((event.clientX / window.innerWidth - 0.5) * -22)
    y.set((event.clientY / window.innerHeight - 0.5) * -14)
  }

  useEffect(() => {
    if (!ready) return
    const timer = setTimeout(() => setStep((value) => value + 1), SLIDE_MS)
    return () => clearTimeout(timer)
  }, [ready, step])

  const show = (i) => setStep((value) => value + ((i - index + heroSlides.length) % heroSlides.length || heroSlides.length))

  return (
    <section onMouseMove={lean} className="relative h-svh min-h-[640px] overflow-hidden bg-ink text-paper">
      <motion.div className="absolute -inset-6 isolate" style={{ x, y }}>
        <AnimatePresence initial={false}>
          <motion.div
            key={step}
            className="absolute inset-0 overflow-hidden"
            style={{ zIndex: step }}
            initial={{ clipPath: 'inset(0% 0% 0% 100%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ opacity: 1, transition: { duration: 1.3 } }}
            transition={{ duration: 1.3, ease: luxe }}
          >
            <div className={`size-full ${ready ? 'ken-burns' : ''}`}>
              <Picture
                name={slide.name}
                alt={slide.alt}
                priority
                className="size-full object-cover"
                style={{ objectPosition: slide.position }}
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      <div className="absolute inset-0 bg-linear-to-r from-ink/85 via-ink/40 to-ink/5" />
      <div className="absolute inset-0 bg-linear-to-t from-ink/70 via-transparent to-ink/40" />

      <div className="gutter absolute inset-x-0 top-1/2 -translate-y-[56%]">
        {ready && (
          <div className="max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div key={step} initial="hidden" animate="show" exit="leave">
                <motion.p
                  className="eyebrow mb-4 flex items-center gap-3 text-paper/85"
                  variants={{
                    hidden: { opacity: 0, x: -16 },
                    show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: soft, delay: 0.3 } },
                    leave: { opacity: 0, transition: { duration: 0.3 } },
                  }}
                >
                  <span aria-hidden className="h-px w-10 bg-paper/70" />
                  {slide.eyebrow}
                </motion.p>
                <h1 className="display display-hero" aria-label={slide.lines.join(' ')}>
                  {slide.lines.map((line, i) => (
                    <span key={line} aria-hidden className="block overflow-hidden pb-[0.1em]">
                      <motion.span
                        className="block"
                        variants={{
                          hidden: { y: '110%' },
                          show: { y: '0%', transition: { duration: 0.95, ease: soft, delay: 0.4 + i * 0.1 } },
                          leave: { y: '-110%', transition: { duration: 0.4, ease: luxe } },
                        }}
                      >
                        {line}
                      </motion.span>
                    </span>
                  ))}
                </h1>
                <motion.p
                  className="mt-4 max-w-md leading-relaxed text-paper/85"
                  variants={{
                    hidden: { opacity: 0, y: 14 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: soft, delay: 0.65 } },
                    leave: { opacity: 0, transition: { duration: 0.3 } },
                  }}
                >
                  {slide.text}
                </motion.p>
              </motion.div>
            </AnimatePresence>
            <motion.div
              className="mt-7 flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: soft, delay: 0.8 }}
            >
              <Button to="/contact" tone="solid">Book appointment</Button>
              <Button to={slide.to} tone="dark">Discover</Button>
            </motion.div>
          </div>
        )}
      </div>

      <motion.div
        className="gutter absolute right-0 bottom-28 z-10 hidden lg:block"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={ready ? { opacity: 1, scale: 1 } : undefined}
        transition={{ duration: 1, ease: soft, delay: 1 }}
      >
        <RotatingBadge />
      </motion.div>

      <motion.div
        className="gutter absolute inset-x-0 bottom-6 grid grid-cols-4 gap-3 sm:gap-6"
        initial={{ opacity: 0, y: 16 }}
        animate={ready ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.9, ease: soft, delay: 1 }}
      >
        {heroSlides.map((item, i) => (
          <button
            key={item.name}
            type="button"
            aria-label={`Show ${item.tab}`}
            aria-current={i === index || undefined}
            onClick={() => show(i)}
            className="py-2 text-left"
          >
            <span className="block h-px bg-paper/30">
              {i === index && (
                <motion.span
                  key={step}
                  className="block h-px origin-left bg-paper"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: ready ? 1 : 0 }}
                  transition={{ duration: SLIDE_MS / 1000, ease: 'linear' }}
                />
              )}
            </span>
            <span className={`eyebrow mt-3 block transition-opacity duration-500 max-sm:text-[0.6rem] max-sm:tracking-[0.14em] ${i === index ? 'opacity-100' : 'opacity-60'}`}>
              {item.tab}
            </span>
          </button>
        ))}
      </motion.div>
    </section>
  )
}

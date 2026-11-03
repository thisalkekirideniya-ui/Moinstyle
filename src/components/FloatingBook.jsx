import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { soft } from './Motion.jsx'

// A thin reading-progress line, plus a booking button once the visitor has scrolled.
export default function FloatingBook() {
  const { pathname } = useLocation()
  const { scrollY, scrollYProgress } = useScroll()
  const [show, setShow] = useState(false)

  useMotionValueEvent(scrollY, 'change', (y) => setShow(y > window.innerHeight * 0.8))

  return (
    <>
      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-ink"
        style={{ scaleX: scrollYProgress }}
      />
      <AnimatePresence>
        {show && pathname !== '/contact' && (
          <motion.div
            className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.5, ease: soft }}
          >
            <Link
              to="/contact"
              className="eyebrow block rounded-full border border-paper/30 bg-ink px-6 py-3.5 text-paper shadow-lg transition-transform duration-300 hover:-translate-y-0.5"
            >
              Book now
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

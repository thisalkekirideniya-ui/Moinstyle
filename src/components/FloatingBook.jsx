import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { soft } from './Motion.jsx'
import { glyphs } from './SocialIcons.jsx'
import { useContent } from './ContentContext.jsx'
import { whatsappDigits } from '../data/helpers.js'

const CHAT_MESSAGE = 'Hello, I would like to book an appointment.'

// A thin reading-progress line, a WhatsApp chat button (once a number is set in the
// admin panel) and a booking button that appears once the visitor has scrolled.
export default function FloatingBook() {
  const { pathname } = useLocation()
  const { site } = useContent()
  const { scrollY, scrollYProgress } = useScroll()
  const [show, setShow] = useState(false)
  const whatsapp = whatsappDigits(site)

  useMotionValueEvent(scrollY, 'change', (y) => setShow(y > window.innerHeight * 0.8))

  return (
    <>
      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-ink"
        style={{ scaleX: scrollYProgress }}
      />
      <div className="fixed right-4 bottom-4 z-40 flex items-center gap-3 sm:right-6 sm:bottom-6">
        <AnimatePresence>
          {show && pathname !== '/contact' && (
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 24 }}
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
        {whatsapp && (
          <motion.a
            href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(CHAT_MESSAGE)}`}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat with us on WhatsApp"
            title="Chat with us on WhatsApp"
            className="relative grid size-13 place-items-center rounded-full border border-paper/30 bg-ink text-paper shadow-lg transition-transform duration-300 hover:-translate-y-0.5"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: soft, delay: 0.4 }}
          >
            <span aria-hidden className="absolute inset-0 animate-ping rounded-full border border-ink/40 [animation-duration:2.4s]" />
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="size-6" aria-hidden>
              {glyphs.WhatsApp}
            </svg>
          </motion.a>
        )}
      </div>
    </>
  )
}

import { useCallback, useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { AppProvider, useApp } from './components/AppContext.jsx'
import Splash from './components/Splash.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import FloatingBook from './components/FloatingBook.jsx'
import { Mark } from './components/Logo.jsx'
import { luxe } from './components/Motion.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Services from './pages/Services.jsx'
import Gallery from './pages/Gallery.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'

function Pages() {
  const location = useLocation()
  const { scrollTop } = useApp()

  return (
    // No `initial={false}` here: it would also switch off the entrance animations of
    // every element on the first page a visitor lands on. The splash hides this curtain.
    <AnimatePresence mode="wait" onExitComplete={scrollTop}>
      <motion.div key={location.pathname}>
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[80] grid place-items-center bg-ink text-paper"
          initial={{ y: '0%' }}
          animate={{ y: '-100%', transition: { duration: 0.8, ease: luxe, delay: 0.15 } }}
          exit={{ y: ['100%', '0%'], transition: { duration: 0.6, ease: luxe } }}
        >
          <Mark className="size-14" />
        </motion.div>
        <main>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </motion.div>
    </AnimatePresence>
  )
}

function Shell() {
  const { setReady, lockScroll } = useApp()
  const [splash, setSplash] = useState(true)

  useEffect(() => {
    lockScroll(splash)
  }, [splash, lockScroll])

  const reveal = useCallback(() => setReady(true), [setReady])
  const finish = useCallback(() => setSplash(false), [])

  return (
    <>
      {splash && <Splash onReveal={reveal} onDone={finish} />}
      <Header />
      <Pages />
      <FloatingBook />
    </>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="never">
      <AppProvider>
        <Shell />
      </AppProvider>
    </MotionConfig>
  )
}

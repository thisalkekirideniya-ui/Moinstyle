import { motion } from 'motion/react'
import Button from '../components/Button.jsx'
import { FadeUp, RevealLines, luxe } from '../components/Motion.jsx'
import usePageTitle from '../components/usePageTitle.js'
import { useContent } from '../components/ContentContext.jsx'

export default function NotFound() {
  usePageTitle('Page not found')
  const page = useContent().pages.notFound
  return (
    <section className="gutter relative flex h-svh flex-col items-start justify-center overflow-hidden bg-ink text-paper">
      <motion.span
        aria-hidden
        className="display pointer-events-none absolute -right-[4vw] bottom-[-6vw] text-[42vw] leading-none text-paper/5 select-none"
        initial={{ opacity: 0, y: '12%' }}
        animate={{ opacity: 1, y: '0%' }}
        transition={{ duration: 1.6, ease: luxe, delay: 0.3 }}
      >
        404
      </motion.span>
      <FadeUp y={12}><p className="eyebrow mb-6 text-paper/60">404</p></FadeUp>
      <RevealLines as="h1" lines={page.lines} delay={0.15} className="display display-2xl mb-8" />
      <FadeUp delay={0.45}><Button to="/" tone="dark">{page.buttonLabel}</Button></FadeUp>
    </section>
  )
}

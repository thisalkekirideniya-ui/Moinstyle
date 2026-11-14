import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { hasRealPhone, socialsOf, telHref } from '../data/helpers.js'
import { useContent } from './ContentContext.jsx'
import { useApp } from './AppContext.jsx'
import { Mark, Name } from './Logo.jsx'
import { Picture } from './Photo.jsx'
import { luxe, soft } from './Motion.jsx'

function Menu({ onClose }) {
  const { nav, site } = useContent()
  const socials = socialsOf(site)
  const [active, setActive] = useState(nav[0]?.image)

  return (
    <motion.div
      id="site-menu"
      className="fixed inset-0 z-40 flex bg-ink text-paper"
      initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
      animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
      transition={{ duration: 0.85, ease: luxe }}
    >
      <div className="gutter flex flex-1 flex-col justify-between pt-28 pb-8">
        <nav aria-label="Menu" className="flex flex-col gap-1">
          {nav.map((item, i) => (
            <div key={item.to} className="overflow-hidden">
              <motion.div
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                exit={{ y: '110%' }}
                transition={{ duration: 0.8, ease: soft, delay: 0.2 + i * 0.06 }}
              >
                <Link
                  to={item.to}
                  onClick={onClose}
                  onMouseEnter={() => setActive(item.image)}
                  className="display block text-[clamp(2.25rem,8vw,3.25rem)] leading-[1.2] transition-[padding] duration-500 ease-luxe hover:pl-3"
                >
                  {item.label}
                </Link>
              </motion.div>
            </div>
          ))}
        </nav>
        <div className="flex flex-wrap items-end justify-between gap-4 text-sm text-paper/60">
          <p>{site.address}</p>
          <div className="flex flex-wrap gap-5">
            {hasRealPhone(site.phone) && <a href={telHref(site.phone)}>{site.phone}</a>}
            {socials.map(([label, url]) => (
              <a key={label} href={url} target="_blank" rel="noreferrer">{label}</a>
            ))}
          </div>
        </div>
      </div>
      <div className="relative hidden w-[42%] overflow-hidden lg:block">
        <AnimatePresence initial={false}>
          {active && <motion.div
            key={active}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: soft }}
          >
            <Picture name={active} sizes="42vw" className="size-full object-cover" />
          </motion.div>}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default function Header() {
  const { nav, site } = useContent()
  const { ready, lockScroll } = useApp()
  const { pathname } = useLocation()
  const { scrollY } = useScroll()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (ready) lockScroll(open)
  }, [open, ready, lockScroll])

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 40))

  const light = scrolled && !open

  return (
    <>
      <motion.header
        className={`gutter fixed inset-x-0 top-0 z-50 flex items-center justify-between transition-[background-color,color,height,box-shadow] duration-500 ${
          light ? 'h-20 bg-paper text-ink shadow-[0_1px_0_rgb(0_0_0/0.08)]' : 'h-24 bg-transparent text-paper'
        }`}
        initial={{ y: '-100%' }}
        animate={{ y: ready ? '0%' : '-100%' }}
        transition={{ duration: 0.8, ease: luxe }}
      >
        <Link to="/" className="flex items-center gap-3" aria-label={`${site.name}, home`}>
          <Mark className="size-10" />
          <Name className="hidden h-5 sm:block" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end
              className={({ isActive }) =>
                `eyebrow link-line pb-1 ${isActive ? 'bg-[length:100%_1px]' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-6">
          <Link
            to="/contact"
            className={`eyebrow hidden rounded-full border px-6 py-3 transition-colors duration-300 sm:block ${
              light ? 'border-ink hover:bg-ink hover:text-paper' : 'border-paper/50 hover:bg-paper hover:text-ink'
            }`}
          >
            Book now
          </Link>
          <button
            type="button"
            className="relative size-10 lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className={`absolute top-1/2 left-1 h-px w-8 bg-current transition-transform duration-500 ease-luxe ${open ? 'rotate-45' : '-translate-y-1.5'}`} />
            <span className={`absolute top-1/2 left-1 h-px w-8 bg-current transition-transform duration-500 ease-luxe ${open ? '-rotate-45' : 'translate-y-1.5'}`} />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>{open && <Menu onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  )
}

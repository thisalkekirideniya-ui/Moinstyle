import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { hasRealPhone, socialsOf, telHref, whatsappDigits } from '../data/helpers.js'
import { useContent } from './ContentContext.jsx'
import { useApp } from './AppContext.jsx'
import { Mark, Name } from './Logo.jsx'
import { Picture } from './Photo.jsx'
import { luxe, soft } from './Motion.jsx'

function Menu({ onClose }) {
  const { nav, site } = useContent()
  const { pathname } = useLocation()
  const socials = socialsOf(site)
  const whatsapp = whatsappDigits(site)
  const [active, setActive] = useState(nav[0]?.image)

  return (
    <motion.div
      id="site-menu"
      className="fixed inset-0 z-[45] flex bg-ink text-paper"
      initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
      animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
      transition={{ duration: 0.85, ease: luxe }}
    >
      <div className="gutter flex flex-1 flex-col overflow-y-auto pt-24 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:pt-28" data-lenis-prevent>
        <p className="eyebrow mb-4 text-paper/40">Menu</p>
        <nav aria-label="Menu" className="flex flex-col border-t border-paper/10">
          {nav.map((item, i) => {
            const current = item.to === '/' ? pathname === '/' : pathname.startsWith(item.to)
            return (
              <div key={item.to} className="overflow-hidden border-b border-paper/10">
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
                    aria-current={current ? 'page' : undefined}
                    className={`group flex items-center gap-4 py-3.5 transition-colors duration-300 sm:py-4 ${current ? 'text-paper' : 'text-paper/55 hover:text-paper'}`}
                  >
                    <span className="eyebrow w-6 text-[0.65rem] text-paper/35">{String(i + 1).padStart(2, '0')}</span>
                    <span className="display flex-1 text-[clamp(1.9rem,7.5vw,3rem)] leading-none transition-transform duration-500 ease-luxe group-hover:translate-x-2">
                      {item.label}
                    </span>
                    {current ? (
                      <span aria-hidden className="size-2 rounded-full bg-paper" />
                    ) : (
                      <span aria-hidden className="text-lg opacity-0 transition-all duration-500 ease-luxe -translate-x-2 group-hover:translate-x-0 group-hover:opacity-100">→</span>
                    )}
                  </Link>
                </motion.div>
              </div>
            )
          })}
        </nav>

        <motion.div
          className="mt-auto pt-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: soft, delay: 0.55 }}
        >
          <div className="grid grid-cols-2 gap-3 sm:max-w-md">
            <Link
              to="/contact"
              onClick={onClose}
              className="eyebrow col-span-2 rounded-full bg-paper py-4 text-center text-ink transition-opacity hover:opacity-90"
            >
              Book an appointment
            </Link>
            {hasRealPhone(site.phone) && (
              <a href={telHref(site.phone)} className="eyebrow rounded-full border border-paper/25 py-3.5 text-center transition-colors hover:bg-paper/10">
                Call
              </a>
            )}
            {whatsapp && (
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className={`eyebrow rounded-full border border-paper/25 py-3.5 text-center transition-colors hover:bg-paper/10 ${hasRealPhone(site.phone) ? '' : 'col-span-2'}`}
              >
                WhatsApp
              </a>
            )}
          </div>
          <div className="mt-7 space-y-1.5 text-sm text-paper/55">
            <p>{site.address}</p>
            {hasRealPhone(site.phone) && <a href={telHref(site.phone)} className="block">{site.phone}</a>}
            {socials.length > 0 && (
              <div className="flex flex-wrap gap-5 pt-2">
                {socials.map(([label, url]) => (
                  <a key={label} href={url} target="_blank" rel="noreferrer" className="link-line">{label}</a>
                ))}
              </div>
            )}
          </div>
        </motion.div>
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
          light ? 'h-16 bg-paper text-ink shadow-[0_1px_0_rgb(0_0_0/0.08)] sm:h-20' : 'h-20 bg-transparent text-paper sm:h-24'
        }`}
        initial={{ y: '-100%' }}
        animate={{ y: ready ? '0%' : '-100%' }}
        transition={{ duration: 0.8, ease: luxe }}
      >
        <Link to="/" className="flex items-center gap-3" aria-label={`${site.name}, home`}>
          <Mark className="size-9 sm:size-10" />
          <Name className="h-4 sm:h-5" />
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

        <div className="flex items-center gap-4 sm:gap-6">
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
            className={`relative grid size-11 place-items-center rounded-full border transition-colors duration-300 lg:hidden ${light ? 'border-ink/15' : 'border-paper/30'}`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className={`absolute top-1/2 left-1/2 h-[1.5px] w-5 -translate-x-1/2 rounded-full bg-current transition-transform duration-500 ease-luxe ${open ? 'rotate-45' : '-translate-y-[4px]'}`} />
            <span className={`absolute top-1/2 left-1/2 h-[1.5px] rounded-full bg-current transition-all duration-500 ease-luxe ${open ? 'w-5 -translate-x-1/2 -rotate-45' : 'w-3 -translate-x-[2px] translate-y-[3px]'}`} />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>{open && <Menu onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  )
}

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import CtaBand from '../components/CtaBand.jsx'
import PageHero from '../components/PageHero.jsx'
import { Picture } from '../components/Photo.jsx'
import { useApp } from '../components/AppContext.jsx'
import { soft } from '../components/Motion.jsx'
import usePageTitle from '../components/usePageTitle.js'
import { useContent } from '../components/ContentContext.jsx'
import { headerHeight, imageSrc } from '../data/helpers.js'

function Lightbox({ items, index, direction, onClose, onStep, onPick }) {
  const item = items[index]

  useEffect(() => {
    const key = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') onStep(1)
      if (event.key === 'ArrowLeft') onStep(-1)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [onClose, onStep])

  const control = 'eyebrow p-4 text-paper/70 transition-colors hover:text-paper'

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={item.alt}
      className="fixed inset-0 z-[90] flex flex-col bg-ink text-paper"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      onClick={onClose}
    >
      <div className="flex items-center justify-between">
        <span className="eyebrow px-4 text-paper/60">{index + 1} / {items.length}</span>
        <button type="button" autoFocus className={control} onClick={onClose}>Close</button>
      </div>
      <div className="min-h-0 flex-1 overflow-hidden px-4">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            key={index}
            className="flex size-full items-center justify-center"
            custom={direction}
            variants={{
              enter: (d) => ({ opacity: 0, x: 60 * d }),
              center: { opacity: 1, x: 0 },
              exit: (d) => ({ opacity: 0, x: -60 * d }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: soft }}
          >
            <Picture name={item.name} alt={item.alt} className="max-h-full max-w-full object-contain" priority />
          </motion.div>
        </AnimatePresence>
      </div>
      <div onClick={(event) => event.stopPropagation()}>
        <div className="no-scrollbar hidden justify-center gap-2 overflow-x-auto px-4 pt-3 md:flex">
          {items.map((entry, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Show ${entry.alt}`}
              onClick={() => onPick(i)}
              className={`size-14 shrink-0 overflow-hidden transition-opacity duration-300 ${i === index ? 'opacity-100 outline outline-1 outline-paper' : 'opacity-45 hover:opacity-80'}`}
            >
              <img src={imageSrc(entry.name, 800)} alt="" loading="lazy" className="size-full object-cover" />
            </button>
          ))}
        </div>
        <div className="flex items-center justify-between">
          <button type="button" className={control} onClick={() => onStep(-1)}>← Previous</button>
          <p className="hidden text-sm text-paper/60 sm:block">{item.alt}</p>
          <button type="button" className={control} onClick={() => onStep(1)}>Next →</button>
        </div>
      </div>
    </motion.div>
  )
}

export default function Gallery() {
  usePageTitle('Gallery')
  const { gallery: library, pages } = useContent()
  const page = pages.gallery
  const gallery = library.items
  const galleryFilters = ['All', ...library.filters]
  const { lockScroll, scrollToElement } = useApp()
  const [filter, setFilter] = useState('All')
  const section = useRef(null)

  // A new filter shows a shorter or longer list, so bring the visitor back to its first
  // photos. Only when they've scrolled past the top of the gallery: otherwise stay put.
  const chooseFilter = (name) => {
    setFilter(name)
    const top = section.current?.getBoundingClientRect().top ?? 0
    if (top < 0) scrollToElement(section.current, -headerHeight(), 0.9)
  }
  const [[open, direction], setOpen] = useState([null, 1])

  const items = useMemo(
    () => (filter === 'All' ? gallery : gallery.filter((item) => item.cat === filter)),
    [filter, gallery],
  )

  const lightboxOpen = open !== null
  useEffect(() => {
    if (!lightboxOpen) return
    lockScroll(true)
    return () => lockScroll(false)
  }, [lightboxOpen, lockScroll])

  const step = useCallback(
    (by) => setOpen(([value]) => [(value + by + items.length) % items.length, by]),
    [items.length],
  )
  const pick = useCallback((index) => setOpen(([value]) => [index, index > value ? 1 : -1]), [])
  const close = useCallback(() => setOpen([null, 1]), [])

  return (
    <>
      <PageHero {...page.hero} />

      <section ref={section} className="bg-paper px-3 pb-20 sm:px-5">
        <div role="group" aria-label="Filter gallery" className="no-scrollbar sticky top-16 z-10 sm:top-20 -mx-3 mb-6 flex gap-2 overflow-x-auto bg-paper px-4 py-4 sm:-mx-5 sm:justify-center">
          {galleryFilters.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={filter === name}
              onClick={() => chooseFilter(name)}
              className={`eyebrow relative shrink-0 rounded-full px-5 py-2.5 transition-colors duration-300 ${filter === name ? 'text-paper' : 'text-ash hover:text-ink'}`}
            >
              {filter === name && (
                <motion.span layoutId="gallery-filter" className="absolute inset-0 rounded-full bg-ink" transition={{ duration: 0.5, ease: soft }} />
              )}
              <span className="relative">{name === 'All' ? page.allLabel : name}</span>
            </button>
          ))}
        </div>

        <div key={filter} className="columns-2 gap-3 sm:gap-4 lg:columns-3 xl:columns-4">
          {items.map((item, index) => (
            <motion.button
              key={`${item.name}-${index}`}
              type="button"
              aria-label={`Open image: ${item.alt}`}
              onClick={() => setOpen([index, 1])}
              className="group relative mb-3 block w-full overflow-hidden bg-neutral-200 sm:mb-4"
              initial={{ opacity: 0, y: 36, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.9, ease: soft, delay: (index % 4) * 0.06 }}
            >
              <Picture
                name={item.name}
                sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, 50vw"
                animated="self"
                fadeIn
                className="zoom-hover block h-auto w-full"
              />
              <span className="absolute inset-0 flex items-end bg-linear-to-t from-ink/75 to-transparent p-4 text-left text-sm text-paper opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <span className="translate-y-2 transition-transform duration-500 group-hover:translate-y-0">{item.alt}</span>
              </span>
            </motion.button>
          ))}
        </div>
      </section>

      <CtaBand {...page.cta} />

      <AnimatePresence>
        {lightboxOpen && <Lightbox items={items} index={open} direction={direction} onClose={close} onStep={step} onPick={pick} />}
      </AnimatePresence>
    </>
  )
}

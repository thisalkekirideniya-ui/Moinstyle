import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { groupsOf, hasPrice } from './PriceList.jsx'
import { soft } from './Motion.jsx'
import { lkr } from '../data/helpers.js'

// Lower case, without accents, so "Kératine" matches "keratin".
const fold = (text = '') => String(text).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

// Words customers often type that the price list doesn't use, by category.
const EXTRA_WORDS = {
  hair: 'haircut hairstyle',
  colour: 'hair color dye tint',
  bridal: 'wedding bride makeup make-up dressing',
  groom: 'wedding men gents',
  facials: 'skin face cleanup clean up',
  wax: 'hair removal',
  nails: 'nail gel spa hands feet',
}

// Every treatment on the page, with the words it can be found by: its own name, its
// price list's title and the category it belongs to.
function indexOf(services) {
  const rows = []
  services.forEach((service) => {
    groupsOf(service).forEach((group) => {
      ;(group.items || []).forEach((item) => {
        if (!item.name) return
        rows.push({
          service,
          group,
          item,
          words: fold([item.name, group.title, service.name, service.line, EXTRA_WORDS[service.slug]].filter(Boolean).join(' ')),
        })
      })
    })
  })
  return rows
}

// Every word typed must appear somewhere (in any order, or as the start of a longer
// word), so "hair col" finds "Hair colour" and "bridal nail" finds "Bridal nail extensions".
function search(rows, query) {
  const terms = fold(query).replace(/colou?r/g, 'colo').split(/[^a-z0-9]+/).filter(Boolean)
  if (!terms.length) return []
  return rows.filter((row) => terms.every((term) => row.words.includes(term)))
}

// The typed words, picked out in bold inside a treatment name.
function Highlight({ text, query }) {
  const terms = fold(query).split(/[^a-z0-9]+/).filter(Boolean)
  if (!terms.length) return text
  const folded = fold(text)
  const marks = new Array(text.length).fill(false)
  terms.forEach((term) => {
    let at = folded.indexOf(term)
    while (at !== -1) {
      for (let i = at; i < at + term.length; i++) marks[i] = true
      at = folded.indexOf(term, at + term.length)
    }
  })
  const parts = []
  let start = 0
  for (let i = 1; i <= text.length; i++) {
    if (i === text.length || marks[i] !== marks[start]) {
      const piece = text.slice(start, i)
      parts.push(marks[start] ? <mark key={start} className="bg-transparent font-medium text-ink">{piece}</mark> : piece)
      start = i
    }
  }
  return parts
}

function priceText(item, group) {
  const prices = [item.price, item.price2].filter(hasPrice)
  if (!prices.length) return 'On request'
  const labels = [group.priceLabel, group.price2Label]
  const shown = [item.price, item.price2]
    .map((value, i) => (hasPrice(value) ? `${labels[i] ? `${labels[i]} ` : ''}${lkr(value)}` : null))
    .filter(Boolean)
    .join(' · ')
  return `${item.from ? 'from ' : ''}${shown}`
}

const SearchGlyph = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className={className} aria-hidden>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4.5 4.5" />
  </svg>
)

const CloseGlyph = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className={className} aria-hidden>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)

// A small search box for the right-hand end of the sticky category bar, so it stays
// in reach while the visitor scrolls. On phones it starts as an icon and opens across
// the bar. Results drop down beneath it.
export default function ServiceSearch({ services, onJump }) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const box = useRef(null)
  const input = useRef(null)
  const rows = useMemo(() => indexOf(services), [services])
  const results = useMemo(() => search(rows, query), [rows, query])
  const searching = query.trim().length > 0

  // Results stay grouped under their category, in the order the page shows them.
  const byService = useMemo(() => {
    const groups = new Map()
    results.forEach((row) => {
      if (!groups.has(row.service)) groups.set(row.service, [])
      groups.get(row.service).push(row)
    })
    return [...groups]
  }, [results])

  // A tap anywhere outside the search closes it on phones and hides the results.
  useEffect(() => {
    const away = (event) => {
      if (box.current && !box.current.contains(event.target)) {
        setOpen(false)
        setShowResults(false)
      }
    }
    document.addEventListener('pointerdown', away)
    return () => document.removeEventListener('pointerdown', away)
  }, [])

  const openSearch = () => {
    setOpen(true)
    requestAnimationFrame(() => input.current?.focus())
  }
  const clear = () => {
    setQuery('')
    input.current?.focus()
  }
  const close = () => {
    setQuery('')
    setOpen(false)
    setShowResults(false)
  }
  const go = (slug) => {
    setShowResults(false)
    setOpen(false)
    input.current?.blur()
    onJump(slug)
  }

  return (
    <div ref={box} className="relative flex shrink-0 items-center">
      {/* Phones: an icon until it's tapped. */}
      <button
        type="button"
        onClick={openSearch}
        aria-label="Search treatments"
        className="grid size-10 place-items-center rounded-full text-ink transition-colors hover:bg-ink/5 sm:hidden"
      >
        <SearchGlyph className="size-5" />
      </button>

      <label
        className={`${open ? 'flex' : 'hidden'} absolute top-1/2 right-0 z-10 w-[calc(100vw-2rem)] -translate-y-1/2 items-center sm:static sm:flex sm:w-auto sm:translate-y-0`}
      >
        <span className="sr-only">Search treatments</span>
        <SearchGlyph className="pointer-events-none absolute left-3.5 size-4 text-ash" />
        <input
          ref={input}
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            setShowResults(true)
          }}
          onFocus={() => setShowResults(true)}
          onKeyDown={(event) => event.key === 'Escape' && close()}
          placeholder="Search treatments"
          autoComplete="off"
          enterKeyHint="search"
          className="h-10 w-full rounded-full border border-ink/15 bg-mist pr-9 pl-10 text-sm outline-none transition-[width,border-color,background-color] duration-300 placeholder:text-ash focus:border-ink/50 focus:bg-paper sm:w-52 sm:focus:w-64 [&::-webkit-search-cancel-button]:hidden"
        />
        {(searching || open) && (
          <button
            type="button"
            onClick={searching ? clear : close}
            aria-label={searching ? 'Clear search' : 'Close search'}
            className="absolute right-1.5 grid size-7 place-items-center rounded-full text-ash transition-colors hover:bg-ink/5 hover:text-ink"
          >
            <CloseGlyph className="size-3.5" />
          </button>
        )}
      </label>

      <AnimatePresence>
        {searching && showResults && (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: soft }}
            data-lenis-prevent
            aria-live="polite"
            className="absolute top-[calc(100%+0.9rem)] right-0 z-30 max-h-[65svh] w-[calc(100vw-2rem)] overflow-y-auto overscroll-contain rounded-2xl border border-ink/10 bg-paper p-5 shadow-xl sm:w-[26rem]"
          >
            <p className="eyebrow text-ash">
              {results.length === 0
                ? 'No treatments found'
                : `${results.length} treatment${results.length === 1 ? '' : 's'} found`}
            </p>

            {results.length === 0 ? (
              <p className="mt-3 text-sm leading-relaxed text-ash">
                We couldn't find “{query.trim()}”. Try another word, or{' '}
                <Link to="/contact" className="link-line text-ink">ask us</Link>: we may still offer it.
              </p>
            ) : (
              <div className="mt-3 space-y-5">
                {byService.map(([service, matches]) => (
                  <div key={service.slug || service.name}>
                    <div className="flex items-baseline justify-between gap-4 border-b border-ink/15 pb-1.5">
                      <h3 className="display text-xl">{service.name}</h3>
                      <button
                        type="button"
                        onClick={() => go(service.slug)}
                        className="eyebrow shrink-0 text-[0.65rem] text-ash transition-colors hover:text-ink"
                      >
                        View all →
                      </button>
                    </div>
                    <ul>
                      {matches.map(({ item, group }, i) => (
                        <li key={i}>
                          <button
                            type="button"
                            onClick={() => go(service.slug)}
                            className="flex w-full items-baseline gap-2 py-2 text-left text-sm transition-[padding] duration-300 hover:pl-1.5"
                          >
                            <span className="min-w-0">
                              <span className="text-ink/80"><Highlight text={item.name} query={query} /></span>
                              {group.title && <span className="ml-1.5 text-xs text-ash">{group.title}</span>}
                            </span>
                            <span aria-hidden className="min-w-3 flex-1 border-b border-dotted border-current opacity-25" />
                            <span className="shrink-0 text-xs">{priceText(item, group)}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

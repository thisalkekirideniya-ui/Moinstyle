import { useMemo, useState } from 'react'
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

export default function ServiceSearch({ services, onJump }) {
  const [query, setQuery] = useState('')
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

  return (
    <section className="gutter bg-paper pt-10 pb-6 sm:pt-14">
      <div className="mx-auto max-w-2xl">
        <label className="relative block">
          <span className="sr-only">Search treatments</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-ash" aria-hidden>
            <circle cx="11" cy="11" r="6.5" />
            <path d="m16 16 4.5 4.5" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => event.key === 'Escape' && setQuery('')}
            placeholder="Search treatments, e.g. keratin, manicure, bridal"
            autoComplete="off"
            enterKeyHint="search"
            className="w-full rounded-full border border-ink/15 bg-mist py-4 pr-12 pl-13 text-base outline-none transition-colors duration-300 placeholder:text-ash focus:border-ink/50 focus:bg-paper [&::-webkit-search-cancel-button]:hidden"
          />
          {searching && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-3 grid size-9 -translate-y-1/2 place-items-center rounded-full text-ash transition-colors hover:bg-ink/5 hover:text-ink"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="size-4" aria-hidden>
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          )}
        </label>

        <AnimatePresence initial={false}>
          {searching && (
            <motion.div
              key="results"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.45, ease: soft }}
              className="overflow-hidden"
            >
              <div className="pt-6" aria-live="polite">
                <p className="eyebrow text-ash">
                  {results.length === 0
                    ? 'No treatments found'
                    : `${results.length} treatment${results.length === 1 ? '' : 's'} found`}
                </p>

                {results.length === 0 ? (
                  <p className="mt-3 leading-relaxed text-ash">
                    We couldn't find “{query.trim()}”. Try another word, or{' '}
                    <Link to="/contact" className="link-line text-ink">ask us</Link>: we may still offer it.
                  </p>
                ) : (
                  <div className="mt-4 space-y-6">
                    {byService.map(([service, matches]) => (
                      <div key={service.slug || service.name}>
                        <div className="flex items-baseline justify-between gap-4 border-b border-ink/15 pb-2">
                          <h3 className="display display-md">{service.name}</h3>
                          <button
                            type="button"
                            onClick={() => onJump(service.slug)}
                            className="eyebrow shrink-0 text-ash transition-colors hover:text-ink"
                          >
                            View all →
                          </button>
                        </div>
                        <ul>
                          {matches.map(({ item, group }, i) => (
                            <li key={i}>
                              <button
                                type="button"
                                onClick={() => onJump(service.slug)}
                                className="flex w-full items-baseline gap-3 py-2.5 text-left transition-[padding] duration-300 hover:pl-2"
                              >
                                <span className="min-w-0">
                                  <span className="text-ink/80"><Highlight text={item.name} query={query} /></span>
                                  {group.title && <span className="ml-2 text-xs text-ash">{group.title}</span>}
                                </span>
                                <span aria-hidden className="min-w-4 flex-1 border-b border-dotted border-current opacity-25" />
                                <span className="shrink-0 text-sm">{priceText(item, group)}</span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

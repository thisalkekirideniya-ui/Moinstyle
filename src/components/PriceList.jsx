import { Stagger, StaggerItem } from './Motion.jsx'
import { lkr } from '../data/helpers.js'

export const hasPrice = (value) => value !== '' && value !== null && value !== undefined && Number(value) > 0

// Older content kept one flat `items` list per category; treat it as a single group.
export const groupsOf = (service) =>
  service.groups?.length ? service.groups : service.items?.length ? [{ items: service.items }] : []

function Price({ value, from }) {
  if (!hasPrice(value)) return <span className="opacity-40">—</span>
  return (
    <>
      {from && <span className="mr-1 text-[0.75em] opacity-60">from</span>}
      {lkr(value)}
    </>
  )
}

function Group({ group, dark }) {
  const items = group.items || []
  const twoColumns = items.some((item) => hasPrice(item.price2))
  const labels = twoColumns && (group.priceLabel || group.price2Label)
  const isPackage = hasPrice(group.packagePrice)
  const total = items.reduce((sum, item) => sum + (Number(item.price) || 0), 0)
  const muted = dark ? 'text-paper/60' : 'text-ash'
  const cell = 'w-[6.5rem] shrink-0 text-right sm:w-28'

  return (
    <div className="mt-7 first:mt-0">
      {group.title && <h3 className="eyebrow">{group.title}</h3>}
      {group.text && <p className={`mt-1 text-sm ${muted}`}>{group.text}</p>}

      {labels && (
        <div className={`mt-3 flex justify-end gap-3 text-[0.7rem] uppercase tracking-[0.14em] ${muted}`}>
          <span className={cell}>{group.priceLabel}</span>
          <span className={cell}>{group.price2Label}</span>
        </div>
      )}

      <Stagger as="ul" gap={0.05} className={group.title || group.text ? 'mt-2' : ''}>
        {items.map((item, i) => (
          <StaggerItem
            as="li"
            key={i}
            className="flex items-baseline gap-3 py-2 transition-[padding] duration-300 hover:pl-2"
          >
            <span className="min-w-0">{item.name}</span>
            <span aria-hidden className="min-w-4 flex-1 border-b border-dotted border-current opacity-30" />
            {twoColumns ? (
              <>
                <span className={`${cell} font-normal`}><Price value={item.price} from={item.from} /></span>
                <span className={`${cell} font-normal`}><Price value={item.price2} from={item.from} /></span>
              </>
            ) : hasPrice(item.price) ? (
              <span className="shrink-0 font-normal"><Price value={item.price} from={item.from} /></span>
            ) : (
              <span className={`shrink-0 text-sm ${muted}`}>On request</span>
            )}
          </StaggerItem>
        ))}
      </Stagger>

      {isPackage && (
        <div className={`mt-2 flex items-baseline justify-between gap-3 border-t pt-3 ${dark ? 'border-paper/25' : 'border-ink/20'}`}>
          <span className="eyebrow">Package price</span>
          <span className="shrink-0">
            {total > Number(group.packagePrice) && (
              <s className={`mr-2 text-sm ${muted}`} aria-label={`Separately ${lkr(total)}`}>{lkr(total)}</s>
            )}
            <span className="text-lg font-medium">{lkr(group.packagePrice)}</span>
          </span>
        </div>
      )}
    </div>
  )
}

export default function PriceList({ service, dark = false, className = '' }) {
  const notes = (service.notes || []).filter((note) => note && note.trim())
  return (
    <div className={className}>
      {groupsOf(service).map((group, i) => (
        <Group key={i} group={group} dark={dark} />
      ))}
      {notes.length > 0 && (
        <ul className={`mt-6 space-y-1 text-sm ${dark ? 'text-paper/60' : 'text-ash'}`}>
          {notes.map((note, i) => (
            <li key={i} className="flex gap-2">
              <span aria-hidden>•</span>
              <span>{note}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

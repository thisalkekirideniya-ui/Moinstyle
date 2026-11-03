import { Mark } from './Logo.jsx'

export default function Marquee({ items, className = '' }) {
  const row = (key) => (
    <div key={key} className="flex shrink-0 items-center" aria-hidden={key > 0 || undefined}>
      {items.map((item) => (
        <span key={item} className="flex items-center">
          <span className="display text-xl md:text-2xl">{item}</span>
          <Mark className="mx-8 size-4 opacity-60" />
        </span>
      ))}
    </div>
  )
  return (
    <div className={`flex overflow-hidden whitespace-nowrap ${className}`}>
      <div className="marquee flex shrink-0">{[0, 1, 2, 3].map(row)}</div>
    </div>
  )
}

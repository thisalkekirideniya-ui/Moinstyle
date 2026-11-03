import { Stagger, StaggerItem } from './Motion.jsx'
import { lkr } from '../data/content.js'

export default function PriceList({ items, className = '' }) {
  return (
    <Stagger as="ul" gap={0.06} className={className}>
      {items.map(([name, price]) => (
        <StaggerItem
          as="li"
          key={name}
          className="flex items-baseline gap-3 py-2.5 transition-[padding] duration-300 hover:pl-2"
        >
          <span>{name}</span>
          <span aria-hidden className="flex-1 border-b border-dotted border-current opacity-30" />
          <span className="shrink-0 font-normal">{lkr(price)}</span>
        </StaggerItem>
      ))}
    </Stagger>
  )
}

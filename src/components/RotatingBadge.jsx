import { useId } from 'react'
import { Mark } from './Logo.jsx'
import { useContent } from './ContentContext.jsx'

export default function RotatingBadge({ text, className = 'size-28' }) {
  const { site } = useContent()
  const id = useId()
  const label = text || `${site.name} · ${site.country} · `
  return (
    <div className={`relative ${className}`} aria-hidden>
      <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 size-full">
        <defs>
          <path id={id} d="M100 100m-80 0a80 80 0 1 1 160 0a80 80 0 1 1-160 0" />
        </defs>
        <text fill="currentColor" className="font-sans text-[15px] uppercase" letterSpacing="3.4">
          <textPath href={`#${id}`}>{label}</textPath>
        </text>
      </svg>
      <Mark className="absolute inset-[30%]" />
    </div>
  )
}

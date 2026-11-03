import { Link } from 'react-router-dom'

const tones = {
  dark: { frame: 'border-paper/50 text-paper', fill: 'bg-paper', text: 'group-hover/btn:text-ink' },
  light: { frame: 'border-ink/40 text-ink', fill: 'bg-ink', text: 'group-hover/btn:text-paper' },
  solid: { frame: 'border-paper bg-paper text-ink', fill: 'bg-ink', text: 'group-hover/btn:text-paper' },
}

// A pill whose colour rises from the bottom on hover, with the arrow nudging forward.
export default function Button({ to, children, tone = 'light', type = 'button', onClick }) {
  const style = tones[tone]
  const classes = `group/btn relative inline-flex items-center overflow-hidden rounded-full border px-7 py-3.5 transition-transform duration-300 active:scale-95 ${style.frame}`
  const inner = (
    <>
      <span
        aria-hidden
        className={`absolute inset-0 translate-y-full rounded-full transition-transform duration-500 ease-luxe group-hover/btn:translate-y-0 ${style.fill}`}
      />
      <span className={`eyebrow relative flex items-center gap-3 transition-colors duration-300 ${style.text}`}>
        {children}
        <span aria-hidden className="transition-transform duration-500 ease-luxe group-hover/btn:translate-x-1">→</span>
      </span>
    </>
  )
  return to ? (
    <Link to={to} className={classes}>{inner}</Link>
  ) : (
    <button type={type} onClick={onClick} className={classes}>{inner}</button>
  )
}

import { motion } from 'motion/react'
import { useContent } from './ContentContext.jsx'
import { whatsappDigits } from '../data/helpers.js'
import { soft } from './Motion.jsx'

export const glyphs = {
  Instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </>
  ),
  Facebook: <path d="M15 3.5h-2.5A3.5 3.5 0 0 0 9 7v3H6.5v3.5H9v7h3.5v-7H15l.5-3.5h-3V7.5a1 1 0 0 1 1-1H15V3.5Z" />,
  TikTok: <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.4 2.6 2.3 4.4 5 4.6" />,
  WhatsApp: (
    <>
      <path d="M20.5 11.8a8.5 8.5 0 0 1-12.5 7.5L3.5 20.5l1.3-4.3a8.5 8.5 0 1 1 15.7-4.4Z" />
      <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8a4.5 4.5 0 0 1-2.3-2.3l.8-1-1-2L9 8.5Z" />
    </>
  ),
}

export default function SocialIcons({ className = '' }) {
  const { site } = useContent()
  // Every network shows; one becomes a link as soon as its URL is set in the admin panel.
  const links = [
    ['Instagram', site.instagram],
    ['Facebook', site.facebook],
    ['TikTok', site.tiktok],
    ['WhatsApp', whatsappDigits(site) && `https://wa.me/${whatsappDigits(site)}`],
  ]
  return (
    <motion.ul
      className={`flex gap-3 ${className}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.3 } } }}
    >
      {links.map(([label, url]) => {
        const Tag = url ? 'a' : 'span'
        return (
          <motion.li
            key={label}
            variants={{
              hidden: { opacity: 0, scale: 0.5, y: 10 },
              show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease: soft } },
            }}
          >
            <Tag
              {...(url ? { href: url, target: '_blank', rel: 'noreferrer' } : {})}
              aria-label={label}
              title={label}
              className="grid size-10 place-items-center rounded-full border border-paper/25 text-paper/80 transition duration-300 hover:-translate-y-1 hover:border-paper hover:bg-paper hover:text-ink"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="size-[18px]" aria-hidden>
                {glyphs[label]}
              </svg>
            </Tag>
          </motion.li>
        )
      })}
    </motion.ul>
  )
}

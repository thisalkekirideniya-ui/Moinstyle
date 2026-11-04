import { useState } from 'react'
import { motion } from 'motion/react'
import { settle } from './Photo.jsx'

const initialsOf = (name) =>
  name.replace(/^(mr|mrs|ms|miss|dr)\.?\s+/i, '').split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase()

// A team portrait: a file in /images/team/ (with extension) or a site image name. Until a photo is added (or if it fails to load), shows the person's initials.
export default function Portrait({ photo, name, className = '' }) {
  const [failed, setFailed] = useState(false)
  const show = photo && !failed

  return (
    <div className={`relative overflow-hidden bg-neutral-900 ${className}`}>
      {show ? (
        <motion.img
          variants={settle}
          src={/\.\w+$/.test(photo) ? `/images/team/${photo}` : `/images/${photo}-800.webp`}
          alt={name}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="zoom-hover size-full object-cover object-top"
        />
      ) : (
        <div className="grid size-full place-items-center bg-linear-to-br from-neutral-800 to-ink" role="img" aria-label={`${name}, photo coming soon`}>
          <span className="display display-xl text-paper/30">{initialsOf(name) || '·'}</span>
        </div>
      )}
    </div>
  )
}

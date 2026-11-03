import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { luxe } from './Motion.jsx'

const srcFor = (name) => `/images/${name}.webp`
const srcSetFor = (name) => `/images/${name}-800.webp 800w, /images/${name}.webp 1600w`

export function Picture({ name, alt = '', className = '', sizes = '100vw', priority = false, style }) {
  return (
    <img
      src={srcFor(name)}
      srcSet={srcSetFor(name)}
      sizes={sizes}
      alt={alt}
      style={style}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
      className={className}
    />
  )
}

// A framed photograph: wipes into view, then drifts against the scroll.
export default function Photo({
  name,
  alt,
  className = '',
  imageClassName = 'object-cover',
  sizes,
  parallax = 4,
  reveal = true,
  hover = false,
  priority,
}) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${parallax}%`, `${parallax}%`])

  return (
    <motion.div
      ref={ref}
      className={`group relative overflow-hidden bg-neutral-900 ${className}`}
      initial={reveal ? { clipPath: 'inset(100% 0% 0% 0%)' } : false}
      whileInView={reveal ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 1.4, ease: luxe }}
    >
      <motion.div
        className="absolute inset-0"
        style={{ y, scale: parallax ? 1 + (parallax * 2.2) / 100 : 1 }}
      >
        <Picture
          name={name}
          alt={alt}
          sizes={sizes}
          priority={priority}
          className={`size-full ${hover ? 'zoom-hover' : ''} ${imageClassName}`}
        />
      </motion.div>
    </motion.div>
  )
}

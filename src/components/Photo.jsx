import { useCallback, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { luxe } from './Motion.jsx'
import { imageSrc, imageSrcSet } from '../data/helpers.js'


// How a photo settles as it appears: it starts slightly zoomed in and eases back.
export const settle = {
  hidden: { scale: 1.22 },
  shown: { scale: 1, transition: { duration: 1.8, ease: luxe } },
}

// `animated`: 'self' runs the settle when the image itself scrolls into view;
// 'inherit' follows a parent that switches between 'hidden' and 'shown'.
// `fadeIn` keeps the photo invisible until it has finished loading, then fades it in,
// so a slow photo never pops in halfway through an animation.
export function Picture({ name, alt = '', className = '', sizes = '100vw', priority = false, style, animated, fadeIn = false }) {
  const Tag = animated ? motion.img : 'img'
  const [loaded, setLoaded] = useState(false)
  // A photo already in the browser cache may finish before React attaches onLoad.
  const watch = useCallback((img) => {
    if (img?.complete && img.naturalWidth) setLoaded(true)
  }, [])
  const fade = fadeIn
    ? {
        ref: watch,
        onLoad: () => setLoaded(true),
        style: { ...style, opacity: loaded ? 1 : 0, transition: 'opacity 0.7s ease, scale 0.9s var(--ease-luxe)' },
      }
    : { style }
  const motionProps =
    animated === 'self'
      ? { variants: settle, initial: 'hidden', whileInView: 'shown', viewport: { once: true, amount: 0.05 } }
      : animated === 'inherit'
        ? { variants: settle }
        : {}
  return (
    <Tag
      {...motionProps}
      src={imageSrc(name)}
      srcSet={imageSrcSet(name)}
      sizes={sizes}
      alt={alt}
      {...fade}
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

  // The outer frame is never clipped, so it is what watches the viewport: some mobile
  // browsers treat a fully clipped element as off-screen, and the wipe would never start.
  return (
    <motion.div
      ref={ref}
      className={`group relative overflow-hidden ${className}`}
      initial={reveal ? 'hidden' : false}
      whileInView={reveal ? 'shown' : undefined}
      viewport={{ once: true, amount: 0.05 }}
    >
      <motion.div
        className="absolute inset-0 overflow-hidden bg-neutral-900"
        variants={{ hidden: { clipPath: 'inset(100% 0% 0% 0%)' }, shown: { clipPath: 'inset(0% 0% 0% 0%)' } }}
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
            animated={reveal ? 'inherit' : undefined}
            fadeIn={!priority}
            className={`size-full ${hover ? 'zoom-hover' : ''} ${imageClassName}`}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

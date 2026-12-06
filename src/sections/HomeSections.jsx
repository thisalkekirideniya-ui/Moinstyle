import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'motion/react'
import Button from '../components/Button.jsx'
import Icon from '../components/Icons.jsx'
import Photo, { Picture } from '../components/Photo.jsx'
import RotatingBadge from '../components/RotatingBadge.jsx'
import { FadeUp, RevealLines, SectionHeading, Stagger, StaggerItem, Wipe, luxe, soft } from '../components/Motion.jsx'
import { useContent } from '../components/ContentContext.jsx'
import { hasRealPhone, hoursText, spanClass, telHref } from '../data/helpers.js'

const space = 'py-[clamp(4rem,12vh,7.5rem)]'

export function Welcome() {
  const w = useContent().pages.home.welcome
  return (
    <section className={`gutter grid items-center gap-12 overflow-hidden bg-paper lg:grid-cols-2 lg:gap-20 ${space}`}>
      <div className="relative pb-14 lg:pb-0">
        <Photo name={w.image.name} alt={w.image.alt} sizes="50vw" className="aspect-[5/4] w-[85%]" />
        <div className="absolute right-0 bottom-0 w-[42%] border-8 border-paper">
          <Photo name={w.inset.name} alt={w.inset.alt} sizes="30vw" className="aspect-3/4" />
        </div>
        <div className="absolute top-4 right-[6%] text-ink">
          <div className="rounded-full bg-paper p-1 shadow-sm">
            <RotatingBadge className="size-24" />
          </div>
        </div>
      </div>
      <div>
        <SectionHeading
          eyebrow={w.eyebrow}
          title={w.title}
          text={w.text}
          className="mb-7"
        />
        <Stagger as="ul" className="grid gap-3 sm:grid-cols-2">
          {w.points.map((point, i) => (
            <StaggerItem as="li" key={i} className="flex gap-2.5">
              <span aria-hidden>✓</span>
              {point}
            </StaggerItem>
          ))}
        </Stagger>
        <FadeUp delay={0.2} className="mt-8">
          <Button to="/about">{w.buttonLabel}</Button>
        </FadeUp>
      </div>
    </section>
  )
}

// One service tile. Each tile watches the viewport itself, so tiles further down the page
// play when they arrive rather than all at once. The photo is revealed in one move: the
// frame wipes up while the photo settles from a slight zoom, then the caption rises.
function ServiceCard({ service, index }) {
  const delay = (index % 4) * 0.1
  return (
    <motion.div initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.25 }}>
      <Link to={`/services#${service.slug}`} className="group relative block aspect-4/5 overflow-hidden bg-neutral-900">
        <motion.div
          className="absolute inset-0 overflow-hidden"
          variants={{ hidden: { clipPath: 'inset(100% 0% 0% 0%)' }, shown: { clipPath: 'inset(0% 0% 0% 0%)' } }}
          transition={{ duration: 1.2, ease: luxe, delay }}
        >
          <motion.div
            className="size-full"
            variants={{ hidden: { scale: 1.15 }, shown: { scale: 1 } }}
            transition={{ duration: 1.6, ease: soft, delay }}
          >
            <Picture
              name={service.cover}
              alt=""
              sizes="(min-width: 1024px) 25vw, 50vw"
              fadeIn
              className="zoom-hover size-full object-cover object-top"
            />
          </motion.div>
          <div className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/10 to-transparent transition-opacity duration-500 group-hover:opacity-70" />
        </motion.div>
        <motion.div
          className="absolute inset-x-0 bottom-0 p-4 sm:p-5"
          variants={{ hidden: { opacity: 0, y: 16 }, shown: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.8, ease: soft, delay: delay + 0.6 }}
        >
          <h3 className="display display-lg">{service.name}</h3>
          <p className="mt-1 text-sm text-paper/75">{service.line}</p>
          <span className="mt-3 block h-px w-0 bg-paper transition-[width] duration-700 ease-luxe group-hover:w-full" />
        </motion.div>
      </Link>
    </motion.div>
  )
}

export function ServiceGrid() {
  const { services, pages } = useContent()
  const s = pages.home.services
  return (
    <section className={`gutter bg-ink text-paper ${space}`}>
      <SectionHeading dark center eyebrow={s.eyebrow} title={s.title} text={s.text} />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {services.map((service, index) => (
          <ServiceCard key={service.slug} service={service} index={index} />
        ))}
        <FadeUp delay={(services.length % 4) * 0.1}>
          <Link
            to="/services"
            className="group flex aspect-4/5 flex-col justify-end border border-paper/25 p-4 transition-colors duration-500 hover:bg-paper hover:text-ink sm:p-5"
          >
            <span className="display display-lg">All services</span>
            <span className="eyebrow mt-3 transition-transform duration-500 group-hover:translate-x-1">View more →</span>
          </Link>
        </FadeUp>
      </div>
    </section>
  )
}

export function WhyUs() {
  const w = useContent().pages.home.whyUs
  return (
    <section className={`gutter bg-paper ${space}`}>
      <SectionHeading center eyebrow={w.eyebrow} title={w.title} />
      <Stagger className="grid gap-px bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
        {w.reasons.map((reason, i) => (
          <StaggerItem key={i} className="group bg-paper p-7 transition-colors duration-500 hover:bg-ink hover:text-paper">
            <div className="transition-transform duration-500 ease-luxe group-hover:-translate-y-1">
              <Icon name={reason.icon} className="size-9" />
            </div>
            <h3 className="display display-md mt-6">{reason.title}</h3>
            <p className="mt-2 text-sm leading-relaxed opacity-70">{reason.text}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  )
}

export function Bridal() {
  const b = useContent().pages.home.bridal
  const [main, top, bottom] = b.images
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const up = useTransform(scrollYProgress, [0, 1], [50, -50])
  const down = useTransform(scrollYProgress, [0, 1], [-30, 30])

  return (
    <section ref={ref} className={`gutter grid items-center gap-12 overflow-hidden bg-ink text-paper lg:grid-cols-2 lg:gap-20 ${space}`}>
      <div>
        <SectionHeading
          dark
          eyebrow={b.eyebrow}
          title={b.title}
          text={b.text}
          className="mb-7"
        />
        <Stagger as="ol" className="space-y-3">
          {b.steps.map((step, index) => (
            <StaggerItem as="li" key={index} className="flex items-center gap-4 border-b border-paper/15 pb-3">
              <span className="display text-lg text-paper/60">{String(index + 1).padStart(2, '0')}</span>
              {step}
            </StaggerItem>
          ))}
        </Stagger>
        <FadeUp delay={0.2} className="mt-8">
          <Button to="/services#bridal" tone="dark">{b.buttonLabel}</Button>
        </FadeUp>
      </div>
      <div className="grid grid-cols-5 items-center gap-3 sm:gap-5">
        <motion.div className="col-span-3" style={{ y: down }}>
          {main && <Photo name={main.name} alt={main.alt} sizes="30vw" className="aspect-3/4" />}
        </motion.div>
        <motion.div className="col-span-2 flex flex-col gap-3 sm:gap-5" style={{ y: up }}>
          {top && <Photo name={top.name} alt={top.alt} sizes="20vw" className="aspect-square" />}
          {bottom && <Photo name={bottom.name} alt={bottom.alt} sizes="20vw" className="aspect-3/4" />}
        </motion.div>
      </div>
    </section>
  )
}

export function TrendingLooks() {
  const t = useContent().pages.home.trending
  const rail = useRef(null)
  const slide = (direction) => rail.current.scrollBy({ left: direction * rail.current.clientWidth * 0.7, behavior: 'smooth' })
  const arrow = 'grid size-12 place-items-center rounded-full border border-ink/30 transition-colors duration-300 hover:bg-ink hover:text-paper'

  return (
    <section className={`bg-paper ${space}`}>
      <div className="gutter mb-10 flex flex-wrap items-end justify-between gap-6">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} text={t.text} className="" />
        <div className="flex gap-3">
          <button type="button" aria-label="Previous looks" className={arrow} onClick={() => slide(-1)}>←</button>
          <button type="button" aria-label="Next looks" className={arrow} onClick={() => slide(1)}>→</button>
        </div>
      </div>
      <Stagger amount={0.05}>
        <div ref={rail} className="no-scrollbar gutter flex snap-x gap-4 overflow-x-auto scroll-pl-4 pb-2">
          {t.looks.map(({ name, label }, i) => (
            <StaggerItem key={i} className="w-[62vw] shrink-0 snap-start sm:w-[34vw] lg:w-[22vw]">
              <div className="group">
                <Wipe className="relative aspect-3/4 overflow-hidden">
                  <Picture name={name} alt={label} sizes="(min-width: 1024px) 22vw, 62vw" animated="inherit" fadeIn className="zoom-hover size-full object-cover" />
                </Wipe>
                <p className="display display-md mt-3">{label}</p>
              </div>
            </StaggerItem>
          ))}
        </div>
      </Stagger>
    </section>
  )
}

export function Journey() {
  const j = useContent().pages.home.journey
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.6'] })

  return (
    <section className={`gutter bg-ink text-paper ${space}`}>
      <SectionHeading dark center eyebrow={j.eyebrow} title={j.title} />
      <div ref={ref} className="relative">
        <div className="absolute inset-x-[12%] top-7 hidden h-px bg-paper/20 md:block">
          <motion.div className="h-px origin-left bg-paper" style={{ scaleX: scrollYProgress }} />
        </div>
        <Stagger className="relative grid gap-10 sm:grid-cols-2 md:grid-cols-4 md:gap-6">
          {j.steps.map((step, i) => (
            <StaggerItem key={i} className="text-center">
              <span className="mx-auto grid size-14 place-items-center rounded-full border border-paper/40 bg-ink">
                <Icon name={step.icon} className="size-6" />
              </span>
              <h3 className="display display-md mt-5">{step.title}</h3>
              <p className="mx-auto mt-2 max-w-[15rem] text-sm leading-relaxed text-paper/70">{step.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

export function ForHerHim() {
  const f = useContent().pages.home.forHerHim
  const offers = f.offers
  return (
    <section className={`grid bg-paper ${offers.length > 1 ? 'md:grid-cols-2' : ''}`}>
      {offers.map((offer, index) => (
        <Link key={index} to={offer.to || '/services'} className="group relative block h-[62svh] overflow-hidden bg-ink md:h-[80svh]">
          <Wipe from={index === 0 ? 'right' : 'left'} duration={1.5} className="absolute inset-0">
            <Picture name={offer.image} alt={offer.alt} sizes="(min-width: 768px) 50vw, 100vw" animated="inherit" fadeIn className="zoom-hover size-full object-cover object-top" />
            <div className="absolute inset-0 bg-linear-to-t from-ink/75 via-transparent to-transparent" />
          </Wipe>
          <div className="absolute bottom-8 left-[clamp(1rem,4vw,3.5rem)] text-paper">
            <RevealLines lines={[offer.title]} delay={0.5} className="display display-xl" />
            <FadeUp delay={0.7} y={16}>
              <p className="mt-1 text-paper/85">{offer.text}</p>
              <span className="eyebrow mt-4 block transition-transform duration-500 group-hover:translate-x-2">{f.linkLabel} →</span>
            </FadeUp>
          </div>
        </Link>
      ))}
    </section>
  )
}

export function RecentWork() {
  const r = useContent().pages.home.recentWork
  return (
    <section className={`gutter bg-paper ${space}`}>
      <SectionHeading center eyebrow={r.eyebrow} title={r.title} />
      <Stagger gap={0.06} className="grid grid-flow-dense auto-rows-[38vw] grid-cols-2 gap-3 sm:gap-4 lg:auto-rows-[17vw] lg:grid-cols-4">
        {r.mosaic.map(({ name, alt, span }, i) => (
          <StaggerItem key={i} className={spanClass[span] ?? ''}>
            <Link to="/gallery" className="group relative block size-full overflow-hidden">
              <Wipe className="absolute inset-0">
                <Picture name={name} alt={alt} sizes="(min-width: 1024px) 50vw, 100vw" animated="inherit" fadeIn className="zoom-hover size-full object-cover" />
              </Wipe>
              <div className="absolute inset-0 grid place-items-center bg-ink/0 text-paper opacity-0 transition duration-500 group-hover:bg-ink/35 group-hover:opacity-100">
                <span className="eyebrow">View</span>
              </div>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
      <FadeUp className="mt-10 text-center">
        <Button to="/gallery">{r.buttonLabel}</Button>
      </FadeUp>
    </section>
  )
}

export function VisitUs() {
  const { site } = useContent()
  const details = [
    { icon: 'pin', label: 'Find us', value: site.address },
    { icon: 'clock', label: 'Hours', value: hoursText(site) },
    { icon: 'phone', label: 'Call', value: site.phone, href: hasRealPhone(site.phone) ? telHref(site.phone) : undefined },
  ]
  return (
    <section className={`gutter bg-ink text-paper ${space}`}>
      <Stagger className="grid gap-px bg-paper/15 md:grid-cols-3">
        {details.map((detail) => (
          <StaggerItem key={detail.label} className="flex items-center gap-5 bg-ink p-6">
            <Icon name={detail.icon} className="size-8 shrink-0" />
            <div>
              <h3 className="eyebrow text-paper/55">{detail.label}</h3>
              <p className="mt-1">{detail.href ? <a className="link-line" href={detail.href}>{detail.value}</a> : detail.value}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  )
}

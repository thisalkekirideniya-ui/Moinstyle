import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'motion/react'
import Button from '../components/Button.jsx'
import Icon from '../components/Icons.jsx'
import Photo, { Picture } from '../components/Photo.jsx'
import RotatingBadge from '../components/RotatingBadge.jsx'
import { FadeUp, RevealLines, SectionHeading, Stagger, StaggerItem, Wipe, soft } from '../components/Motion.jsx'
import { services } from '../data/content.js'
import { site } from '../data/site.js'

const space = 'py-[clamp(4rem,12vh,7.5rem)]'

const welcomePoints = ['Skilled, friendly stylists', 'Quality professional products', 'A clean, relaxing salon', 'Advice before every service']

export function Welcome() {
  return (
    <section className={`gutter grid items-center gap-12 overflow-hidden bg-paper lg:grid-cols-2 lg:gap-20 ${space}`}>
      <div className="relative pb-14 lg:pb-0">
        <Photo name="hair-04" alt="Stylist setting a client's hair" sizes="50vw" className="aspect-[5/4] w-[85%]" />
        <div className="absolute right-0 bottom-0 w-[42%] border-8 border-paper">
          <Photo name="hair-05" alt="Stylist washing a client's hair" sizes="30vw" className="aspect-3/4" />
        </div>
        <div className="absolute top-4 right-[6%] text-ink">
          <div className="rounded-full bg-paper p-1 shadow-sm">
            <RotatingBadge className="size-24" />
          </div>
        </div>
      </div>
      <div>
        <SectionHeading
          eyebrow="Welcome to the studio"
          title="A salon that listens first"
          text="Whether you need a quick trim, a new colour or the full bridal morning, our team takes the time to understand what you want, then looks after every detail."
          className="mb-7"
        />
        <Stagger as="ul" className="grid gap-3 sm:grid-cols-2">
          {welcomePoints.map((point) => (
            <StaggerItem as="li" key={point} className="flex gap-2.5">
              <span aria-hidden>✓</span>
              {point}
            </StaggerItem>
          ))}
        </Stagger>
        <FadeUp delay={0.2} className="mt-8">
          <Button to="/about">Our story</Button>
        </FadeUp>
      </div>
    </section>
  )
}

export function ServiceGrid() {
  return (
    <section className={`gutter bg-ink text-paper ${space}`}>
      <SectionHeading dark center eyebrow="What we do" title="Our services" text="Everything you need for hair, beauty and bridal, under one roof." />
      <Stagger className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {services.map((service) => (
          <StaggerItem key={service.slug}>
            <Link to={`/services#${service.slug}`} className="group relative block aspect-4/5 overflow-hidden">
              <Wipe className="absolute inset-0">
                <Picture
                  name={service.cover}
                  alt=""
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  animated="inherit"
                  className="zoom-hover size-full object-cover object-top"
                />
              </Wipe>
              <div className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/10 to-transparent transition-opacity duration-500 group-hover:opacity-70" />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <h3 className="display display-lg">{service.name}</h3>
                <p className="mt-1 text-sm text-paper/75">{service.line}</p>
                <span className="mt-3 block h-px w-0 bg-paper transition-[width] duration-700 ease-luxe group-hover:w-full" />
              </div>
            </Link>
          </StaggerItem>
        ))}
        <StaggerItem>
          <Link
            to="/services"
            className="group flex aspect-4/5 flex-col justify-end border border-paper/25 p-4 transition-colors duration-500 hover:bg-paper hover:text-ink sm:p-5"
          >
            <span className="display display-lg">All services</span>
            <span className="eyebrow mt-3 transition-transform duration-500 group-hover:translate-x-1">View more →</span>
          </Link>
        </StaggerItem>
      </Stagger>
    </section>
  )
}

const reasons = [
  { icon: 'scissors', title: 'Expert hands', text: 'Stylists who know how to bring out the best in every client.' },
  { icon: 'sparkle', title: 'Quality products', text: 'Professional products chosen to care for your hair and skin.' },
  { icon: 'shield', title: 'Clean & safe', text: 'A spotless salon, with fresh tools for every guest.' },
  { icon: 'heart', title: 'Personal care', text: 'Time to listen, so you leave happy with your look.' },
]

export function WhyUs() {
  return (
    <section className={`gutter bg-paper ${space}`}>
      <SectionHeading center eyebrow="Why choose us" title="Care you can feel" />
      <Stagger className="grid gap-px bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map((reason) => (
          <StaggerItem key={reason.title} className="group bg-paper p-7 transition-colors duration-500 hover:bg-ink hover:text-paper">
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

const bridalSteps = ['Consultation & planning', 'Trial hair and makeup', 'Dressing on your big day']

export function Bridal() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const up = useTransform(scrollYProgress, [0, 1], [50, -50])
  const down = useTransform(scrollYProgress, [0, 1], [-30, 30])

  return (
    <section ref={ref} className={`gutter grid items-center gap-12 overflow-hidden bg-ink text-paper lg:grid-cols-2 lg:gap-20 ${space}`}>
      <div>
        <SectionHeading
          dark
          eyebrow="Bridal"
          title="Your wedding day, beautifully done"
          text="Complete bridal dressing for every tradition, planned with you from first trial to final pin."
          className="mb-7"
        />
        <Stagger as="ol" className="space-y-3">
          {bridalSteps.map((step, index) => (
            <StaggerItem as="li" key={step} className="flex items-center gap-4 border-b border-paper/15 pb-3">
              <span className="display text-lg text-paper/60">0{index + 1}</span>
              {step}
            </StaggerItem>
          ))}
        </Stagger>
        <FadeUp delay={0.2} className="mt-8">
          <Button to="/services#bridal" tone="dark">Bridal services</Button>
        </FadeUp>
      </div>
      <div className="grid grid-cols-5 items-center gap-3 sm:gap-5">
        <motion.div className="col-span-3" style={{ y: down }}>
          <Photo name="bride-01" alt="Bride in a red and gold saree" sizes="30vw" className="aspect-3/4" />
        </motion.div>
        <motion.div className="col-span-2 flex flex-col gap-3 sm:gap-5" style={{ y: up }}>
          <Photo name="bride-02" alt="Bride in a silk saree" sizes="20vw" className="aspect-square" />
          <Photo name="bride-04" alt="Bride in a flowing emerald gown" sizes="20vw" className="aspect-3/4" />
        </motion.div>
      </div>
    </section>
  )
}

const looks = [
  ['colour-02', 'Soft waves'],
  ['portrait-03', 'Sculpted updo'],
  ['men-01', 'Textured crop'],
  ['portrait-01', 'Tousled layers'],
  ['bride-03', 'Bridal elegance'],
  ['colour-03', 'Beach blonde'],
  ['nails-02', 'Gel nails'],
  ['portrait-05', 'Natural curls'],
]

export function TrendingLooks() {
  const rail = useRef(null)
  const slide = (direction) => rail.current.scrollBy({ left: direction * rail.current.clientWidth * 0.7, behavior: 'smooth' })
  const arrow = 'grid size-12 place-items-center rounded-full border border-ink/30 transition-colors duration-300 hover:bg-ink hover:text-paper'

  return (
    <section className={`bg-paper ${space}`}>
      <div className="gutter mb-10 flex flex-wrap items-end justify-between gap-6">
        <SectionHeading eyebrow="Inspiration" title="Trending looks" text="Bring a favourite along and we will make it yours." className="" />
        <div className="flex gap-3">
          <button type="button" aria-label="Previous looks" className={arrow} onClick={() => slide(-1)}>←</button>
          <button type="button" aria-label="Next looks" className={arrow} onClick={() => slide(1)}>→</button>
        </div>
      </div>
      <Stagger amount={0.05}>
        <div ref={rail} className="no-scrollbar gutter flex snap-x gap-4 overflow-x-auto scroll-pl-4 pb-2">
          {looks.map(([name, label]) => (
            <StaggerItem key={name} className="w-[62vw] shrink-0 snap-start sm:w-[34vw] lg:w-[22vw]">
              <div className="group">
                <Wipe className="relative aspect-3/4 overflow-hidden">
                  <Picture name={name} alt={label} sizes="(min-width: 1024px) 22vw, 62vw" animated="inherit" className="zoom-hover size-full object-cover" />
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

const journey = [
  { icon: 'calendar', title: 'Book', text: 'Choose your service and a time that suits you.' },
  { icon: 'chat', title: 'Consult', text: 'We talk through your ideas and what will suit you.' },
  { icon: 'scissors', title: 'Relax', text: 'Sit back while our team takes care of everything.' },
  { icon: 'sparkle', title: 'Shine', text: 'Leave feeling confident, with tips to keep your look.' },
]

export function Journey() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.6'] })

  return (
    <section className={`gutter bg-ink text-paper ${space}`}>
      <SectionHeading dark center eyebrow="Your visit" title="How it works" />
      <div ref={ref} className="relative">
        <div className="absolute inset-x-[12%] top-7 hidden h-px bg-paper/20 md:block">
          <motion.div className="h-px origin-left bg-paper" style={{ scaleX: scrollYProgress }} />
        </div>
        <Stagger className="relative grid gap-10 sm:grid-cols-2 md:grid-cols-4 md:gap-6">
          {journey.map((step) => (
            <StaggerItem key={step.title} className="text-center">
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

const offers = [
  { title: 'For Her', text: 'Hair, colour, makeup, skin and nails.', to: '/services#hair', image: 'portrait-03', alt: 'Woman with a sculpted updo' },
  { title: 'For Him', text: 'Cuts, beards and grooming.', to: '/services#men', image: 'men-05', alt: 'Barber styling a client' },
]

export function ForHerHim() {
  return (
    <section className="grid bg-paper md:grid-cols-2">
      {offers.map((offer, index) => (
        <Link key={offer.title} to={offer.to} className="group relative block h-[62svh] overflow-hidden bg-ink md:h-[80svh]">
          <Wipe from={index === 0 ? 'right' : 'left'} duration={1.5} className="absolute inset-0">
            <Picture name={offer.image} alt={offer.alt} sizes="(min-width: 768px) 50vw, 100vw" animated="inherit" className="zoom-hover size-full object-cover object-top" />
            <div className="absolute inset-0 bg-linear-to-t from-ink/75 via-transparent to-transparent" />
          </Wipe>
          <div className="absolute bottom-8 left-[clamp(1rem,4vw,3.5rem)] text-paper">
            <RevealLines lines={[offer.title]} delay={0.5} className="display display-xl" />
            <FadeUp delay={0.7} y={16}>
              <p className="mt-1 text-paper/85">{offer.text}</p>
              <span className="eyebrow mt-4 block transition-transform duration-500 group-hover:translate-x-2">Explore →</span>
            </FadeUp>
          </div>
        </Link>
      ))}
    </section>
  )
}

const mosaic = [
  ['hair-02', 'Colour being finished in the salon', 'col-span-2 row-span-2'],
  ['bride-03', 'Bride in a flowing white gown', 'row-span-2'],
  ['nails-02', 'Dark gel manicure', ''],
  ['makeup-01', 'Eyeshadow palette', ''],
  ['men-06', 'Textured cut being styled', ''],
  ['hair-07', 'Client having their hair styled', 'col-span-2'],
  ['skin-02', 'Soothing facial mask', ''],
]

export function RecentWork() {
  return (
    <section className={`gutter bg-paper ${space}`}>
      <SectionHeading center eyebrow="Gallery" title="Our recent work" />
      <Stagger gap={0.06} className="grid grid-flow-dense auto-rows-[38vw] grid-cols-2 gap-3 sm:gap-4 lg:auto-rows-[17vw] lg:grid-cols-4">
        {mosaic.map(([name, alt, span]) => (
          <StaggerItem key={name} className={span}>
            <Link to="/gallery" className="group relative block size-full overflow-hidden">
              <Wipe className="absolute inset-0">
                <Picture name={name} alt={alt} sizes="(min-width: 1024px) 50vw, 100vw" animated="inherit" className="zoom-hover size-full object-cover" />
              </Wipe>
              <div className="absolute inset-0 grid place-items-center bg-ink/0 text-paper opacity-0 transition duration-500 group-hover:bg-ink/35 group-hover:opacity-100">
                <span className="eyebrow">View</span>
              </div>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
      <FadeUp className="mt-10 text-center">
        <Button to="/gallery">View gallery</Button>
      </FadeUp>
    </section>
  )
}

export function VisitUs() {
  const details = [
    { icon: 'pin', label: 'Find us', value: site.address },
    { icon: 'clock', label: 'Hours', value: site.hours.map((row) => row.time).join(', ') },
    { icon: 'phone', label: 'Call', value: site.phone },
  ]
  return (
    <section className={`gutter bg-ink text-paper ${space}`}>
      <Stagger className="grid gap-px bg-paper/15 md:grid-cols-3">
        {details.map((detail) => (
          <StaggerItem key={detail.label} className="flex items-center gap-5 bg-ink p-6">
            <Icon name={detail.icon} className="size-8 shrink-0" />
            <div>
              <h3 className="eyebrow text-paper/55">{detail.label}</h3>
              <p className="mt-1">{detail.value}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  )
}

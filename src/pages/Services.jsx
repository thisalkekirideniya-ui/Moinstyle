import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'motion/react'
import Button from '../components/Button.jsx'
import CtaBand from '../components/CtaBand.jsx'
import PageHero from '../components/PageHero.jsx'
import PriceList from '../components/PriceList.jsx'
import Photo from '../components/Photo.jsx'
import { useApp } from '../components/AppContext.jsx'
import { FadeUp, RevealLines } from '../components/Motion.jsx'
import usePageTitle from '../components/usePageTitle.js'
import { services } from '../data/content.js'

// Header (80px) plus the sticky category bar (64px).
const BAR_OFFSET = -144

function Category({ service, index }) {
  const dark = index % 2 === 1
  const [first, second, third, fourth, fifth, sixth] = service.images
  const muted = dark ? 'text-paper/70' : 'text-ash'

  return (
    <section
      id={service.slug}
      className={`gutter py-[clamp(3.5rem,10vh,6rem)] ${dark ? 'bg-ink text-paper' : 'bg-paper text-ink'}`}
    >
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
        <div className={`grid grid-cols-6 gap-3 sm:gap-4 lg:col-span-7 ${dark ? 'lg:order-2' : ''}`}>
          <Photo name={first} alt={service.alts[0]} sizes="(min-width: 1024px) 40vw, 66vw" hover className="col-span-4 aspect-4/5" />
          <div className="col-span-2 flex flex-col justify-end">
            <Photo name={second} alt={service.alts[1]} sizes="20vw" hover className="aspect-3/4" />
          </div>
          <Photo name={third} alt={service.alts[2]} sizes="(min-width: 1024px) 40vw, 100vw" hover className="col-span-6 aspect-[16/8]" />
          {fourth && <Photo name={fourth} alt={service.alts[3]} sizes="(min-width: 1024px) 20vw, 50vw" hover className="col-span-3 hidden aspect-3/4 sm:block" />}
          {fifth && (
            <div className="col-span-3 hidden flex-col justify-center sm:flex">
              <Photo name={fifth} alt={service.alts[4]} sizes="(min-width: 1024px) 20vw, 50vw" hover className="aspect-square" />
            </div>
          )}
          {sixth && <Photo name={sixth} alt={service.alts[5]} sizes="(min-width: 1024px) 40vw, 100vw" hover className="col-span-6 hidden aspect-video sm:block" />}
        </div>

        <div className={`lg:sticky lg:top-40 lg:col-span-5 ${dark ? 'lg:order-1' : ''}`}>
          <p className={`eyebrow mb-3 ${muted}`}>{String(index + 1).padStart(2, '0')} · {service.line}</p>
          <RevealLines lines={[service.name]} className="display display-xl" />
          <FadeUp>
            <p className={`mt-3 max-w-md leading-relaxed ${muted}`}>{service.blurb}</p>
          </FadeUp>
          <PriceList items={service.items} className="mt-6" />
          <FadeUp className="mt-8">
            <Button to="/contact" tone={dark ? 'dark' : 'light'}>Book {service.name.toLowerCase()}</Button>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}

export default function Services() {
  usePageTitle('Services')
  const { hash } = useLocation()
  const { ready, scrollToElement } = useApp()
  const [active, setActive] = useState(services[0].slug)

  const jump = (slug) => {
    const element = document.getElementById(slug)
    if (element) scrollToElement(element, BAR_OFFSET)
  }

  useEffect(() => {
    if (!ready || !hash) return
    const timer = setTimeout(() => jump(hash.slice(1)), 900)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hash, ready])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: '-30% 0px -65% 0px' },
    )
    services.forEach((service) => observer.observe(document.getElementById(service.slug)))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <PageHero eyebrow="Services" title="Services & prices" text="Choose from our full menu of hair, beauty, bridal and grooming." image="hair-07" alt="Client having their hair styled in the salon" />

      <nav aria-label="Service categories" className="sticky top-20 z-20 border-b border-ink/10 bg-paper">
        <div className="no-scrollbar gutter flex h-16 items-center gap-7 overflow-x-auto sm:justify-center sm:gap-10">
          {services.map((service) => (
            <button
              key={service.slug}
              type="button"
              aria-current={active === service.slug || undefined}
              onClick={() => jump(service.slug)}
              className={`eyebrow relative shrink-0 py-2 transition-colors ${active === service.slug ? 'text-ink' : 'text-ash hover:text-ink'}`}
            >
              {service.name}
              {active === service.slug && (
                <motion.span layoutId="service-tab" className="absolute inset-x-0 bottom-0 h-px bg-ink" />
              )}
            </button>
          ))}
        </div>
      </nav>

      {services.map((service, index) => (
        <Category key={service.slug} service={service} index={index} />
      ))}
      <CtaBand
        title="Not sure where to start?"
        text="Prices are a guide and can vary with hair length and condition. Tell us what you have in mind and we will help you choose."
        image="hair-04"
        alt="Stylist working on a client's hair"
      />
    </>
  )
}

import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'motion/react'
import Button from '../components/Button.jsx'
import CtaBand from '../components/CtaBand.jsx'
import PageHero from '../components/PageHero.jsx'
import PriceList from '../components/PriceList.jsx'
import ServiceSearch from '../components/ServiceSearch.jsx'
import Photo from '../components/Photo.jsx'
import { useApp } from '../components/AppContext.jsx'
import { FadeUp, RevealLines } from '../components/Motion.jsx'
import usePageTitle from '../components/usePageTitle.js'
import { useContent } from '../components/ContentContext.jsx'
import { headerHeight } from '../data/helpers.js'

// Header plus the sticky category bar (64px).
const barOffset = () => -(headerHeight() + 64)

function Category({ service, index, bookLabel }) {
  const dark = index % 2 === 1
  const [first, second, third, fourth, fifth, sixth] = service.images || []
  const muted = dark ? 'text-paper/70' : 'text-ash'

  return (
    <section
      id={service.slug}
      className={`gutter py-[clamp(3.5rem,10vh,6rem)] ${dark ? 'bg-ink text-paper' : 'bg-paper text-ink'}`}
    >
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
        <div className={`grid grid-cols-6 gap-3 sm:gap-4 lg:col-span-7 ${dark ? 'lg:order-2' : ''}`}>
          {first && <Photo name={first.name} alt={first.alt} sizes="(min-width: 1024px) 40vw, 66vw" hover className={`${second ? 'col-span-4' : 'col-span-6'} aspect-4/5`} />}
          {second && (
            <div className="col-span-2 flex flex-col justify-end">
              <Photo name={second.name} alt={second.alt} sizes="20vw" hover className="aspect-3/4" />
            </div>
          )}
          {third && <Photo name={third.name} alt={third.alt} sizes="(min-width: 1024px) 40vw, 100vw" hover className="col-span-6 aspect-[16/8]" />}
          {fourth && <Photo name={fourth.name} alt={fourth.alt} sizes="(min-width: 1024px) 20vw, 50vw" hover className="col-span-3 aspect-3/4" />}
          {fifth && (
            <div className="col-span-3 flex flex-col justify-center">
              <Photo name={fifth.name} alt={fifth.alt} sizes="(min-width: 1024px) 20vw, 50vw" hover className="aspect-square" />
            </div>
          )}
          {sixth && <Photo name={sixth.name} alt={sixth.alt} sizes="(min-width: 1024px) 40vw, 100vw" hover className="col-span-6 aspect-video" />}
        </div>

        <div className={`lg:sticky lg:top-40 lg:col-span-5 ${dark ? 'lg:order-1' : ''}`}>
          <p className={`eyebrow mb-3 ${muted}`}>{String(index + 1).padStart(2, '0')} · {service.line}</p>
          <RevealLines lines={[service.name]} className="display display-xl" />
          <FadeUp>
            <p className={`mt-3 max-w-md leading-relaxed ${muted}`}>{service.blurb}</p>
          </FadeUp>
          <PriceList service={service} dark={dark} className="mt-6" />
          <FadeUp className="mt-8">
            <Button to="/contact" tone={dark ? 'dark' : 'light'}>{bookLabel} {service.name.toLowerCase()}</Button>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}

export default function Services() {
  usePageTitle('Services')
  const { services, pages } = useContent()
  const page = pages.services
  const { hash } = useLocation()
  const { ready, scrollToElement } = useApp()
  const [active, setActive] = useState(services[0]?.slug)

  const jump = (slug) => {
    const element = document.getElementById(slug)
    if (element) scrollToElement(element, barOffset())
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
    services.forEach((service) => {
      const element = document.getElementById(service.slug)
      if (element) observer.observe(element)
    })
    return () => observer.disconnect()
  }, [services])

  return (
    <>
      <PageHero {...page.hero} />

      <nav aria-label="Service categories" className="sticky top-16 z-20 border-b sm:top-20 border-ink/10 bg-paper">
        <div className="gutter flex h-16 items-center gap-4">
        <div className="no-scrollbar flex min-w-0 flex-1 items-center gap-6 overflow-x-auto pr-6 [mask-image:linear-gradient(to_right,black_80%,transparent)] sm:gap-10 lg:justify-center lg:pr-0 lg:[mask-image:none]">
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
        <ServiceSearch services={services} onJump={jump} />
        </div>
      </nav>

      {services.map((service, index) => (
        <Category key={service.slug || index} service={service} index={index} bookLabel={page.bookLabel} />
      ))}
      <CtaBand {...page.cta} />
    </>
  )
}

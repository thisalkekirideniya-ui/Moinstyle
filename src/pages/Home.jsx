import CtaBand from '../components/CtaBand.jsx'
import Testimonials from '../components/Testimonials.jsx'
import usePageTitle from '../components/usePageTitle.js'
import { useContent } from '../components/ContentContext.jsx'
import { visibleSections } from '../data/helpers.js'
import Hero from '../sections/Hero.jsx'
import {
  Bridal,
  ForHerHim,
  Journey,
  RecentWork,
  ServiceGrid,
  TrendingLooks,
  VisitUs,
  Welcome,
  WhyUs,
} from '../sections/HomeSections.jsx'

function Cta() {
  const cta = useContent().pages.home.cta
  return <CtaBand {...cta} />
}

// The order and visibility of these sections is set in the admin panel.
const sections = {
  hero: Hero,
  welcome: Welcome,
  services: ServiceGrid,
  whyUs: WhyUs,
  bridal: Bridal,
  trending: TrendingLooks,
  journey: Journey,
  forHerHim: ForHerHim,
  testimonials: Testimonials,
  recentWork: RecentWork,
  cta: Cta,
  visitUs: VisitUs,
}

export default function Home() {
  usePageTitle()
  const { pages } = useContent()
  return (
    <>
      {visibleSections(pages.home.layout, sections).map(({ id }) => {
        const Section = sections[id]
        return <Section key={id} />
      })}
    </>
  )
}

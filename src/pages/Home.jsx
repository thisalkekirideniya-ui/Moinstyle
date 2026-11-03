import CtaBand from '../components/CtaBand.jsx'
import Testimonials from '../components/Testimonials.jsx'
import usePageTitle from '../components/usePageTitle.js'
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

export default function Home() {
  usePageTitle()
  return (
    <>
      <Hero />
      <Welcome />
      <ServiceGrid />
      <WhyUs />
      <Bridal />
      <TrendingLooks />
      <Journey />
      <ForHerHim />
      <Testimonials />
      <RecentWork />
      <CtaBand title="Ready for your new look?" text="Send us a booking request and we will get back to you." alt="Inside the salon" />
      <VisitUs />
    </>
  )
}

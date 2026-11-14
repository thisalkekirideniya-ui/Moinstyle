import CtaBand from '../components/CtaBand.jsx'
import Icon from '../components/Icons.jsx'
import PageHero from '../components/PageHero.jsx'
import Photo from '../components/Photo.jsx'
import RotatingBadge from '../components/RotatingBadge.jsx'
import Testimonials from '../components/Testimonials.jsx'
import { motion } from 'motion/react'
import { FadeUp, SectionHeading, Stagger, StaggerItem, Wipe, WordScrub, soft } from '../components/Motion.jsx'
import usePageTitle from '../components/usePageTitle.js'
import Portrait from '../components/Portrait.jsx'
import { useContent } from '../components/ContentContext.jsx'
import { spanClass, visibleSections } from '../data/helpers.js'

const space = 'py-[clamp(4rem,12vh,7.5rem)]'

function Founder() {
  const { owner, pages } = useContent()
  const founder = pages.about.founder
  return (
      <section className={`gutter grid items-center gap-12 bg-paper lg:grid-cols-12 lg:gap-20 ${space}`}>
        <div className="relative mb-6 w-full max-w-md justify-self-center lg:col-span-5 lg:mb-0 lg:max-w-none">
          <Wipe duration={1.5} className="group relative aspect-3/4 w-[88%]">
            <Portrait photo={owner.photo} name={owner.name} className="size-full" />
          </Wipe>
          <motion.div
            className="absolute right-0 -bottom-6 bg-ink px-6 py-4 text-paper"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: soft, delay: 0.8 }}
          >
            <p className="display display-md">{owner.name}</p>
            <p className="eyebrow mt-1 text-paper/60">{owner.role}</p>
          </motion.div>
        </div>
        <div className="lg:col-span-7">
          <SectionHeading eyebrow={founder.eyebrow} title={owner.name} className="mb-6" />
          <FadeUp delay={0.1} className="max-w-xl space-y-4 leading-relaxed text-ash">
            {owner.bio.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
          </FadeUp>
        </div>
      </section>
  )
}

function Team() {
  const { team, pages } = useContent()
  const t = pages.about.team
  if (!team.length) return null
  return (
      <section className={`gutter bg-ink text-paper ${space}`}>
        <SectionHeading dark center eyebrow={t.eyebrow} title={t.title} />
        <Stagger className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {team.map((member, index) => (
            <StaggerItem key={`${member.name}-${index}`}>
              <article className="group">
                <Wipe delay={0.1 + index * 0.12} className="relative aspect-3/4">
                  <Portrait photo={member.photo} name={member.name} className="size-full" />
                </Wipe>
                <h3 className="display display-md mt-4">{member.name}</h3>
                <p className="eyebrow mt-1 text-paper/60">{member.role}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </section>
  )
}

function Story() {
  const story = useContent().pages.about.story
  return (
      <section className={`gutter grid items-center gap-12 overflow-hidden bg-paper lg:grid-cols-2 lg:gap-20 ${space}`}>
        <div>
          <SectionHeading eyebrow={story.eyebrow} title={story.title} className="mb-6" />
          {story.quote && <WordScrub className="display display-lg" text={story.quote} />}
          <FadeUp delay={0.1} className="mt-6 space-y-4 leading-relaxed text-ash">
            {story.paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
          </FadeUp>
        </div>
        <div className="relative pb-12">
          <Photo name={story.image.name} alt={story.image.alt} sizes="50vw" className="aspect-4/3 w-[88%]" />
          <div className="absolute right-0 bottom-0 w-[38%] border-8 border-paper">
            <Photo name={story.inset.name} alt={story.inset.alt} sizes="25vw" className="aspect-square" />
          </div>
          <div className="absolute bottom-4 left-4 text-ink">
            <div className="rounded-full bg-paper p-1"><RotatingBadge className="size-24" /></div>
          </div>
        </div>
      </section>
  )
}

function Values() {
  const values = useContent().pages.about.values
  return (
      <section className={`gutter bg-ink text-paper ${space}`}>
        <SectionHeading dark center eyebrow={values.eyebrow} title={values.title} />
        <Stagger className="grid gap-4 md:grid-cols-3">
          {values.items.map((value, i) => (
            <StaggerItem key={i}>
              <article className="group relative aspect-3/4 overflow-hidden">
                <Photo name={value.image} alt={value.alt} sizes="33vw" hover className="size-full" />
                <div className="absolute inset-0 bg-linear-to-t from-ink/85 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 transition-transform duration-500 ease-luxe group-hover:-translate-y-2">
                  <h3 className="display display-lg">{value.title}</h3>
                  <p className="mt-1 max-w-xs text-sm leading-relaxed text-paper/80">{value.text}</p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </section>
  )
}

function PromiseSection() {
  const promise = useContent().pages.about.promise
  return (
      <section className={`gutter bg-paper ${space}`}>
        <SectionHeading center eyebrow={promise.eyebrow} title={promise.title} />
        <Stagger className="grid gap-px bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
          {promise.items.map((item, i) => (
            <StaggerItem key={i} className="bg-paper p-7 transition-colors duration-500 hover:bg-ink hover:text-paper">
              <Icon name={item.icon} className="size-9" />
              <h3 className="display display-md mt-6">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed opacity-70">{item.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>
  )
}

function Studio() {
  const studio = useContent().pages.about.studio
  return (
      <section className={`gutter bg-paper pt-0 ${space}`}>
        <SectionHeading eyebrow={studio.eyebrow} title={studio.title} />
        <div className="grid auto-rows-[40vw] grid-cols-2 gap-3 sm:gap-4 lg:auto-rows-[19vw] lg:grid-cols-4">
          {studio.images.map(({ name, alt, span }, i) => (
            <div key={i} className={spanClass[span] ?? ''}>
              <Photo name={name} alt={alt} sizes="50vw" hover className="size-full" />
            </div>
          ))}
        </div>
      </section>
  )
}

function Cta() {
  return <CtaBand {...useContent().pages.about.cta} />
}

// The order and visibility of these sections is set in the admin panel.
const sections = {
  founder: Founder,
  team: Team,
  story: Story,
  values: Values,
  promise: PromiseSection,
  studio: Studio,
  testimonials: Testimonials,
  cta: Cta,
}

export default function About() {
  usePageTitle('About')
  const { pages } = useContent()
  return (
    <>
      <PageHero {...pages.about.hero} />
      {visibleSections(pages.about.layout, sections).map(({ id }) => {
        const Section = sections[id]
        return <Section key={id} />
      })}
    </>
  )
}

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
import { owner, team } from '../data/content.js'

const space = 'py-[clamp(4rem,12vh,7.5rem)]'

const values = [
  { title: 'Craft', image: 'hair-05', alt: 'Stylist working at the basin', text: 'Skilled hands, honest advice and a finish you can feel.' },
  { title: 'Care', image: 'skin-03', alt: 'Oil being applied by hand', text: 'Your hair and skin are looked after long before the final look.' },
  { title: 'Confidence', image: 'portrait-01', alt: 'Confident client portrait', text: 'You leave looking like yourself, on your very best day.' },
]

const promises = [
  { icon: 'chat', title: 'We listen', text: 'Every visit begins with a conversation.' },
  { icon: 'shield', title: 'We keep it clean', text: 'Fresh tools and a spotless salon.' },
  { icon: 'sparkle', title: 'We use the best', text: 'Professional products we trust.' },
  { icon: 'heart', title: 'We care', text: 'You are looked after from start to finish.' },
]

const studio = [
  ['hair-02', 'Colour being finished in the salon', 'col-span-2 row-span-2'],
  ['studio-04', 'Warm barbering room', ''],
  ['studio-05', 'Row of salon chairs', ''],
  ['studio-03', 'View through the salon', 'col-span-2'],
]

export default function About() {
  usePageTitle('About')
  return (
    <>
      <PageHero eyebrow="About us" title="About Moin's Style Studio" text="A Sri Lankan salon built around great hair, beautiful skin and genuine care." image="studio-03" alt="View through the salon" />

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
          <SectionHeading eyebrow="Meet the founder" title={owner.name} className="mb-6" />
          <FadeUp delay={0.1} className="max-w-xl space-y-4 leading-relaxed text-ash">
            {owner.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </FadeUp>
        </div>
      </section>

      <section className={`gutter bg-ink text-paper ${space}`}>
        <SectionHeading dark center eyebrow="Our crew" title="Meet the team" />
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

      <section className={`gutter grid items-center gap-12 overflow-hidden bg-paper lg:grid-cols-2 lg:gap-20 ${space}`}>
        <div>
          <SectionHeading eyebrow="Our story" title="Great style is personal" className="mb-6" />
          <WordScrub
            className="display display-lg"
            text="A name Sri Lanka trusts with its most important days, and its everyday ones too."
          />
          <FadeUp delay={0.1} className="mt-6 space-y-4 leading-relaxed text-ash">
            <p>Great style begins with listening, and ends when you see yourself in the mirror and smile.</p>
            <p>From a simple trim to a full bridal morning, every guest receives the same attention to detail.</p>
          </FadeUp>
        </div>
        <div className="relative pb-12">
          <Photo name="hair-07" alt="Client having their hair styled" sizes="50vw" className="aspect-4/3 w-[88%]" />
          <div className="absolute right-0 bottom-0 w-[38%] border-8 border-paper">
            <Photo name="makeup-02" alt="Makeup brushes" sizes="25vw" className="aspect-square" />
          </div>
          <div className="absolute bottom-4 left-4 text-ink">
            <div className="rounded-full bg-paper p-1"><RotatingBadge className="size-24" /></div>
          </div>
        </div>
      </section>

      <section className={`gutter bg-ink text-paper ${space}`}>
        <SectionHeading dark center eyebrow="Our values" title="What we stand for" />
        <Stagger className="grid gap-4 md:grid-cols-3">
          {values.map((value) => (
            <StaggerItem key={value.title}>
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

      <section className={`gutter bg-paper ${space}`}>
        <SectionHeading center eyebrow="Our promise" title="Every visit, every guest" />
        <Stagger className="grid gap-px bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map((promise) => (
            <StaggerItem key={promise.title} className="bg-paper p-7 transition-colors duration-500 hover:bg-ink hover:text-paper">
              <Icon name={promise.icon} className="size-9" />
              <h3 className="display display-md mt-6">{promise.title}</h3>
              <p className="mt-2 text-sm leading-relaxed opacity-70">{promise.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className={`gutter bg-paper pt-0 ${space}`}>
        <SectionHeading eyebrow="The salon" title="Inside the studio" />
        <div className="grid auto-rows-[40vw] grid-cols-2 gap-3 sm:gap-4 lg:auto-rows-[19vw] lg:grid-cols-4">
          {studio.map(([name, alt, span]) => (
            <div key={name} className={span}>
              <Photo name={name} alt={alt} sizes="50vw" hover className="size-full" />
            </div>
          ))}
        </div>
      </section>

      <Testimonials />
      <CtaBand title="Come and meet us" image="hair-07" alt="Stylist with a client" />
    </>
  )
}

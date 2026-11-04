import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import PageHero from '../components/PageHero.jsx'
import Button from '../components/Button.jsx'
import Icon from '../components/Icons.jsx'
import Photo from '../components/Photo.jsx'
import { SectionHeading, Stagger, StaggerItem, Wipe, soft } from '../components/Motion.jsx'
import usePageTitle from '../components/usePageTitle.js'
import { services } from '../data/content.js'
import { hasRealPhone, site, socials } from '../data/site.js'

// Use the exact Google embed link once it's set in site.js; until then, search by name.
const mapSrc = site.mapEmbedUrl
  || `https://maps.google.com/maps?q=${encodeURIComponent(`${site.name}, ${site.country}`)}&z=15&output=embed`

// Form rows slide in one after another.
const row = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: soft } },
}

const blank = { name: '', phone: '', service: '', date: '', message: '' }

// The label sits inside the field, then floats up on focus or once there's a value.
function Field({ label, as: Tag = 'input', floated = false, className = '', ...props }) {
  return (
    <motion.label variants={row} className={`relative block ${className}`}>
      <Tag {...props} placeholder=" " className="field peer" />
      <span
        className={`pointer-events-none absolute left-0 text-ash transition-all duration-300 ease-luxe peer-focus:top-0 peer-focus:text-xs peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs ${
          floated ? 'top-0 text-xs' : 'top-5'
        }`}
      >
        {label}
      </span>
    </motion.label>
  )
}

function BookingForm() {
  const [form, setForm] = useState(blank)
  const [status, setStatus] = useState('idle')

  const set = (field) => (event) => setForm({ ...form, [field]: event.target.value })

  const submit = (event) => {
    event.preventDefault()
    if (!site.whatsapp) {
      setStatus('offline')
      return
    }
    const message = [
      'Hello, I would like to book an appointment.',
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.service && `Service: ${form.service}`,
      form.date && `Preferred date: ${form.date}`,
      form.message && `Notes: ${form.message}`,
    ].filter(Boolean).join('\n')
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener')
    setStatus('sent')
    setForm(blank)
  }

  return (
    <motion.form
      onSubmit={submit}
      className="grid gap-6 sm:grid-cols-2"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={{ show: { transition: { staggerChildren: 0.09 } } }}
    >
      <Field label="Your name" required autoComplete="name" value={form.name} onChange={set('name')} />
      <Field label="Phone number" required type="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} />
      <Field label="Service" as="select" floated value={form.service} onChange={set('service')}>
        <option value="">Choose a service</option>
        {services.map((service) => (
          <option key={service.slug} value={service.name}>{service.name}</option>
        ))}
      </Field>
      <Field label="Preferred date" floated type="date" value={form.date} onChange={set('date')} />
      <Field label="Tell us more" as="textarea" rows={3} className="sm:col-span-2" value={form.message} onChange={set('message')} />
      <motion.div variants={row} className="flex flex-wrap items-center gap-6 sm:col-span-2">
        <Button type="submit">Request booking</Button>
        <AnimatePresence>
          {status !== 'idle' && (
            <motion.p
              role="status"
              className="text-sm text-ash"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: soft }}
            >
              {status === 'sent' && 'Thank you. Your request has opened in WhatsApp, ready to send.'}
              {status === 'offline' && 'Online booking is being set up. Please call the studio to book.'}
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.form>
  )
}

export default function Contact() {
  usePageTitle('Contact')

  const details = [
    { icon: 'pin', label: 'Visit', value: site.address },
    { icon: 'phone', label: 'Call', value: site.phone, href: hasRealPhone ? `tel:${site.phone.replace(/\s/g, '')}` : undefined },
    { icon: 'mail', label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { icon: 'clock', label: 'Hours', value: site.hours.map((row) => row.time).join(', ') },
  ]

  return (
    <>
      <PageHero eyebrow="Contact" title="Let's get you booked" text="Send a request, call the studio, or drop in and say hello." image="studio-04" alt="Warm brick-walled room in the studio" />

      <section className="bg-ink text-paper">
        <Stagger className="grid gap-px bg-paper/15 sm:grid-cols-2 lg:grid-cols-4">
          {details.map((detail) => {
            const Tag = detail.href ? 'a' : 'div'
            return (
              <StaggerItem key={detail.label} className="bg-ink">
                <Tag href={detail.href} className="group block p-7 transition-colors duration-500 hover:bg-paper hover:text-ink">
                  <div className="transition-transform duration-500 ease-luxe group-hover:-translate-y-1">
                    <Icon name={detail.icon} className="size-8" />
                  </div>
                  <h2 className="eyebrow mt-5 opacity-60">{detail.label}</h2>
                  <p className="mt-1 break-words">{detail.value}</p>
                </Tag>
              </StaggerItem>
            )
          })}
        </Stagger>
      </section>

      <section className="grid bg-paper lg:grid-cols-12">
        <div className="gutter py-[clamp(4rem,12vh,7rem)] lg:col-span-7">
          <SectionHeading eyebrow="Appointments" title="Book your visit" text="Fill in your details and we will get back to you to confirm." className="mb-8" />
          <BookingForm />
          {socials.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-6">
              {socials.map(([label, url]) => (
                <a key={label} className="eyebrow link-line pb-1" href={url} target="_blank" rel="noreferrer">{label}</a>
              ))}
            </div>
          )}
        </div>
        <Wipe from="right" duration={1.5} className="relative min-h-[60vh] bg-ink lg:col-span-5">
          <iframe
            title="Map to Moin's Style Studio"
            src={mapSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="absolute inset-0 size-full"
          />
        </Wipe>
      </section>

      <Photo name="studio-03" alt="Long view through the salon" parallax={8} className="h-[50vh]" />
    </>
  )
}

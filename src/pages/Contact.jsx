import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { AnimatePresence, motion } from 'motion/react'
import PageHero from '../components/PageHero.jsx'
import Button from '../components/Button.jsx'
import Icon from '../components/Icons.jsx'
import Photo from '../components/Photo.jsx'
import { SectionHeading, Stagger, StaggerItem, Wipe, soft } from '../components/Motion.jsx'
import usePageTitle from '../components/usePageTitle.js'
import { useContent } from '../components/ContentContext.jsx'
import { hasRealPhone, hoursText, socialsOf, telHref, whatsappDigits } from '../data/helpers.js'
import { apiUrl } from '../data/api.js'

// Use the exact Google embed link once it's set in the admin panel; until then, search by name.
const mapSrcFor = (site) => site.mapEmbedUrl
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
  const { site, services, pages } = useContent()
  const booking = pages.contact.booking
  const [form, setForm] = useState(blank)
  const [status, setStatus] = useState('idle')

  const set = (field) => (event) => setForm({ ...form, [field]: event.target.value })

  // Email every request to the studio, save it to the admin inbox, and optionally
  // open WhatsApp with the request ready to send.
  const submit = async (event) => {
    event.preventDefault()
    if (status === 'sending') return
    const { VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY, VITE_EMAILJS_TO_EMAIL } = import.meta.env
    if (!VITE_EMAILJS_SERVICE_ID || !VITE_EMAILJS_TEMPLATE_ID || !VITE_EMAILJS_PUBLIC_KEY || !VITE_EMAILJS_TO_EMAIL) {
      console.error('EmailJS booking delivery is not configured.')
      setStatus('offline')
      return
    }

    const whatsapp = whatsappDigits(site)
    // Open the WhatsApp tab straight away: browsers block pop-ups opened after a wait.
    const tab = whatsapp ? window.open('', '_blank') : null
    if (tab) tab.opener = null
    setStatus('sending')

    try {
      await emailjs.send(
        VITE_EMAILJS_SERVICE_ID,
        VITE_EMAILJS_TEMPLATE_ID,
        {
          to_email: VITE_EMAILJS_TO_EMAIL,
          name: form.name,
          phone: form.phone,
          service: form.service || 'Not specified',
          date: form.date || 'Not specified',
          message: form.message || 'No additional notes',
        },
        { publicKey: VITE_EMAILJS_PUBLIC_KEY },
      )
    } catch (error) {
      console.error('Could not email the booking request through EmailJS.', error)
      if (tab) tab.close()
      setStatus('offline')
      return
    }

    let saved = false
    try {
      const response = await fetch(apiUrl('bookings'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      saved = response.ok
      if (!response.ok) console.error(`Could not save booking request to the admin inbox (HTTP ${response.status}).`)
    } catch (error) {
      console.error('Could not save booking request to the admin inbox.', error)
    }

    setStatus(saved ? (whatsapp ? 'sent' : 'saved') : (whatsapp ? 'email-sent-whatsapp' : 'email-sent'))
    setForm(blank)

    if (!whatsapp) {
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
    const url = `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`
    if (tab) tab.location.href = url
    else window.open(url, '_blank', 'noopener')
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
          <option key={service.slug || service.name} value={service.name}>{service.name}</option>
        ))}
      </Field>
      <Field label="Preferred date" floated type="date" value={form.date} onChange={set('date')} />
      <Field label="Tell us more" as="textarea" rows={3} className="sm:col-span-2" value={form.message} onChange={set('message')} />
      <motion.div variants={row} className="flex flex-wrap items-center gap-6 sm:col-span-2">
        <Button type="submit">{status === 'sending' ? 'Sending…' : booking.buttonLabel}</Button>
        <AnimatePresence>
          {status !== 'idle' && status !== 'sending' && (
            <motion.p
              role="status"
              className="text-sm text-ash"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: soft }}
            >
              {status === 'sent' && 'Thank you. Your request was emailed to the studio and has opened in WhatsApp, ready to send.'}
              {status === 'saved' && booking.successMessage}
              {status === 'email-sent' && 'Your request was emailed to the studio, but could not be saved to the booking inbox.'}
              {status === 'email-sent-whatsapp' && 'Your request was emailed to the studio and opened in WhatsApp, but could not be saved to the booking inbox.'}
              {status === 'offline' && 'Sorry, we could not send your request just now. Please call the studio to book.'}
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
      <motion.p variants={row} className="text-xs leading-relaxed text-ash sm:col-span-2">
        We use your details only to arrange your appointment, and we never share them.
      </motion.p>
    </motion.form>
  )
}

export default function Contact() {
  usePageTitle('Contact')
  const { site, pages } = useContent()
  const page = pages.contact
  const socials = socialsOf(site)

  const details = [
    { icon: 'pin', label: 'Visit', value: site.address },
    { icon: 'phone', label: 'Call', value: site.phone, href: hasRealPhone(site.phone) ? telHref(site.phone) : undefined },
    { icon: 'mail', label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { icon: 'clock', label: 'Hours', value: hoursText(site) },
  ]

  return (
    <>
      <PageHero {...page.hero} />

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
          <SectionHeading eyebrow={page.booking.eyebrow} title={page.booking.title} text={page.booking.text} className="mb-8" />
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
            title={`Map to ${site.name}`}
            src={mapSrcFor(site)}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="absolute inset-0 size-full"
          />
        </Wipe>
      </section>

      {page.bottomImage?.name && <Photo name={page.bottomImage.name} alt={page.bottomImage.alt} parallax={8} className="h-[50vh]" />}
    </>
  )
}

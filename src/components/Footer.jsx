import { Link } from 'react-router-dom'
import { hasRealPhone, nav, site } from '../data/site.js'
import { services } from '../data/content.js'
import { Mark, Name } from './Logo.jsx'
import SocialIcons from './SocialIcons.jsx'

const Heading = ({ children }) => <h2 className="eyebrow mb-4 text-paper/50">{children}</h2>

export default function Footer() {
  return (
    <footer className="gutter bg-ink pt-10 pb-6 sm:pt-16 text-sm text-paper">
      <div className="grid gap-10 border-t border-paper/15 pt-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="mb-5 flex items-center gap-3" aria-label={`${site.name}, home`}>
            <Mark className="size-10" />
            <Name className="h-5" />
          </Link>
          <p className="max-w-xs leading-relaxed text-paper/60">{site.tagline} in {site.country}.</p>
          <SocialIcons className="mt-6" />
        </div>
        <div>
          <Heading>Visit</Heading>
          <p className="leading-relaxed text-paper/80">{site.address}</p>
          {site.hours.map((row) => (
            <p key={row.days} className="mt-1 text-paper/60">{row.days}: {row.time}</p>
          ))}
          <p className="mt-3 text-paper/80">
            {hasRealPhone ? (
              <a className="link-line" href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
            ) : (
              site.phone
            )}
          </p>
          <p className="text-paper/80"><a className="link-line" href={`mailto:${site.email}`}>{site.email}</a></p>
        </div>
        <div>
          <Heading>Explore</Heading>
          <ul className="space-y-1.5 text-paper/80">
            {nav.map((item) => (
              <li key={item.to}><Link className="link-line" to={item.to}>{item.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <Heading>Services</Heading>
          <ul className="grid grid-cols-2 gap-1.5 text-paper/80">
            {services.map((service) => (
              <li key={service.slug}>
                <Link className="link-line" to={`/services#${service.slug}`}>{service.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-12 text-xs text-paper/40">© {new Date().getFullYear()} {site.name}</p>
    </footer>
  )
}

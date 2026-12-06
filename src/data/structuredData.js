import { hasRealPhone, imageSrc } from './helpers.js'

// Tells Google the salon's name, address and phone (schema.org HairSalon), so search
// results and Maps can show them. Placeholder details are left out until they're real.
export function addStructuredData(content) {
  const { site = {}, seo = {} } = content
  const origin = window.location.origin
  const realAddress = site.address && !/salon address/i.test(site.address)
  const realEmail = site.email && !/yourdomain/i.test(site.email)
  const sameAs = [site.instagram, site.facebook, site.tiktok].filter(Boolean)

  const data = {
    '@context': 'https://schema.org',
    '@type': 'HairSalon',
    name: site.name,
    description: seo.description,
    url: origin,
    logo: `${origin}/logo.svg`,
    image: `${origin}${imageSrc('bride-01')}`,
    ...(hasRealPhone(site.phone) && { telephone: site.phone }),
    ...(realEmail && { email: site.email }),
    ...(realAddress && {
      address: { '@type': 'PostalAddress', streetAddress: site.address, addressCountry: 'LK' },
    }),
    ...(sameAs.length && { sameAs }),
  }

  const script = document.createElement('script')
  script.type = 'application/ld+json'
  script.textContent = JSON.stringify(data)
  document.head.appendChild(script)
}

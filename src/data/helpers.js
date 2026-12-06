export const lkr = (amount) => `LKR ${Number(amount || 0).toLocaleString('en-US')}`

// Placeholder numbers like "+94 XX XXX XXXX" aren't dialable.
export const hasRealPhone = (phone = '') => !/x/i.test(phone) && phone.replace(/\D/g, '').length >= 7

export const telHref = (phone = '') => `tel:${phone.replace(/[^\d+]/g, '')}`

export const socialsOf = (site) =>
  [
    ['Instagram', site.instagram],
    ['Facebook', site.facebook],
    ['TikTok', site.tiktok],
  ].filter(([, url]) => url)

export const whatsappDigits = (site) => (site.whatsapp || '').replace(/\D/g, '')

// Tile sizes for the photo mosaics, chosen in the admin panel.
export const spanClass = {
  large: 'col-span-2 row-span-2',
  tall: 'row-span-2',
  wide: 'col-span-2',
  normal: '',
}

export const hoursText = (site) => (site.hours || []).map((row) => row.time).join(', ')

// Layout entries in order, keeping only visible sections the page knows how to draw.
export const visibleSections = (layout = [], known) =>
  layout.filter((entry) => entry.visible !== false && known[entry.id])

// Where a photo is loaded from. Image values in the content can be:
//   "cloudinary/<cloud>/<id>"  an upload stored in Cloudinary (resized and compressed there)
//   "photo.jpg"                a team portrait in public/images/team/
//   "hair-01" or "u/name"      WebP files in public/images/ or admin uploads (1600px and -800)
const CLOUDINARY = /^cloudinary\/([^/]+)\/(.+)$/
export function imageSrc(name, width = 1600) {
  if (!name) return ''
  const cloud = CLOUDINARY.exec(name)
  if (cloud) return `https://res.cloudinary.com/${cloud[1]}/image/upload/f_auto,q_auto,c_limit,w_${width}/${cloud[2]}`
  if (/\.\w+$/.test(name)) return `/images/team/${name}`
  return `/images/${name}${width <= 800 ? '-800' : ''}.webp`
}
export const imageSrcSet = (name) => `${imageSrc(name, 800)} 800w, ${imageSrc(name, 1600)} 1600w`

// Height of the fixed header once the page has scrolled: 64px on phones, 80px from
// the sm breakpoint up (see Header.jsx). Sticky bars sit just below it.
export const headerHeight = () => (window.matchMedia('(min-width: 640px)').matches ? 80 : 64)

// Everything the salon needs to edit lives here.
// Values marked TODO are placeholders: the real details could not be found
// online, so replace them before the site goes live.
export const site = {
  name: "Moin's Style Studio",
  tagline: 'Hair, beauty & bridal artistry',
  country: 'Sri Lanka',

  phone: '+94 XX XXX XXXX', // TODO
  whatsapp: '', // TODO digits only, e.g. 94771234567. Booking requests are sent here.
  email: 'hello@yourdomain.lk', // TODO
  address: 'Salon address, Sri Lanka', // TODO
  hours: [
    { days: 'Opening hours', time: 'To be confirmed' }, // TODO
  ],

  // Leave blank to hide. Paste the full profile URL to show the link.
  instagram: '', // TODO
  facebook: '', // TODO
  tiktok: '', // TODO

  // Google Maps > Share > Embed a map > copy the src URL. Blank shows a photo.
  mapEmbedUrl: '', // TODO
}

export const hasRealPhone = !/x/i.test(site.phone)

export const socials = [
  ['Instagram', site.instagram],
  ['Facebook', site.facebook],
  ['TikTok', site.tiktok],
].filter(([, url]) => url)

export const nav = [
  { label: 'Home', to: '/', image: 'portrait-01' },
  { label: 'About', to: '/about', image: 'studio-02' },
  { label: 'Services', to: '/services', image: 'hair-05' },
  { label: 'Gallery', to: '/gallery', image: 'bride-02' },
  { label: 'Contact', to: '/contact', image: 'studio-04' },
]

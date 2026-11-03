export const lkr = (amount) => `LKR ${amount.toLocaleString('en-US')}`

// TODO: every price below is a sample figure. Replace them with the salon's real
// prices before going live. Each item is ['Treatment name', price in LKR].
export const services = [
  {
    slug: 'hair',
    name: 'Hair',
    line: 'Cut, shape & style',
    cover: 'hair-05',
    images: ['hair-01', 'hair-04', 'hair-06', 'hair-03', 'portrait-01', 'hair-07'],
    alts: ['Stylist curling long hair', 'Hair being set by hand', 'Hair being washed at the basin', 'Blow dry with a round brush', 'Tousled dark layers', 'Client having their hair styled'],
    blurb: 'Precision cutting and finishing, shaped around your face, your hair and your day.',
    items: [
      ['Ladies haircut', 2500],
      ['Blow dry & style', 2000],
      ['Occasion hairstyle', 5000],
      ['Hair spa', 4500],
      ['Scalp treatment', 4000],
      ['Keratin smoothing', 18000],
    ],
  },
  {
    slug: 'colour',
    name: 'Colour',
    line: 'Tone, depth & shine',
    cover: 'colour-02',
    images: ['colour-02', 'hair-02', 'colour-01', 'portrait-07', 'colour-03', 'portrait-06'],
    alts: ['Long, softly toned waves', 'Colour being finished at the salon', 'Vivid hair in motion', 'Rich auburn waves', 'Tousled blonde waves', 'Long, glossy brunette hair'],
    blurb: 'From a quiet gloss to a full transformation, colour built to flatter and to last.',
    items: [
      ['Root touch-up', 4500],
      ['Toner & gloss', 5000],
      ['Global colour', 9000],
      ['Highlights', 12000],
      ['Balayage', 16000],
      ['Colour correction', 20000],
    ],
  },
  {
    slug: 'bridal',
    name: 'Bridal',
    line: 'Your day, beautifully done',
    cover: 'bride-01',
    images: ['bride-02', 'bride-01', 'bride-04', 'bride-03', 'portrait-03', 'bride-05'],
    alts: ['Bride in a silk saree', 'Bride in traditional jewellery', 'Bride in a flowing emerald gown', 'Bride in a flowing white gown', 'Sculpted bridal updo', 'Bridal bouquet in low light'],
    blurb: 'Complete bridal dressing for every tradition, planned with you from first trial to final pin.',
    items: [
      ['Saree draping', 3500],
      ['Bridesmaid dressing', 12000],
      ['Bridal trial', 10000],
      ['Bridal hair', 15000],
      ['Bridal makeup', 25000],
      ['Full bridal package', 60000],
    ],
  },
  {
    slug: 'makeup',
    name: 'Makeup',
    line: 'Light, skin & finish',
    cover: 'makeup-01',
    images: ['portrait-04', 'makeup-03', 'makeup-02', 'makeup-04', 'makeup-01', 'makeup-05'],
    alts: ['Portrait with soft makeup', 'A collection of makeup brushes', 'Makeup brushes in the studio', 'Eyeshadow palette and foundation', 'Eyeshadow palette held in hand', 'Brushes, lipstick and bronzer'],
    blurb: 'Skin first, then light and line. Makeup that photographs beautifully and still feels like you.',
    items: [
      ['Brow shaping', 800],
      ['Lash application', 2500],
      ['Eye makeup', 3000],
      ['Party makeup', 7500],
      ['Engagement makeup', 15000],
    ],
  },
  {
    slug: 'skin',
    name: 'Skin',
    line: 'Facials & rituals',
    cover: 'skin-01',
    images: ['skin-02', 'skin-03', 'skin-01', 'portrait-02', 'skin-04', 'portrait-05'],
    alts: ['Soothing facial mask', 'Skin oil applied by hand', 'Facial treatment in progress', 'Portrait against a dark backdrop', 'Towel, candle and fresh tulips', 'Portrait with natural curls'],
    blurb: 'Quiet, considered treatments that leave skin clear, calm and luminous.',
    items: [
      ['Threading', 500],
      ['Waxing', 1500],
      ['Hand & foot care', 3500],
      ['Deep cleanse', 5000],
      ['Signature facial', 6500],
      ['Brightening facial', 8500],
    ],
  },
  {
    slug: 'nails',
    name: 'Nails',
    line: 'Detail at your fingertips',
    cover: 'nails-02',
    images: ['nails-02', 'nails-04', 'nails-03', 'nails-01', 'makeup-05', 'studio-05'],
    alts: ['Dark gel manicure', 'Detailed nail art', 'Natural, polished nails', 'Polish being applied by hand', 'Brushes, lipstick and bronzer', 'Row of salon chairs'],
    blurb: 'The finishing detail, shaped and polished with the same care as everything else.',
    items: [
      ['Manicure', 2500],
      ['Pedicure', 3500],
      ['Gel polish', 4000],
      ['Nail art', 4500],
      ['Nail extensions', 8000],
    ],
  },
  {
    slug: 'men',
    name: 'Men',
    line: 'Cut, beard & grooming',
    cover: 'men-05',
    images: ['men-04', 'men-06', 'men-05', 'men-01', 'men-07', 'men-08'],
    alts: ['Detailed fade and beard line', 'Textured cut being styled', 'Client being blow dried', 'Portrait of a man with a textured cut', 'Beard being trimmed with scissors', 'Clippers, scissors and grooming products'],
    blurb: 'Sharp cuts, clean lines and unhurried grooming for the modern gentleman.',
    items: [
      ['Beard sculpting', 1200],
      ['Haircut & style', 1800],
      ['Hot towel shave', 2000],
      ['Hair colour', 3500],
      ["Men's facial", 5000],
    ],
  },
]

// TODO: these are sample reviews, not real clients. Replace each one with genuine
// feedback (with the client's permission) before going live. Delete any you don't use.
export const feedback = [
  {
    name: 'Client name',
    service: 'Bridal',
    rating: 5,
    quote: 'They understood exactly what I wanted for my wedding day. I felt calm, looked after and truly beautiful.',
  },
  {
    name: 'Client name',
    service: 'Hair colour',
    rating: 5,
    quote: 'The best colour I have ever had. It looks natural, and my hair feels healthier than before.',
  },
  {
    name: 'Client name',
    service: 'Skin care',
    rating: 5,
    quote: 'A wonderfully relaxing facial in a spotless salon. My skin was glowing for days afterwards.',
  },
  {
    name: 'Client name',
    service: "Men's grooming",
    rating: 5,
    quote: 'A sharp cut, a clean beard line and friendly people. This is the only place I go now.',
  },
]

export const galleryFilters = ['All', 'Bridal', 'Hair', 'Beauty', 'Men', 'Studio']

export const gallery = [
  { name: 'bride-01', cat: 'Bridal', alt: 'Bride in a red and gold saree' },
  { name: 'hair-05', cat: 'Hair', alt: 'Stylist finishing a client at the basin' },
  { name: 'portrait-01', cat: 'Beauty', alt: 'Portrait with tousled dark hair' },
  { name: 'men-05', cat: 'Men', alt: 'Client being blow dried' },
  { name: 'studio-03', cat: 'Studio', alt: 'Long view through the salon' },
  { name: 'bride-02', cat: 'Bridal', alt: 'Bride in a silk saree against a plain backdrop' },
  { name: 'colour-02', cat: 'Hair', alt: 'Long toned waves' },
  { name: 'makeup-01', cat: 'Beauty', alt: 'Eyeshadow palette held in hand' },
  { name: 'men-04', cat: 'Men', alt: 'Fade and beard line up close' },
  { name: 'bride-03', cat: 'Bridal', alt: 'Bride in a flowing white gown' },
  { name: 'hair-01', cat: 'Hair', alt: 'Stylist curling long hair' },
  { name: 'portrait-03', cat: 'Beauty', alt: 'Portrait with a sculpted topknot' },
  { name: 'studio-02', cat: 'Studio', alt: 'Dark mirrored styling stations' },
  { name: 'men-06', cat: 'Men', alt: 'Textured cut being styled' },
  { name: 'bride-04', cat: 'Bridal', alt: 'Bride in a flowing emerald gown' },
  { name: 'nails-02', cat: 'Beauty', alt: 'Dark gel manicure' },
  { name: 'hair-04', cat: 'Hair', alt: 'Hair being set by hand' },
  { name: 'portrait-02', cat: 'Beauty', alt: 'Portrait against a dark backdrop' },
  { name: 'men-01', cat: 'Men', alt: 'Portrait of a man with a textured cut' },
  { name: 'bride-05', cat: 'Bridal', alt: 'Bridal bouquet in low light' },
  { name: 'colour-03', cat: 'Hair', alt: 'Tousled blonde waves' },
  { name: 'studio-04', cat: 'Studio', alt: 'Warm brick-walled barbering room' },
  { name: 'portrait-04', cat: 'Beauty', alt: 'Portrait with soft makeup' },
  { name: 'colour-01', cat: 'Hair', alt: 'Vivid hair in motion' },
  { name: 'skin-02', cat: 'Beauty', alt: 'Soothing facial mask' },
  { name: 'studio-05', cat: 'Studio', alt: 'Row of salon chairs' },
  { name: 'portrait-05', cat: 'Beauty', alt: 'Portrait with natural curls' },
]

// Team photos: put a portrait (ideally 3:4, about 1200px tall) in public/images/team/
// and set `photo` to its file name, e.g. 'moin-khan.jpg'. Blank shows initials.
export const owner = {
  name: 'Mr Moin Khan',
  role: 'Founder & Creative Director',
  photo: 'moin-khan.jpg', // file in public/images/team/
  bio: [
    'Moin Khan founded the studio with a simple belief: everyone deserves to leave feeling like the best version of themselves.',
    'Years behind the chair, from everyday cuts to full bridal mornings, shape the way he leads the team and looks after every guest.', // TODO replace with his real story
  ],
}

// TODO: sample names and stock photos. Swap in each real crew member's name, role
// and photo (a file in public/images/team/, e.g. 'dilini.jpg'). Add or remove freely.
export const team = [
  { name: 'Dilini Perera', role: 'Senior Stylist', photo: 'portrait-06' },
  { name: 'Nethmi Fernando', role: 'Colour Specialist', photo: 'portrait-07' },
  { name: 'Sanduni Silva', role: 'Bridal & Makeup Artist', photo: 'portrait-05' },
  { name: 'Ishara Jayawardena', role: 'Skin & Nail Therapist', photo: 'portrait-02' },
  { name: 'Kasun Rathnayake', role: 'Barber', photo: 'men-02' },
]

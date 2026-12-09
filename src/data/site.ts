/**
 * Single source of truth for every piece of business content on the site.
 * Editing copy, contact details or the gallery should never require touching
 * a component.
 */

export const site = {
  name: "Katalayya's Events",
  legalName: "Katalayya's Events LLC",
  tagline: 'Creating Unforgettable Memories',
  motto: 'Making Dreams Come True',
  founder: 'Ola Abdallah',
  origin: 'https://www.katalayyasevents.com',
  intro:
    'Expert event planning across Northern Virginia, where hospitality meets high design.',
  phone: '703-338-6879',
  phoneHref: 'tel:+17033386879',
  email: 'info@katalayyasevents.com',
  address: {
    street: '44746 Maynard Square',
    city: 'Ashburn',
    state: 'VA',
    zip: '20147',
  },
  serviceArea: 'Northern Virginia, DC & Maryland',
  social: {
    instagram: 'https://www.instagram.com/katalayyasevents/',
    whatsapp: 'https://wa.me/17033386879',
  },
  instagramHandle: '@katalayyasevents',
  payments: {
    venmo: 'https://venmo.com/u/katalayyasevents',
    paypal: 'https://www.paypal.com/paypalme/katalayyasevents',
    zellePhone: '703-338-6879',
  },
  certifications: [
    {
      name: 'Certified International Event & Wedding Professional (IEWP)',
      image: '/images/iewp-certification.png',
      href: 'https://www.qceventplanning.com/online-event-courses/event-and-wedding-planning',
    },
    {
      name: 'QC Event School Graduate',
      image: '/images/qc-event-school-graduate.png',
      href: 'https://www.qceventplanning.com/free-catalog',
    },
  ],
} as const

export const fullAddress = `${site.address.street}, ${site.address.city} ${site.address.state} ${site.address.zip}`

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Gift Baskets', to: '/gift-baskets' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
] as const

/** The four event types the business leads with. */
export type EventType = {
  slug: string
  title: string
  blurb: string
  image: string
  alt: string
}

export const eventTypes: EventType[] = [
  {
    slug: 'weddings',
    title: 'Weddings',
    blurb:
      'From the first venue walkthrough to the last dance: full-service planning for a day that looks and feels entirely like you.',
    image: '/images/work/bride-field.jpg',
    alt: 'A bride in a long veil walking through golden grass with the groom',
  },
  {
    slug: 'engagements',
    title: 'Engagements',
    blurb:
      'Proposals, engagement parties and bridal showers styled with the same care as the wedding that follows.',
    image: '/images/work/proposal.jpg',
    alt: 'A seaside proposal surrounded by white flowers and candles',
  },
  {
    slug: 'gender-reveals',
    title: 'Gender Reveals',
    blurb:
      'Balloon installations, dessert tables and photo-ready backdrops built around one very big moment.',
    image: '/images/work/baby-blue-balloon-hoop.jpg',
    alt: 'A blue and white balloon hoop with a large teddy bear',
  },
  {
    slug: 'corporate',
    title: 'Corporate Events',
    blurb:
      'Launches, galas and client dinners run to the minute. Polished, on brand and completely off your plate.',
    image: '/images/work/corporate-reopening-garland.jpg',
    alt: 'A blue, white and chrome balloon garland with greenery beside a welcome sign for a studio reopening',
  },
]

/** Detailed service list, grouped the way the business already groups it. */
export type ServiceGroup = {
  id: string
  title: string
  lede: string
  image: string
  alt: string
  services: { name: string; description: string }[]
}

export const serviceGroups: ServiceGroup[] = [
  {
    id: 'weddings',
    title: 'Wedding Services',
    lede: 'Everything that turns a venue into a wedding, sourced, negotiated and coordinated on your behalf.',
    image: '/images/work/round-table-gold.jpg',
    alt: 'A round reception table set with gold chargers, folded napkins and candles',
    services: [
      {
        name: 'Catering & Menu Selection',
        description:
          'Whatever the circumstances, I am here to make your event extra special. This service will help create a wonderful and unique experience for your guests.',
      },
      {
        name: 'Invitations & Music',
        description:
          'I take care of all the small, tedious details and arrangements so that my clients can focus on the important stuff.',
      },
      {
        name: 'Custom Floral Design',
        description:
          "This service is customized to fit your budget and specific needs, so you don't have to worry about a thing.",
      },
    ],
  },
  {
    id: 'parties',
    title: 'Party Services',
    lede: 'The details guests remember, styled, installed and photographed start to finish.',
    image: '/images/work/baby-blue-balloon-hoop.jpg',
    alt: 'A blue and white balloon hoop with a large teddy bear',
    services: [
      {
        name: 'Table Setup',
        description:
          'This service will help create a wonderful and unique experience for your guests.',
      },
      {
        name: 'Balloon Arrangements',
        description:
          'We are incredibly qualified to produce outstanding balloon art for your event.',
      },
      {
        name: 'Event Photography',
        description:
          "We offer professional event photography services to capture the moments you won't want to forget at any special occasion.",
      },
    ],
  },
]

/**
 * ROYA by Katalayya: the luxury gift basket line under Katalayya's Events.
 * Photos are AI-generated sample designs, so the page says so. Collections
 * without a photo yet show a "photos coming soon" panel.
 */
export const roya = {
  name: 'ROYA',
  fullName: 'ROYA by Katalayya',
  tagline: 'The Art of Gifting',
  logo: '/images/roya-logo.png',
}

/** ROYA basket sizes and prices: the Celebration Collection. */
export type BasketTier = {
  name: string
  price: string
  summary: string
  includes: string[]
  /** The signature tier, shown highlighted. */
  featured?: boolean
}

export const basketTiers: BasketTier[] = [
  {
    name: 'Celebrate Mini',
    price: '$149.99',
    summary: 'A charming gift for a sweet surprise.',
    includes: [
      'Fresh flowers (roses or orchids)',
      'ROYA keepsake (mug or candle)',
      'Gourmet treat',
      'Greeting card',
    ],
  },
  {
    name: 'Celebrate Classic',
    price: '$229.99',
    summary: 'A well-balanced basket with signature ROYA essentials.',
    includes: [
      'Floral arrangement',
      'Signature mug or candle',
      'Premium chocolates',
      'ROYA gift box',
      'Greeting card',
    ],
  },
  {
    name: 'Celebrate Deluxe',
    price: '$299.99',
    summary: 'Our signature basket, with premium gifts, fresh florals and a personalized balloon.',
    includes: [
      'Premium floral arrangement (roses & orchids)',
      'Premium teddy bear',
      'Luxury candle with lid',
      'Signature fragrance',
      'Jewelry box with necklace',
      'ROYA gift box & gourmet treats',
      'Personalized bobo balloon',
      'ROYA branded basket & satin ribbon',
      'Greeting card',
    ],
    featured: true,
  },
  {
    name: 'Celebrate Royal',
    price: '$449.99',
    summary: 'Our most exclusive basket, curated for grand celebrations.',
    includes: [
      'Luxurious premium floral arrangement',
      'Signature fragrance',
      'Premium jewelry or luxury keepsake',
      'Assorted gourmet treats & chocolates',
      'Large personalized bobo balloon',
      'ROYA branded basket & greeting card',
    ],
  },
]

export type GiftCollection = {
  name: string
  occasions: string
  body: string
  /** inset: shrink the photo inside its card, for photos taller than the 3:4 frame. */
  images: { src: string; alt: string; inset?: boolean }[]
}

export const giftCollections: GiftCollection[] = [
  {
    name: 'Little Royals',
    occasions: 'Newborn & baby shower',
    body: 'Soft blankets, plush bears, booties and keepsakes to welcome the newest little royal.',
    images: [
      { src: '/images/work/basket-baby-shower.jpg', inset: true, alt: 'A wrapped baby girl gift basket with pink outfits on a mini rail, socks, a plush toy, flowers and a heart balloon' },
    ],
  },
  {
    name: 'Forever Yours',
    occasions: 'Engagements, weddings & anniversaries',
    body: 'Romantic arrangements for the couple, from the proposal to every anniversary after.',
    images: [
      { src: '/images/work/basket-engagement.jpg', alt: 'An engagement gift basket with champagne, coupe glasses, blush flowers, chocolates and a congratulations card' },
    ],
  },
  {
    name: 'Birthday Magic',
    occasions: 'Birthdays',
    body: 'Bubbly, cake, macarons and fresh flowers, plus personalized balloon gifts styled with the same artistry as our event installations.',
    images: [
      { src: '/images/work/basket-birthday.jpg', alt: 'A birthday gift basket with pink bubbly, a mini cake, macarons, a candle and peach and pink flowers' },
    ],
  },
  {
    name: 'The Graduate',
    occasions: 'Graduation',
    body: 'Keepsakes, treats and a congratulations worth framing, to celebrate the milestone.',
    images: [
      { src: '/images/work/basket-graduate-navy.jpg', alt: 'A navy and gold graduation gift basket with a cap, a Graduate journal, a pen set, a tumbler, chocolates and white and blue flowers' },
    ],
  },
  {
    name: 'For Her',
    occasions: 'For the woman in your life',
    body: 'Flowers, chocolates, perfume and luxury accessories, wrapped to impress.',
    images: [
      { src: '/images/work/basket-for-her-blush.jpg', alt: 'A straw tote gift basket for her with peach and blush flowers, a silk eye mask, a candle, a mug, tea, bath products and a towel' },
    ],
  },
  {
    name: 'For Him',
    occasions: 'For the man in your life',
    body: 'Sophisticated, masculine arrangements with grooming essentials and refined treats.',
    images: [
      { src: '/images/work/basket-for-him.jpg', alt: 'A brown and gold gift basket for him with grooming products and snacks' },
    ],
  },
  {
    name: 'Seasonal Elegance',
    occasions: 'Christmas, Easter, Ramadan, Eid & Thanksgiving',
    body: 'Festive collections that change with the calendar, dressed for each holiday.',
    images: [
      { src: '/images/work/basket-christmas.jpg', alt: 'A Christmas gift basket with a plaid blanket, a mug, candles and pine' },
    ],
  },
  {
    name: 'With Love',
    occasions: "Mother's Day, Father's Day & Valentine's Day",
    body: 'Heartfelt gifts for the people who mean the most, on the days made for saying so.',
    images: [
      { src: '/images/work/basket-valentines-roya.jpg', alt: "A Valentine's gift basket with red roses and pink orchids, a heart balloon, a teddy bear, a candle and jewelry" },
    ],
  },
  {
    name: 'Thinking of You',
    occasions: 'Get well soon & appreciation',
    body: 'Comforting, uplifting gifts for a speedy recovery or a sincere thank you.',
    images: [
      { src: '/images/work/basket-get-well.jpg', alt: 'A get well soon gift basket with a sage blanket, tea, honey, a candle, bath soak and fresh flowers' },
    ],
  },
]

/**
 * Training courses Ola is preparing. Promoted as "coming soon" on Home and
 * Services. Each course ends with a certificate.
 */
export const workshops = [
  {
    title: 'Balloon Training',
    body: 'Garlands, arches and organic balloon installations, from sizing and colour choices to setup on the day.',
  },
  {
    title: 'Decor & Styling',
    body: 'Tablescapes, backdrops, florals and the small details that make a room feel finished.',
  },
  {
    title: 'Wedding & Event Planning',
    body: 'How a real event comes together: budgets, timelines, vendors, contracts and running the day itself.',
  },
]

export const workshopsCertificate =
  'Every course ends with a certificate of completion from ' + "Katalayya's Events."

/** How an engagement actually runs, start to finish. */
export const process = [
  {
    step: '01',
    title: 'Consultation',
    body: 'We sit down with your date, your guest count and your budget, and map what is genuinely possible.',
  },
  {
    step: '02',
    title: 'Design & Vendors',
    body: 'A design direction, then the right vendors from a Northern Virginia network built over years of events.',
  },
  {
    step: '03',
    title: 'Coordination',
    body: 'Contracts, timelines, deliveries and walkthroughs, all tracked so nothing lands on you.',
  },
  {
    step: '04',
    title: 'Event Day',
    body: 'We run the day end to end. You are a guest at your own celebration, exactly as it should be.',
  },
]

export type GalleryImage = {
  src: string
  alt: string
  category: 'Weddings' | 'Balloons' | 'Decor' | 'Celebrations'
  /** Aspect ratio hint so the masonry grid reserves the right space. */
  tall?: boolean
}

/**
 * Ola's own events, as web-sized copies. Every photo appears in exactly one
 * place on the site: photos used on other pages are not repeated here.
 */
const w = (name: string) => `/images/work/${name}.jpg`

/** The six photos in the home page "Recent work" strip. */
export const homeHighlights: GalleryImage[] = [
  { src: w('stage-ruffle'), alt: 'A ruffled white stage with a sofa, candles and a chandelier', category: 'Decor' },
  { src: w('rainbow-balloon-arch'), alt: 'A rainbow balloon arch over two gold pedestals', category: 'Balloons' },
  { src: w('ring-tray'), alt: 'An engraved mirror ring tray with white roses and gold ring boxes', category: 'Weddings' },
  { src: w('columns-sofa'), alt: 'A white sofa before golden columns, greenery and lemon trees', category: 'Decor' },
  { src: w('grad-2025-marquee'), alt: 'Light-up GRAD 2025 marquee letters with pink and gold balloons', category: 'Balloons' },
  { src: w('yacht-wedding'), alt: 'A bride and groom on the bow of a yacht', category: 'Weddings' },
]

export const gallery: GalleryImage[] = [
  { src: w('staircase-garland'), alt: 'A staircase dressed in greenery garlands and white draping', category: 'Decor', tall: true },
  { src: w('blue-chrome-balloon-hoop'), alt: 'A chrome blue and silver balloon garland on a gold hoop', category: 'Balloons', tall: true },
  { src: w('couple-sunset-sea'), alt: 'A couple embracing on the rocks by the sea at sunset', category: 'Weddings', tall: true },
  { src: w('red-sweetheart'), alt: 'Two white chairs before a draped backdrop with deep red roses', category: 'Decor' },
  { src: w('baby-balloons'), alt: 'Powder blue balloons, BABY letter blocks and teddy bears for a baby celebration', category: 'Balloons', tall: true },
  { src: w('sweet-16'), alt: 'A pink balloon sweet sixteen setup with a draped canopy and tents', category: 'Balloons' },
  { src: w('henna-ring'), alt: 'A henna-painted hand wearing a wedding ring resting on the groom’s hand', category: 'Weddings', tall: true },
  { src: w('fringe-table'), alt: 'An outdoor dinner table under white fringe canopies and string lights', category: 'Decor', tall: true },
  { src: w('grad-2023-stage'), alt: 'A green and gold graduation stage with marquee numbers and balloons', category: 'Celebrations' },
  { src: w('yacht-bride'), alt: 'A bride and groom relaxing on the deck of a yacht', category: 'Weddings', tall: true },
  { src: w('grad-balloon-arch-blue'), alt: 'A black, silver and gold balloon arch around a congratulations grad backdrop', category: 'Balloons' },
  { src: w('table-orange-runner'), alt: 'A low dinner table with a rust runner, gold plates and dried florals', category: 'Decor', tall: true },
  { src: w('grad-welcome-sign'), alt: 'A floral graduation party welcome sign on an easel', category: 'Celebrations', tall: true },
  { src: w('bw-bouquet'), alt: 'A black and white portrait of a bride holding her rose bouquet', category: 'Weddings' },
  { src: w('lit-entrance'), alt: 'An entrance lined with glowing crystal chandeliers and greenery at dusk', category: 'Decor' },
  { src: w('balloon-prep'), alt: 'Building a pink and chrome balloon installation by hand', category: 'Balloons', tall: true },
  { src: w('couple-seaside'), alt: 'A couple embracing by the sea', category: 'Weddings', tall: true },
  { src: w('green-table-reception'), alt: 'A reception hall with gold chairs and emerald napkins', category: 'Celebrations', tall: true },
  { src: w('reception-night'), alt: 'An evening reception with long tables, greenery and candlelight', category: 'Decor' },
  { src: w('henna-hands'), alt: 'Henna-painted hands showing wedding rings against an embroidered dress', category: 'Weddings', tall: true },
  { src: w('grad-photo-easel'), alt: 'A framed graduate portrait on an easel with blush flowers', category: 'Celebrations', tall: true },
  { src: w('bride-field-golden'), alt: 'A bride holding her bouquet in a golden field', category: 'Weddings' },
  { src: w('cocktail-lawn'), alt: 'Lilac draped cocktail tables set up on a backyard lawn', category: 'Celebrations', tall: true },
]

export const galleryCategories = ['All', 'Weddings', 'Balloons', 'Decor', 'Celebrations'] as const

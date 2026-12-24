import { asset } from './asset'

// Product catalogue. Edit names, prices and images here.
// Images live in /public/images/<colour>/ (one folder per colour) and are referenced as
// /images/<colour>/<file>. To add a photo: drop it in its colour folder and list it below.

export const CURRENCY = 'Rs.'
export const formatPrice = (n) => `${CURRENCY} ${n.toLocaleString('en-PK')}`

export const SIZES = ['52', '54', '56', '58', '60'] // abaya length in inches
export const DEFAULT_SIZE = '54'

const noor = {
  family: 'noor',
  collection: 'Noor Butterfly',
  name: 'Noor Butterfly Abaya',
  category: 'butterfly',
  description:
    'A fluid butterfly-cut abaya in liquid satin, finished with a hand-beaded black floral motif on the chest and beaded trim along the front and sleeves. Comes with a matching hijab and niqab.',
  features: [
    'Premium liquid satin with a soft, flowing drape',
    'Hand-beaded floral embroidery',
    'Matching hijab & niqab included',
    'Open-front butterfly silhouette',
  ],
}

const haya = {
  family: 'haya',
  collection: 'Haya Jilbab',
  name: 'Haya Jilbab Set',
  category: 'jilbab',
  description:
    'A two-piece jilbab set: a flared, full-length abaya with a tie-front cape khimar and smocked elastic cuffs. Made for everyday comfort, travel and prayer.',
  features: [
    'Breathable nida-satin blend',
    'Tie-front layered cape khimar',
    'Smocked elastic cuffs',
    'Matching niqab included',
  ],
}

const catalogue = [
  {
    ...noor,
    id: 'noor-black',
    color: 'Midnight Black',
    hex: '#1b1b1d',
    price: 8950,
    tag: 'Bestseller',
    rating: 4.9,
    reviews: 214,
    images: ['/images/black/haya1.webp', '/images/black/haya2.webp', '/images/black/haya3.webp', '/images/black/haya4.webp'],
  },
  {
    ...noor,
    id: 'noor-maroon',
    color: 'Maroon',
    hex: '#8c1d2c',
    price: 7650,
    oldPrice: 8950,
    tag: 'Sale',
    rating: 4.8,
    reviews: 167,
    images: ['/images/maroon/haya10.webp', '/images/maroon/haya11.webp', '/images/maroon/haya12.webp'],
  },
  {
    ...noor,
    id: 'noor-mint',
    color: 'Mint',
    hex: '#a8d8b9',
    price: 8950,
    tag: 'New',
    isNew: true,
    rating: 4.9,
    reviews: 58,
    images: ['/images/mint/haya13.webp', '/images/mint/haya14.webp', '/images/mint/haya15.webp', '/images/mint/haya16.webp'],
  },
  {
    ...noor,
    id: 'noor-rose',
    color: 'Dusty Rose',
    hex: '#df7f78',
    price: 7650,
    oldPrice: 8950,
    tag: 'Sale',
    rating: 4.8,
    reviews: 131,
    images: ['/images/rose/haya17.webp', '/images/rose/haya18.webp', '/images/rose/haya19.webp', '/images/rose/haya20.webp'],
  },
  {
    ...noor,
    id: 'noor-grey',
    color: 'Silver Grey',
    hex: '#a3a6b0',
    price: 8950,
    tag: 'New',
    isNew: true,
    rating: 4.9,
    reviews: 36,
    images: ['/images/grey/haya21.webp', '/images/grey/haya22.webp', '/images/grey/haya23.webp'],
  },
  {
    ...haya,
    id: 'haya-cocoa',
    color: 'Cocoa Brown',
    hex: '#5b3b2c',
    price: 6450,
    tag: 'Bestseller',
    rating: 4.9,
    reviews: 189,
    images: ['/images/cocoa/haya24.webp', '/images/cocoa/haya25.webp', '/images/cocoa/haya26.webp', '/images/cocoa/haya27.webp'],
  },
  {
    ...haya,
    id: 'haya-black',
    color: 'Classic Black',
    hex: '#151517',
    price: 6450,
    tag: 'New',
    isNew: true,
    rating: 4.9,
    reviews: 64,
    images: [
      '/images/black/haya5.webp',
      '/images/black/haya6.webp',
      '/images/black/haya7.webp',
      '/images/black/haya8.webp',
      '/images/black/haya9.webp',
    ],
  },
  {
    ...haya,
    id: 'haya-emerald',
    color: 'Emerald',
    hex: '#2f4a42',
    price: 6450,
    tag: 'New',
    isNew: true,
    rating: 4.8,
    reviews: 42,
    images: ['/images/emerald/haya28.webp', '/images/emerald/haya29.webp', '/images/emerald/haya30.webp', '/images/emerald/haya31.webp'],
  },
]

// Photo paths are prefixed so they also work on GitHub Pages.
export const products = catalogue.map((p) => ({ ...p, images: p.images.map(asset) }))

export const familyOf = (product) => products.filter((p) => p.family === product.family)

export const FILTERS = [
  { id: 'all', label: 'All Items', test: () => true },
  { id: 'new', label: 'New Arrivals', test: (p) => p.isNew },
  { id: 'butterfly', label: 'Butterfly Abayas', test: (p) => p.category === 'butterfly' },
  { id: 'jilbab', label: 'Jilbab Sets', test: (p) => p.category === 'jilbab' },
  { id: 'sale', label: 'On Sale', test: (p) => !!p.oldPrice },
]

// Sample reviews shown in the product page. Replace with your real customer reviews.
export const SAMPLE_REVIEWS = [
  { name: 'Ayesha K.', stars: 5, text: 'The satin falls beautifully and the beadwork is even prettier in person.' },
  { name: 'Maryam R.', stars: 5, text: 'True to length, and the niqab is so breathable. Ordering a second colour.' },
  { name: 'Hira S.', stars: 4, text: 'Lovely quality and quick delivery. The sleeves are very graceful.' },
]

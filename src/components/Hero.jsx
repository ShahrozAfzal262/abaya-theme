import { useCallback, useEffect, useRef, useState } from 'react'
import { formatPrice, products } from '../data/products'
import { scrollToId, useStore } from '../context/StoreContext'
import Icon from './Icon'
import { asset } from '../data/asset'

// Hero slides. Each has its own colours, text, shop filter and three cut-out models
// (images in /public/images/hero). Edit the text or swap models here.
// ar = image width / height, so the three models in a slide stand at the same height.
// A slide with `photo` shows one full photo on the right instead of cut-out models.
const SLIDES = [
  {
    key: 'noor',
    title: 'NOOR',
    sub: 'Collection',
    tagline: 'Live Now',
    filter: 'butterfly',
    theme: 'rack',
    photo: 'rack',
    photoAlt: 'Noor butterfly abayas in maroon and mint on hanging rails',
    models: [],
  },
  {
    key: 'jilbab',
    title: 'JILBAB',
    sub: 'Collection',
    tagline: 'New In',
    filter: 'jilbab',
    theme: 'sand',
    models: [
      { id: 'haya-cocoa', img: 'cocoa', ar: 0.441 },
      { id: 'haya-emerald', img: 'emerald', ar: 0.362 },
      { id: 'haya-black', img: 'black', ar: 0.304 },
    ],
  },
  {
    key: 'butterfly',
    title: 'BUTTERFLY',
    sub: 'Collection',
    tagline: 'Live Now',
    filter: 'butterfly',
    theme: 'blush',
    models: [
      { id: 'noor-rose', img: 'rose', ar: 0.443 },
      { id: 'noor-mint', img: 'mint', ar: 0.573 },
      { id: 'noor-maroon', img: 'maroon', ar: 0.646 },
    ],
  },
  {
    key: 'midnight',
    title: 'MIDNIGHT',
    sub: 'Edit',
    tagline: 'Shop Now',
    filter: 'all',
    theme: 'silver',
    models: [
      { id: 'noor-grey', img: 'grey', ar: 0.572 },
      { id: 'noor-black', img: 'noir', ar: 0.641 },
      { id: 'noor-black', img: 'noir2', ar: 0.508 },
    ],
  },
].map((s) => ({
  ...s,
  photo: s.photo && asset(`/images/hero/${s.photo}.webp`),
  models: s.models.map((m) => ({ ...m, img: asset(`/images/hero/${m.img}.webp`), product: products.find((p) => p.id === m.id) })),
}))

const AUTO_MS = 6000

export default function Hero() {
  const { openProduct, setFilter } = useStore()
  const ref = useRef(null)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const go = useCallback((d) => setIndex((i) => (i + d + SLIDES.length) % SLIDES.length), [])

  // Change slide every few seconds; the timer restarts after each change, so arrows never double-skip.
  useEffect(() => {
    if (paused) return
    const t = setTimeout(() => go(1), AUTO_MS)
    return () => clearTimeout(t)
  }, [index, paused, go])

  // Models drift slightly with the mouse (flat movement only, so the photos stay sharp).
  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
    ref.current.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
  }
  const leave = () => {
    ref.current.style.setProperty('--mx', 0)
    ref.current.style.setProperty('--my', 0)
    setPaused(false)
  }

  // Swipe on phones.
  const touch = useRef(null)
  const onTouchStart = (e) => (touch.current = e.touches[0].clientX)
  const onTouchEnd = (e) => {
    if (touch.current == null) return
    const dx = e.changedTouches[0].clientX - touch.current
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
    touch.current = null
  }

  const shop = (filter) => {
    setFilter(filter)
    scrollToId('shop')
  }

  return (
    <section
      id="home"
      className={`hero theme-${SLIDES[index].theme}`}
      ref={ref}
      onPointerMove={onMove}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)}
      onPointerLeave={leave}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onKeyDown={(e) => (e.key === 'ArrowRight' ? go(1) : e.key === 'ArrowLeft' ? go(-1) : null)}
      aria-roledescription="carousel"
      aria-label="Featured collections"
    >
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-sprig" aria-hidden="true" />

      {SLIDES.map((s, si) => {
        const on = si === index
        return (
          <div
            key={s.key}
            className={`slide slide-${s.key} ${s.photo ? 'is-photo' : 'is-trio'} ${on ? 'on' : ''}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${si + 1} of ${SLIDES.length}: ${s.title} ${s.sub}`}
            aria-hidden={!on}
            inert={!on}
          >
            <div className="slide-copy">
              {si === 0 ? (
                <h1>
                  {s.title}
                  <span>{s.sub}</span>
                </h1>
              ) : (
                <h2>
                  {s.title}
                  <span>{s.sub}</span>
                </h2>
              )}
              <p className="slide-tag">
                <i />
                {s.tagline}
                <i />
              </p>
              <div className="slide-cta">
                <button className="btn btn-primary" onClick={() => shop(s.filter)}>
                  Shop Now <Icon name="arrow" size={18} />
                </button>
                <button className="btn slide-ghost" onClick={() => scrollToId('collections')}>
                  Explore
                </button>
              </div>
            </div>

            {s.photo && (
              <button className="slide-photo" onClick={() => shop(s.filter)} aria-label={`Shop the ${s.title} ${s.sub}`}>
                <img src={s.photo} alt={s.photoAlt} fetchPriority={si === 0 ? 'high' : 'auto'} />
              </button>
            )}
            <div className="slide-models">
              {s.models.map((m, i) => (
                <button
                  key={m.img}
                  className={`slide-model m${i}`}
                  style={{ '--i': i, '--ar': m.ar }}
                  onClick={() => openProduct(m.product)}
                  aria-label={`View ${m.product.name} in ${m.product.color}`}
                >
                  <img
                    src={m.img}
                    alt={`${m.product.name} in ${m.product.color}`}
                  />
                  <span className="trio-tag">
                    <i style={{ background: m.product.hex }} />
                    {m.product.color} · {formatPrice(m.product.price)}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )
      })}

      <button className="hero-arrow prev" onClick={() => go(-1)} aria-label="Previous slide">
        <Icon name="left" />
      </button>
      <button className="hero-arrow next" onClick={() => go(1)} aria-label="Next slide">
        <Icon name="right" />
      </button>

      <div className="hero-dots">
        {SLIDES.map((s, i) => (
          <button
            key={s.key}
            className={i === index ? 'on' : ''}
            onClick={() => setIndex(i)}
            aria-label={`Show slide ${i + 1}: ${s.title}`}
            aria-current={i === index}
          >
            {/* key restarts the progress bar whenever the slide changes */}
            {i === index && <i key={index} className={paused ? 'paused' : ''} style={{ '--t': `${AUTO_MS}ms` }} />}
          </button>
        ))}
      </div>
    </section>
  )
}

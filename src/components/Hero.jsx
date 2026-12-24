import { useRef } from 'react'
import { formatPrice, products } from '../data/products'
import { scrollToId, useStore } from '../context/StoreContext'
import Icon from './Icon'
import { asset } from '../data/asset'

// The three models in the hero (left, centre, right). Images are cut-outs in /public/images/hero.
const MODELS = [
  { id: 'haya-cocoa', img: asset('/images/hero/cocoa.webp'), pos: 'left', depth: 18 },
  { id: 'haya-emerald', img: asset('/images/hero/emerald.webp'), pos: 'center', depth: 8 },
  { id: 'haya-black', img: asset('/images/hero/black.webp'), pos: 'right', depth: 18 },
].map((m) => ({ ...m, product: products.find((p) => p.id === m.id) }))

export default function Hero() {
  const { openProduct, setFilter } = useStore()
  const ref = useRef(null)

  // Models drift slightly with the mouse (flat movement only, so the photos stay sharp).
  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
    ref.current.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
  }
  const reset = () => {
    ref.current.style.setProperty('--mx', 0)
    ref.current.style.setProperty('--my', 0)
  }

  const shop = () => {
    setFilter('jilbab')
    scrollToId('shop')
  }

  return (
    <section id="home" className="hero" ref={ref} onPointerMove={onMove} onPointerLeave={reset}>
      <div className="hero-pattern" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-floor" aria-hidden="true" />

      <div className="trio">
        {MODELS.map((m, i) => (
          <button
            key={m.id}
            className={`trio-model ${m.pos}`}
            style={{ '--depth': m.depth, '--delay': `${0.15 + i * 0.15}s` }}
            onClick={() => openProduct(m.product)}
            aria-label={`View ${m.product.name} in ${m.product.color}`}
          >
            <img src={m.img} alt={`${m.product.name} in ${m.product.color}`} fetchPriority={i === 1 ? 'high' : 'auto'} />
            <span className="trio-tag">
              <i style={{ background: m.product.hex }} />
              {m.product.color} · {formatPrice(m.product.price)}
            </span>
          </button>
        ))}
      </div>

      <div className="trio-copy">
        <h1>
          <span className="trio-line" aria-hidden="true" />
          Abaya
          <span className="trio-line" aria-hidden="true" />
        </h1>
        <p className="trio-sub">Jilbab Collection</p>
        <div className="trio-cta">
          <button className="btn btn-primary" onClick={shop}>
            Shop Now <Icon name="arrow" size={18} />
          </button>
          <button className="btn trio-ghost" onClick={() => scrollToId('collections')}>
            Explore Styles
          </button>
        </div>
      </div>
    </section>
  )
}

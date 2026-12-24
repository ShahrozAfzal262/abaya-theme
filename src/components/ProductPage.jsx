import { useEffect, useState } from 'react'
import { DEFAULT_SIZE, SAMPLE_REVIEWS, SIZES, familyOf, formatPrice, products } from '../data/products'
import { FREE_SHIPPING_FROM, scrollToId, useStore } from '../context/StoreContext'
import Icon from './Icon'
import ProductCard from './ProductCard'
import Reveal from './Reveal'

// Abaya length to wearer height (barefoot). Edit if your own sizing differs.
const SIZE_GUIDE = {
  52: "4'11\" – 5'1\"",
  54: "5'1\" – 5'3\"",
  56: "5'3\" – 5'5\"",
  58: "5'5\" – 5'7\"",
  60: "5'7\" and above",
}

const Stars = ({ value, size = 14 }) => (
  <span className="stars" aria-label={`${value} out of 5 stars`}>
    {Array.from({ length: 5 }, (_, i) => (
      <Icon key={i} name="star" size={size} filled={i < Math.round(value)} />
    ))}
  </span>
)

export default function ProductPage({ product }) {
  const { addToCart, openCheckout, openProduct, closeProduct, wishlist, toggleWish, setFilter } = useStore()
  const [img, setImg] = useState(0)
  const [size, setSize] = useState(DEFAULT_SIZE)
  const [qty, setQty] = useState(1)
  const [guide, setGuide] = useState(false)
  const [added, setAdded] = useState(false)
  const [zoom, setZoom] = useState(null)
  const liked = wishlist.includes(product.id)
  const imgs = product.images
  const related = products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => (b.family === product.family) - (a.family === product.family))
    .slice(0, 4)

  useEffect(() => {
    const before = document.title
    document.title = `${product.name}, ${product.color} | Abaya`
    return () => {
      document.title = before
    }
  }, [product])

  useEffect(() => {
    if (!added) return
    const t = setTimeout(() => setAdded(false), 1800)
    return () => clearTimeout(t)
  }, [added])

  const step = (d) => setImg((i) => (i + d + imgs.length) % imgs.length)
  const add = () => {
    addToCart(product, size, qty)
    setAdded(true)
  }
  const buyNow = () => {
    addToCart(product, size, qty)
    openCheckout()
  }
  const toCollection = () => {
    setFilter(product.category)
    scrollToId('shop')
  }
  const onZoom = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    setZoom(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`)
  }

  return (
    <main className="pdp">
      <div className="container">
        <nav className="crumbs" aria-label="Breadcrumb">
          <button onClick={closeProduct}>Home</button>
          <Icon name="right" size={14} />
          <button onClick={() => scrollToId('shop')}>Shop</button>
          <Icon name="right" size={14} />
          <button onClick={toCollection}>{product.collection}</button>
          <Icon name="right" size={14} />
          <span aria-current="page">{product.color}</span>
        </nav>

        <div className="pdp-grid">
          <div className="pdp-gallery">
            {imgs.length > 1 && (
              <div className="pdp-thumbs">
                {imgs.map((src, i) => (
                  <button
                    key={src}
                    className={`thumb ${i === img ? 'active' : ''}`}
                    onClick={() => setImg(i)}
                    aria-label={`Photo ${i + 1}`}
                  >
                    <img src={src} alt="" />
                  </button>
                ))}
              </div>
            )}
            <div
              className={`pdp-main ${zoom ? 'zooming' : ''}`}
              onMouseMove={onZoom}
              onMouseLeave={() => setZoom(null)}
            >
              <img
                key={imgs[img]}
                src={imgs[img]}
                alt={`${product.name} in ${product.color}, photo ${img + 1}`}
                style={zoom ? { transformOrigin: zoom } : undefined}
              />
              {product.tag && <span className={`card-tag ${product.tag === 'Sale' ? 'sale' : ''}`}>{product.tag}</span>}
              {imgs.length > 1 && (
                <>
                  <button className="icon-btn g-prev" onClick={() => step(-1)} aria-label="Previous photo">
                    <Icon name="left" />
                  </button>
                  <button className="icon-btn g-next" onClick={() => step(1)} aria-label="Next photo">
                    <Icon name="right" />
                  </button>
                  <div className="g-dots">
                    {imgs.map((_, i) => (
                      <i key={i} className={i === img ? 'on' : ''} />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="pdp-info">
            <span className="eyebrow">{product.collection} Collection</span>
            <h1>{product.name}</h1>
            <p className="pdp-color">{product.color}</p>

            <div className="meta">
              <span className="rating">
                <Icon name="star" size={13} filled /> {product.rating}
              </span>
              <button className="link" onClick={() => document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth' })}>
                {product.reviews} reviews
              </button>
              <span className="sep" />
              <span className="in-stock">
                <Icon name="check" size={16} /> In stock
              </span>
            </div>

            <div className="price-lg">
              {formatPrice(product.price)}
              {product.oldPrice && (
                <>
                  <s>{formatPrice(product.oldPrice)}</s>
                  <span className="save">Save {Math.round((1 - product.price / product.oldPrice) * 100)}%</span>
                </>
              )}
            </div>
            <p className="pdp-desc">{product.description}</p>

            <div className="pdp-opt">
              <div className="opt-label">
                Colour <span>{product.color}</span>
              </div>
              <div className="swatches">
                {familyOf(product).map((p) => (
                  <button
                    key={p.id}
                    className={`swatch ${p.id === product.id ? 'active' : ''}`}
                    style={{ background: p.hex }}
                    onClick={() => openProduct(p)}
                    aria-label={p.color}
                    aria-pressed={p.id === product.id}
                    title={p.color}
                  />
                ))}
              </div>
            </div>

            <div className="pdp-opt">
              <div className="opt-label">
                Length <span>{size}" · fits {SIZE_GUIDE[size]}</span>
              </div>
              <div className="sizes">
                {SIZES.map((s) => (
                  <button key={s} className={`size ${s === size ? 'active' : ''}`} onClick={() => setSize(s)} aria-pressed={s === size}>
                    {s}"
                  </button>
                ))}
              </div>
              <button className="link guide-toggle" onClick={() => setGuide((g) => !g)} aria-expanded={guide}>
                <Icon name="tag" size={16} /> Size guide
                <Icon name="down" size={16} className={guide ? 'flip' : ''} />
              </button>
              {guide && (
                <table className="guide">
                  <thead>
                    <tr>
                      <th>Length</th>
                      <th>Your height</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SIZES.map((s) => (
                      <tr key={s} className={s === size ? 'on' : ''}>
                        <td>{s}"</td>
                        <td>{SIZE_GUIDE[s]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            <div className="pdp-buy">
              <div className="qty">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
                  <Icon name="minus" size={18} />
                </button>
                <span aria-live="polite">{qty}</span>
                <button onClick={() => setQty((q) => Math.min(10, q + 1))} aria-label="Increase quantity">
                  <Icon name="plus" size={18} />
                </button>
              </div>
              <button className={`btn btn-primary ${added ? 'done' : ''}`} onClick={add}>
                <Icon name={added ? 'check' : 'bag'} size={18} /> {added ? 'Added to Bag' : 'Add to Bag'}
              </button>
              <button
                className={`icon-btn pdp-heart ${liked ? 'on' : ''}`}
                onClick={() => toggleWish(product)}
                aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
                aria-pressed={liked}
              >
                <Icon name="heart" filled={liked} />
              </button>
            </div>
            <button className="btn btn-ghost btn-block" onClick={buyNow}>
              Buy Now · {formatPrice(product.price * qty)}
            </button>

            <ul className="perks">
              <li>
                <Icon name="truck" size={20} /> Free delivery over {formatPrice(FREE_SHIPPING_FROM)}
              </li>
              <li>
                <Icon name="cash" size={20} /> Cash on delivery
              </li>
              <li>
                <Icon name="refresh" size={20} /> 7-day length exchange
              </li>
            </ul>

            <div className="accordion">
              <details open>
                <summary>
                  Details &amp; Fabric <Icon name="down" size={18} />
                </summary>
                <ul>
                  {product.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </details>
              <details>
                <summary>
                  Delivery &amp; Returns <Icon name="down" size={18} />
                </summary>
                <ul className="plain">
                  <li><Icon name="truck" size={18} /> Dispatched within 48 hours. Delivery in 3–5 working days.</li>
                  <li><Icon name="refresh" size={18} /> Free length exchange within 7 days of delivery.</li>
                  <li><Icon name="cash" size={18} /> Cash on delivery available nationwide.</li>
                  <li><Icon name="whatsapp" size={18} /> Need help with sizing? Message us on WhatsApp.</li>
                </ul>
              </details>
            </div>
          </div>
        </div>

        <section id="reviews" className="pdp-reviews">
          <div className="rev-summary">
            <span className="eyebrow">Customer Ratings</span>
            <b>{product.rating}</b>
            <Stars value={product.rating} size={18} />
            <p>Based on {product.reviews} reviews</p>
          </div>
          <div className="rev-list">
            {SAMPLE_REVIEWS.map((r) => (
              <div className="review" key={r.name}>
                <div className="review-head">
                  <b>{r.name}</b>
                  <Stars value={r.stars} />
                </div>
                <p>{r.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="pdp-related">
          <div className="section-head">
            <div>
              <span className="eyebrow">Complete the look</span>
              <h2 className="title">
                You may also <em>like</em>
              </h2>
            </div>
          </div>
          <div className="grid">
            {related.map((p, i) => (
              <Reveal key={p.id} delay={i * 90}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </section>
      </div>

      {/* Phone only: keeps the price and Add to Bag in reach while scrolling. */}
      <div className="pdp-bar">
        <img src={imgs[0]} alt="" />
        <div>
          <b>{product.color}</b>
          <span>
            {formatPrice(product.price)} · {size}"
          </span>
        </div>
        <button className={`btn btn-primary ${added ? 'done' : ''}`} onClick={add}>
          <Icon name={added ? 'check' : 'bag'} size={18} /> {added ? 'Added' : 'Add to Bag'}
        </button>
      </div>
    </main>
  )
}

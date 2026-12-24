import { useState } from 'react'
import { DEFAULT_SIZE, SAMPLE_REVIEWS, SIZES, familyOf, formatPrice, products } from '../data/products'
import { useStore } from '../context/StoreContext'
import Icon from './Icon'
import Overlay from './Overlay'
import Tilt from './Tilt'

export default function ProductModal() {
  const { activeProduct, closeProduct } = useStore()
  if (!activeProduct) return null
  return (
    <Overlay onClose={closeProduct} className="product-modal" label={activeProduct.name}>
      {/* key resets the gallery, size and tab when switching products */}
      <ProductView key={activeProduct.id} product={activeProduct} />
    </Overlay>
  )
}

function ProductView({ product }) {
  const { addToCart, openCheckout, openProduct, closeProduct, wishlist, toggleWish, setCartOpen } = useStore()
  const [img, setImg] = useState(0)
  const [size, setSize] = useState(DEFAULT_SIZE)
  const [qty, setQty] = useState(1)
  const [tab, setTab] = useState('details')
  const liked = wishlist.includes(product.id)
  const imgs = product.images
  const similar = products.filter((p) => p.id !== product.id).sort((a, b) => (a.family === product.family) - (b.family === product.family))

  const step = (d) => setImg((i) => (i + d + imgs.length) % imgs.length)

  const add = () => {
    addToCart(product, size, qty)
    closeProduct()
    setCartOpen(true)
  }
  const buyNow = () => {
    addToCart(product, size, qty)
    openCheckout()
  }

  return (
    <>
      <div className="gallery">
        <Tilt className="gallery-main" max={6}>
          <img key={imgs[img]} src={imgs[img]} alt={`${product.name} in ${product.color}, photo ${img + 1}`} />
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
          <button
            className={`icon-btn g-heart ${liked ? 'on' : ''}`}
            onClick={() => toggleWish(product)}
            aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
            aria-pressed={liked}
          >
            <Icon name="heart" filled={liked} />
          </button>
        </Tilt>
        {imgs.length > 1 && (
          <div className="thumbs">
            {imgs.map((src, i) => (
              <button key={src} className={`thumb ${i === img ? 'active' : ''}`} onClick={() => setImg(i)} aria-label={`Photo ${i + 1}`}>
                <img src={src} alt="" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="info">
        <span className="eyebrow">{product.collection} Collection</span>
        <h2>
          {product.name}
          <small>{product.color}</small>
        </h2>
        <div className="meta">
          <span className="rating">
            <Icon name="star" size={13} filled /> {product.rating}
          </span>
          <span>({product.reviews} reviews)</span>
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

        <div className="opts">
          <div>
            <div className="opt-label">
              Length <span>{size}" inches</span>
            </div>
            <div className="sizes">
              {SIZES.map((s) => (
                <button key={s} className={`size ${s === size ? 'active' : ''}`} onClick={() => setSize(s)} aria-pressed={s === size}>
                  {s}"
                </button>
              ))}
            </div>
          </div>
          <div>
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
                  title={p.color}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="buy-row">
          <div className="qty">
            <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
              <Icon name="minus" size={18} />
            </button>
            <span aria-live="polite">{qty}</span>
            <button onClick={() => setQty((q) => Math.min(10, q + 1))} aria-label="Increase quantity">
              <Icon name="plus" size={18} />
            </button>
          </div>
          <button className="btn btn-primary" onClick={add}>
            <Icon name="bag" size={18} /> Add to Bag
          </button>
          <button className="btn btn-ghost" onClick={buyNow}>
            Buy Now
          </button>
        </div>

        <div className="tabs" role="tablist">
          {[
            ['details', 'Details'],
            ['support', 'Delivery & Returns'],
            ['ratings', 'Customer Ratings'],
          ].map(([id, label]) => (
            <button key={id} role="tab" aria-selected={tab === id} className={`chip ${tab === id ? 'active' : ''}`} onClick={() => setTab(id)}>
              {label}
            </button>
          ))}
        </div>
        <div className="tab-panel" key={tab}>
          {tab === 'details' && (
            <>
              <p>{product.description}</p>
              <ul>
                {product.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </>
          )}
          {tab === 'support' && (
            <ul className="plain">
              <li><Icon name="truck" size={18} /> Dispatched within 48 hours. Delivery in 3–5 working days.</li>
              <li><Icon name="refresh" size={18} /> Free length exchange within 7 days of delivery.</li>
              <li><Icon name="cash" size={18} /> Cash on delivery available nationwide.</li>
              <li><Icon name="whatsapp" size={18} /> Need help with sizing? Message us on WhatsApp.</li>
            </ul>
          )}
          {tab === 'ratings' && (
            <div className="reviews">
              {SAMPLE_REVIEWS.map((r) => (
                <div className="review" key={r.name}>
                  <div className="review-head">
                    <b>{r.name}</b>
                    <span className="stars" aria-label={`${r.stars} stars`}>
                      {Array.from({ length: 5 }, (_, i) => (
                        <Icon key={i} name="star" size={14} filled={i < r.stars} />
                      ))}
                    </span>
                  </div>
                  <p>{r.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="similar">
        <div className="similar-head">
          <h3>Similar Items</h3>
        </div>
        <div className="similar-row">
          {similar.slice(0, 5).map((p) => (
            <button key={p.id} className="mini" onClick={() => openProduct(p)}>
              <div className="mini-img">
                <img src={p.images[0]} alt="" loading="lazy" />
              </div>
              <b>{p.color}</b>
              <span>{formatPrice(p.price)}</span>
            </button>
          ))}
        </div>
      </div>
    </>
  )
}

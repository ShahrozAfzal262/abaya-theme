import { DEFAULT_SIZE, familyOf, formatPrice } from '../data/products'
import { useStore } from '../context/StoreContext'
import Icon from './Icon'
import Tilt from './Tilt'

export default function ProductCard({ product }) {
  const { openProduct, addToCart, wishlist, toggleWish } = useStore()
  const liked = wishlist.includes(product.id)
  const [main, alt] = product.images

  const stop = (fn) => (e) => {
    e.stopPropagation()
    fn()
  }

  return (
    <Tilt
      className="card"
      max={8}
      role="button"
      tabIndex={0}
      onClick={() => openProduct(product)}
      onKeyDown={(e) => e.key === 'Enter' && openProduct(product)}
      aria-label={`${product.name}, ${product.color}, ${formatPrice(product.price)}`}
    >
      <div className="card-media">
        {product.tag && <span className={`card-tag ${product.tag === 'Sale' ? 'sale' : ''}`}>{product.tag}</span>}
        <button
          className={`heart ${liked ? 'on' : ''}`}
          onClick={stop(() => toggleWish(product))}
          aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={liked}
        >
          <Icon name="heart" size={18} filled={liked} />
        </button>
        <img src={main} alt={`${product.name} in ${product.color}`} loading="lazy" />
        {alt && <img className="alt" src={alt} alt="" loading="lazy" />}
        <button className="quick-add" onClick={stop(() => addToCart(product, DEFAULT_SIZE))}>
          <Icon name="bag" size={18} /> Quick add · {DEFAULT_SIZE}"
        </button>
      </div>
      <div className="card-body">
        <h3>{product.name}</h3>
        <p className="card-sub">
          {product.color} · {product.collection} Collection
        </p>
        <div className="card-row">
          <span className="price">
            {formatPrice(product.price)}
            {product.oldPrice && <s>{formatPrice(product.oldPrice)}</s>}
          </span>
          <div className="dots">
            {familyOf(product).map((p) => (
              <button
                key={p.id}
                className={`dot ${p.id === product.id ? 'active' : ''}`}
                style={{ background: p.hex }}
                onClick={stop(() => openProduct(p))}
                aria-label={`View ${p.color}`}
                title={p.color}
              />
            ))}
          </div>
        </div>
      </div>
    </Tilt>
  )
}

import { useEffect, useState } from 'react'
import { formatPrice } from '../data/products'
import { FREE_SHIPPING_FROM, PROMO_CODES, scrollToId, useStore } from '../context/StoreContext'
import Icon from './Icon'

export default function CartDrawer() {
  const s = useStore()
  const { cartOpen, setCartOpen, lines, count, subtotal, discount, shipping, total, promo } = s
  const [promoOpen, setPromoOpen] = useState(false)
  const [code, setCode] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!cartOpen) return
    const onKey = (e) => e.key === 'Escape' && setCartOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [cartOpen, setCartOpen])

  const apply = (e) => {
    e.preventDefault()
    if (s.applyPromo(code)) {
      setError('')
      setCode('')
    } else setError('This code is not valid')
  }

  const toFree = Math.max(0, FREE_SHIPPING_FROM - (subtotal - discount))
  const progress = Math.min(100, ((subtotal - discount) / FREE_SHIPPING_FROM) * 100)

  return (
    <>
      <div className={`drawer-scrim ${cartOpen ? 'open' : ''}`} onClick={() => setCartOpen(false)} />
      <aside className={`drawer ${cartOpen ? 'open' : ''}`} aria-hidden={!cartOpen} aria-label="Shopping bag">
        <div className="drawer-head">
          <button className="icon-btn" onClick={() => setCartOpen(false)} aria-label="Close bag">
            <Icon name="left" />
          </button>
          <h3>
            Your Bag <span>({count})</span>
          </h3>
          <span className="icon-btn ghost" aria-hidden="true">
            <Icon name="bag" />
          </span>
        </div>

        {lines.length === 0 ? (
          <div className="drawer-empty">
            <div className="empty-bag">
              <Icon name="bag" size={44} />
            </div>
            <h4>Your bag is empty</h4>
            <p>Find a piece you love and it will wait for you here.</p>
            <button
              className="btn btn-primary"
              onClick={() => {
                setCartOpen(false)
                scrollToId('shop')
              }}
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="ship-bar">
              {toFree > 0 ? (
                <>
                  Add <b>{formatPrice(toFree)}</b> more for free delivery
                </>
              ) : (
                <>
                  <Icon name="truck" size={16} /> You’ve unlocked <b>free delivery</b>
                </>
              )}
              <div className="bar">
                <i style={{ width: `${progress}%` }} />
              </div>
            </div>

            <div className="drawer-body">
              {lines.map((l, i) => (
                <div className="bag-line" key={l.key} style={{ animationDelay: `${i * 60}ms` }}>
                  <button
                    className="bag-line-img"
                    onClick={() => {
                      setCartOpen(false)
                      s.openProduct(l.product)
                    }}
                    aria-label={`View ${l.product.name}`}
                  >
                    <img src={l.product.images[0]} alt="" />
                  </button>
                  <div className="bag-line-info">
                    <div className="bag-line-top">
                      <h4>{l.product.name}</h4>
                      <button className="trash" onClick={() => s.removeItem(l.key)} aria-label={`Remove ${l.product.name}`}>
                        <Icon name="trash" size={20} />
                      </button>
                    </div>
                    <div className="bag-line-meta">
                      Colour: {l.product.color} <i /> Length: {l.size}"
                    </div>
                    <div className="bag-line-bottom">
                      <b>{formatPrice(l.product.price * l.qty)}</b>
                      <div className="qty sm">
                        <button onClick={() => s.updateQty(l.key, l.qty - 1)} aria-label="Decrease quantity">
                          <Icon name="minus" size={16} />
                        </button>
                        <span>{l.qty}</span>
                        <button onClick={() => s.updateQty(l.key, l.qty + 1)} aria-label="Increase quantity">
                          <Icon name="plus" size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="drawer-foot">
              <div className={`acc ${promoOpen ? 'open' : ''}`}>
                <button className="acc-head" onClick={() => setPromoOpen((o) => !o)} aria-expanded={promoOpen}>
                  <Icon name="tag" /> Promo Code
                  {promo && <span className="applied">{promo} applied</span>}
                  <Icon name="down" className="chev" size={20} />
                </button>
                {promoOpen && (
                  <div className="acc-body">
                    {promo ? (
                      <div className="promo-chip">
                        <Icon name="check" size={16} /> {promo}: {PROMO_CODES[promo] * 100}% off
                        <button onClick={s.removePromo}>Remove</button>
                      </div>
                    ) : (
                      <form className="promo-form" onSubmit={apply}>
                        <input
                          value={code}
                          onChange={(e) => {
                            setCode(e.target.value)
                            setError('')
                          }}
                          placeholder="Try ABAYA30"
                          aria-label="Promo code"
                        />
                        <button className="btn btn-primary" disabled={!code.trim()}>
                          Apply
                        </button>
                      </form>
                    )}
                    {error && <small className="err-text">{error}</small>}
                  </div>
                )}
              </div>

              <div className="totals">
                <div>
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="disc">
                    <span>Discount ({promo})</span>
                    <span>− {formatPrice(discount)}</span>
                  </div>
                )}
                <div>
                  <span>Delivery</span>
                  <span>{shipping ? formatPrice(shipping) : 'Free'}</span>
                </div>
                <div className="grand">
                  <span>Total Amount</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
              <button className="btn btn-primary btn-block" onClick={s.openCheckout}>
                Proceed to Checkout <Icon name="arrow" size={18} />
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  )
}

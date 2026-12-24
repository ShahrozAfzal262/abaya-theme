import { useState } from 'react'
import { formatPrice } from '../data/products'
import { scrollToId, useStore } from '../context/StoreContext'
import Icon from './Icon'
import Overlay from './Overlay'

export default function Checkout() {
  const { checkoutOpen, setCheckoutOpen } = useStore()
  if (!checkoutOpen) return null
  return (
    <Overlay onClose={() => setCheckoutOpen(false)} className="checkout" label="Checkout">
      <CheckoutView />
    </Overlay>
  )
}

const FIELDS = [
  { name: 'name', label: 'Full name', placeholder: 'Your full name', autoComplete: 'name' },
  { name: 'phone', label: 'Phone number', placeholder: '03xx xxxxxxx', autoComplete: 'tel', type: 'tel' },
  { name: 'email', label: 'Email', placeholder: 'you@example.com', autoComplete: 'email', type: 'email', full: true },
  { name: 'city', label: 'City', placeholder: 'e.g. Lahore', autoComplete: 'address-level2' },
  { name: 'postal', label: 'Postal code (optional)', placeholder: '54000', autoComplete: 'postal-code', optional: true },
  { name: 'address', label: 'Delivery address', placeholder: 'House, street, area', autoComplete: 'street-address', full: true },
]

const PAYMENTS = [
  { id: 'cod', icon: 'cash', title: 'Cash on Delivery', text: 'Pay in cash when your order arrives.' },
  { id: 'bank', icon: 'bank', title: 'Bank Transfer', text: 'We’ll send our account details by SMS.' },
]

function validate(f) {
  const e = {}
  if (f.name.trim().length < 3) e.name = 'Please enter your full name'
  if (!/^[0-9+\-\s]{10,15}$/.test(f.phone.trim())) e.phone = 'Enter a valid phone number'
  if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) e.email = 'Enter a valid email'
  if (f.city.trim().length < 2) e.city = 'Enter your city'
  if (f.address.trim().length < 8) e.address = 'Enter your complete address'
  return e
}

function CheckoutView() {
  const { lines, subtotal, discount, shipping, total, promo, clearCart, setCheckoutOpen } = useStore()
  const [form, setForm] = useState({ name: '', phone: '', email: '', city: '', postal: '', address: '', notes: '' })
  const [pay, setPay] = useState('cod')
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [order, setOrder] = useState(null)

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const submit = (e) => {
    e.preventDefault()
    const er = validate(form)
    setErrors(er)
    if (Object.keys(er).length) return
    setStatus('placing')
    // Demo only: this is where you would send the order to your backend or email service.
    setTimeout(() => {
      setOrder({
        id: `HY-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
        total,
        name: form.name.trim().split(' ')[0],
        phone: form.phone,
        pay,
        items: lines.reduce((s, l) => s + l.qty, 0),
      })
      clearCart()
      setStatus('done')
    }, 1400)
  }

  if (status === 'done' && order) {
    return (
      <div className="success">
        <div className="check-circle">
          <Icon name="check" size={48} />
        </div>
        <h2>Thank you, {order.name}!</h2>
        <p className="lead">
          Your order <b>{order.id}</b> for {order.items} item{order.items > 1 ? 's' : ''} ({formatPrice(order.total)}) has been
          placed. We’ll confirm it on {order.phone} shortly
          {order.pay === 'bank' ? ' and send our bank details by SMS' : ''}.
        </p>
        <button
          className="btn btn-primary"
          onClick={() => {
            setCheckoutOpen(false)
            scrollToId('shop')
          }}
        >
          Continue Shopping
        </button>
      </div>
    )
  }

  if (!lines.length) {
    return (
      <div className="success">
        <h2>Your bag is empty</h2>
        <p className="lead">Add something you love before checking out.</p>
        <button className="btn btn-primary" onClick={() => setCheckoutOpen(false)}>
          Back to shop
        </button>
      </div>
    )
  }

  return (
    <>
      <form className="co-form" onSubmit={submit} noValidate>
        <span className="eyebrow">Checkout</span>
        <h2>Delivery details</h2>
        <div className="fields">
          {FIELDS.map((f) => (
            <label key={f.name} className={`field ${f.full ? 'full' : ''} ${errors[f.name] ? 'err' : ''}`}>
              {f.label}
              <input
                type={f.type ?? 'text'}
                value={form[f.name]}
                onChange={set(f.name)}
                placeholder={f.placeholder}
                autoComplete={f.autoComplete}
                aria-invalid={!!errors[f.name]}
              />
              {errors[f.name] && <small>{errors[f.name]}</small>}
            </label>
          ))}
          <label className="field full">
            Order notes (optional)
            <textarea rows={2} value={form.notes} onChange={set('notes')} placeholder="Anything we should know?" />
          </label>
        </div>

        <h3 className="co-sub">Payment method</h3>
        <div className="pay">
          {PAYMENTS.map((p) => (
            <label key={p.id} className={`pay-opt ${pay === p.id ? 'active' : ''}`}>
              <input type="radio" name="pay" value={p.id} checked={pay === p.id} onChange={() => setPay(p.id)} />
              <span className="pay-icon">
                <Icon name={p.icon} />
              </span>
              <span>
                <b>{p.title}</b>
                <small>{p.text}</small>
              </span>
              <span className="radio" />
            </label>
          ))}
        </div>

        <button className="btn btn-primary btn-block place" disabled={status === 'placing'}>
          {status === 'placing' ? (
            <>
              <span className="spinner" /> Placing order…
            </>
          ) : (
            <>Place Order · {formatPrice(total)}</>
          )}
        </button>
      </form>

      <aside className="co-summary">
        <h3>Order Summary</h3>
        <div className="co-lines">
          {lines.map((l) => (
            <div className="co-line" key={l.key}>
              <div className="co-img">
                <img src={l.product.images[0]} alt="" />
                <span>{l.qty}</span>
              </div>
              <div>
                <b>{l.product.name}</b>
                <small>
                  {l.product.color} · {l.size}"
                </small>
              </div>
              <b>{formatPrice(l.product.price * l.qty)}</b>
            </div>
          ))}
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
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
        </div>
        <p className="secure">
          <Icon name="shield" size={18} /> Your details are only used to deliver your order.
        </p>
      </aside>
    </>
  )
}

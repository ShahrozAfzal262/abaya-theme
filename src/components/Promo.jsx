import { useEffect, useState } from 'react'
import { scrollToId, useStore } from '../context/StoreContext'
import Icon from './Icon'
import Reveal from './Reveal'
import { asset } from '../data/asset'

const SALE_ENDS = new Date('2027-01-31T23:59:59')
const PROMO = 'ABAYA30'

const timeLeft = () => {
  const ms = Math.max(0, SALE_ENDS - Date.now())
  return {
    Days: Math.floor(ms / 864e5),
    Hours: Math.floor(ms / 36e5) % 24,
    Mins: Math.floor(ms / 6e4) % 60,
    Secs: Math.floor(ms / 1e3) % 60,
  }
}

export default function Promo() {
  const { setFilter, showToast } = useStore()
  const [left, setLeft] = useState(timeLeft)

  useEffect(() => {
    const t = setInterval(() => setLeft(timeLeft()), 1000)
    return () => clearInterval(t)
  }, [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROMO)
      showToast(`Code ${PROMO} copied. Use it in your bag`)
    } catch {
      showToast(`Use code ${PROMO} in your bag`)
    }
  }

  return (
    <section id="offers" className="section">
      <div className="container">
        <Reveal className="promo">
          <div className="promo-copy">
            <span className="promo-date">Dec 20 – Jan 31</span>
            <h2>
              Enjoy 30%
              <br />
              Discount
            </h2>
            <p className="lead">On every abaya and jilbab set in the store. Apply the code at checkout.</p>

            <div className="countdown">
              {Object.entries(left).map(([k, v]) => (
                <div className="cd" key={k}>
                  <b>{String(v).padStart(2, '0')}</b>
                  <span>{k}</span>
                </div>
              ))}
            </div>

            <div className="promo-actions">
              <button
                className="btn btn-blush"
                onClick={() => {
                  setFilter('all')
                  scrollToId('shop')
                }}
              >
                Start Shopping
              </button>
              <button className="code" onClick={copy} aria-label={`Copy promo code ${PROMO}`}>
                <Icon name="tag" size={18} />
                <b>{PROMO}</b>
                <span>Copy</span>
              </button>
            </div>
          </div>

          <div className="promo-visual">
            <div className="stack-img s1">
              <img src={asset('/images/rose/haya17.webp')} alt="Dusty rose butterfly abaya" loading="lazy" />
            </div>
            <div className="stack-img s2">
              <img src={asset('/images/emerald/haya29.webp')} alt="Emerald jilbab set" loading="lazy" />
            </div>
            <div className="promo-badge">
              <b>30%</b>
              <span>OFF</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

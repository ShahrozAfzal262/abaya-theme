import { useState } from 'react'
import { scrollToId, useStore } from '../context/StoreContext'
import Icon from './Icon'
import LogoMark from './LogoMark'

// Replace these with your real store details.
const CONTACT = {
  phone: '+92 300 0000000',
  email: 'hello@yourstore.com',
  address: 'Your store address, City',
}

const YEAR = new Date().getFullYear()

export default function Footer() {
  const { setFilter, showToast } = useStore()
  const [email, setEmail] = useState('')

  const shop = (filter) => (e) => {
    e.preventDefault()
    setFilter(filter)
    scrollToId('shop')
  }

  const subscribe = (e) => {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      showToast('Please enter a valid email')
      return
    }
    setEmail('')
    showToast('You’re subscribed. Welcome to Abaya!')
  }

  return (
    <footer id="contact" className="footer">
      <div className="container footer-grid">
        <div>
          <a href="#home" className="logo" onClick={(e) => { e.preventDefault(); scrollToId('home') }}>
            <LogoMark />
            ABAYA
          </a>
          <p className="footer-about">
            Modest wear made with care. Butterfly abayas and jilbab sets in soft satin, beaded by hand in small batches.
          </p>
          <div className="socials">
            <a href="#" aria-label="Instagram"><Icon name="instagram" size={20} /></a>
            <a href="#" aria-label="Facebook"><Icon name="facebook" size={20} /></a>
            <a href="#" aria-label="WhatsApp"><Icon name="whatsapp" size={20} /></a>
          </div>
        </div>

        <div>
          <h4>Shop</h4>
          <ul>
            <li><a href="#shop" onClick={shop('all')}>All Items</a></li>
            <li><a href="#shop" onClick={shop('new')}>New Arrivals</a></li>
            <li><a href="#shop" onClick={shop('butterfly')}>Butterfly Abayas</a></li>
            <li><a href="#shop" onClick={shop('jilbab')}>Jilbab Sets</a></li>
            <li><a href="#shop" onClick={shop('sale')}>On Sale</a></li>
          </ul>
        </div>

        <div>
          <h4>Contact</h4>
          <ul className="contact">
            <li><Icon name="phone" size={18} /> {CONTACT.phone}</li>
            <li><Icon name="mail" size={18} /> {CONTACT.email}</li>
            <li><Icon name="pin" size={18} /> {CONTACT.address}</li>
          </ul>
        </div>

        <div>
          <h4>Join the Abaya circle</h4>
          <p className="footer-about">New drops, restocks and members-only offers. No spam.</p>
          <form className="newsletter" onSubmit={subscribe}>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" aria-label="Email address" />
            <button className="btn btn-blush">Subscribe</button>
          </form>
        </div>
      </div>

      <div className="footer-big" aria-hidden="true">ABAYA</div>

      <div className="container footer-bottom">
        <span>© {YEAR} Abaya. All rights reserved.</span>
        <span>Cash on delivery · 7-day exchange · Nationwide delivery</span>
      </div>
    </footer>
  )
}

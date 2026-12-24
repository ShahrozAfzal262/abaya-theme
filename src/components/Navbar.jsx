import { useEffect, useRef, useState } from 'react'
import { scrollToId, useStore } from '../context/StoreContext'
import Icon from './Icon'
import LogoMark from './LogoMark'

const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'collections', label: 'Collections' },
  { id: 'shop', label: 'Shop' },
  { id: 'offers', label: 'Offers' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const { count, wishlist, setCartOpen, query, setQuery, setFilter, activeProduct } = useStore()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [active, setActive] = useState('home')
  const searchRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the link of the section currently on screen (none on a product page).
  const onProduct = !!activeProduct
  useEffect(() => {
    if (onProduct) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    LINKS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [onProduct])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const go = (e, id) => {
    e.preventDefault()
    setMenuOpen(false)
    scrollToId(id)
  }

  const toggleSearch = () => {
    if (searchOpen && query) {
      scrollToId('shop')
      return
    }
    setSearchOpen((o) => !o)
    setTimeout(() => searchRef.current?.focus(), 50)
  }

  const showWishlist = () => {
    setFilter('wishlist')
    scrollToId('shop')
  }

  const links = (
    <>
      {LINKS.map((l) => (
        <a key={l.id} href={`#${l.id}`} className={!onProduct && active === l.id ? 'active' : ''} onClick={(e) => go(e, l.id)}>
          {l.label}
        </a>
      ))}
    </>
  )

  return (
    <>
      <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-inner">
          <a href="#home" className="logo" onClick={(e) => go(e, 'home')}>
            <LogoMark />
            ABAYA
          </a>

          <nav className="nav-links" aria-label="Main">
            {links}
          </nav>

          <div className="nav-actions">
            <div className={`nav-search ${searchOpen ? 'open' : ''}`}>
              <button onClick={toggleSearch} aria-label="Search">
                <Icon name="search" />
              </button>
              <input
                ref={searchRef}
                value={query}
                placeholder="Search abayas, colours…"
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && scrollToId('shop')}
                tabIndex={searchOpen ? 0 : -1}
                aria-label="Search products"
              />
            </div>
            <button className="icon-btn hide-sm" onClick={showWishlist} aria-label={`Wishlist, ${wishlist.length} items`}>
              <Icon name="heart" />
              {wishlist.length > 0 && <span className="badge" key={wishlist.length}>{wishlist.length}</span>}
            </button>
            <button className="icon-btn" onClick={() => setCartOpen(true)} aria-label={`Bag, ${count} items`}>
              <Icon name="bag" />
              {count > 0 && <span className="badge" key={count}>{count}</span>}
            </button>
            <button className="icon-btn menu-btn" onClick={() => setMenuOpen(true)} aria-label="Open menu">
              <Icon name="menu" />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-scrim ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(false)} />
      <aside className={`mobile-menu ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}>
        <button className="icon-btn" onClick={() => setMenuOpen(false)} aria-label="Close menu">
          <Icon name="close" />
        </button>
        <nav>{links}</nav>
        <button
          className="btn btn-ghost"
          onClick={() => {
            setMenuOpen(false)
            showWishlist()
          }}
        >
          <Icon name="heart" /> Wishlist ({wishlist.length})
        </button>
      </aside>
    </>
  )
}

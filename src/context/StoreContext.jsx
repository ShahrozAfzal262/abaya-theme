import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { products } from '../data/products'

const StoreContext = createContext(null)

export const PROMO_CODES = { ABAYA30: 0.3, WELCOME10: 0.1 }
export const FREE_SHIPPING_FROM = 10000
export const SHIPPING_FEE = 250

const load = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
}

// Pages: home, all products at #/products, or one product at #/product/<id>.
// Hash routes keep every page working on GitHub Pages.
const PRODUCT_HASH = '#/product/'
const PRODUCTS_HASH = '#/products'
const parseRoute = () => {
  const hash = window.location.hash
  if (hash === PRODUCTS_HASH) return { page: 'products', id: null }
  const id = hash.startsWith(PRODUCT_HASH) ? hash.slice(PRODUCT_HASH.length) : null
  return products.some((p) => p.id === id) ? { page: 'product', id } : { page: 'home', id: null }
}
const offHome = () => parseRoute().page !== 'home'

// Where each list page was scrolled to when a product was opened, so Back returns to the same spot.
const savedScroll = { home: 0, products: 0 }
let pendingTarget = null // section to scroll to once the home page is back

const goHome = (target = null) => {
  pendingTarget = target
  history.pushState(null, '', window.location.pathname + window.location.search)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

export const scrollToId = (id) => {
  if (offHome()) return goHome(id)
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => load('haya-cart', []))
  const [wishlist, setWishlist] = useState(() => load('haya-wishlist', []))
  const [promo, setPromo] = useState(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [route, setRoute] = useState(parseRoute)
  const [toast, setToast] = useState(null)
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')

  useEffect(() => localStorage.setItem('haya-cart', JSON.stringify(cart)), [cart])
  useEffect(() => localStorage.setItem('haya-wishlist', JSON.stringify(wishlist)), [wishlist])

  useEffect(() => {
    const sync = () => setRoute(parseRoute())
    window.addEventListener('hashchange', sync)
    window.addEventListener('popstate', sync)
    return () => {
      window.removeEventListener('hashchange', sync)
      window.removeEventListener('popstate', sync)
    }
  }, [])

  // After a page change: product pages open at the top; list pages return to where they were,
  // or home jumps to the section that was asked for.
  const firstRoute = useRef(true)
  useEffect(() => {
    if (firstRoute.current) {
      firstRoute.current = false
      return
    }
    if (route.page === 'product') {
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }
    const target = pendingTarget
    pendingTarget = null
    requestAnimationFrame(() => {
      const el = target && document.getElementById(target)
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' })
      else window.scrollTo({ top: savedScroll[route.page] ?? 0, behavior: 'instant' })
    })
  }, [route.page, route.id])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2800)
    return () => clearTimeout(t)
  }, [toast])

  const showToast = useCallback((msg, action) => setToast({ msg, action, id: Date.now() }), [])

  const addToCart = useCallback(
    (product, size, qty = 1) => {
      const key = `${product.id}-${size}`
      setCart((c) => {
        const found = c.find((i) => i.key === key)
        if (found) return c.map((i) => (i.key === key ? { ...i, qty: Math.min(10, i.qty + qty) } : i))
        return [...c, { key, id: product.id, size, qty }]
      })
      showToast(`${product.name} · ${product.color} added to bag`, 'bag')
    },
    [showToast],
  )

  const updateQty = (key, qty) =>
    setCart((c) => (qty < 1 ? c.filter((i) => i.key !== key) : c.map((i) => (i.key === key ? { ...i, qty: Math.min(10, qty) } : i))))
  const removeItem = (key) => setCart((c) => c.filter((i) => i.key !== key))
  const clearCart = () => {
    setCart([])
    setPromo(null)
  }

  const toggleWish = (product) => {
    const on = wishlist.includes(product.id)
    setWishlist((w) => (on ? w.filter((x) => x !== product.id) : [...w, product.id]))
    showToast(on ? 'Removed from wishlist' : `${product.color} ${product.name} saved to wishlist`)
  }

  const applyPromo = (code) => {
    const c = code.trim().toUpperCase()
    if (!PROMO_CODES[c]) return false
    setPromo(c)
    return true
  }

  const lines = useMemo(
    () => cart.map((i) => ({ ...i, product: products.find((p) => p.id === i.id) })).filter((l) => l.product),
    [cart],
  )
  const count = lines.reduce((s, l) => s + l.qty, 0)
  const subtotal = lines.reduce((s, l) => s + l.qty * l.product.price, 0)
  const discount = promo ? Math.round(subtotal * PROMO_CODES[promo]) : 0
  const shipping = subtotal === 0 || subtotal - discount >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE
  const total = subtotal - discount + shipping

  const openCheckout = () => {
    setCartOpen(false)
    setCheckoutOpen(true)
  }

  const openProduct = (product) => {
    setCartOpen(false)
    setCheckoutOpen(false)
    const hash = PRODUCT_HASH + product.id
    const from = parseRoute().page
    if (from === 'product') {
      // Switching colour or picking a similar item: Back still returns to the list it came from.
      history.replaceState(null, '', hash)
      setRoute(parseRoute())
    } else {
      savedScroll[from] = window.scrollY
      window.location.hash = hash
    }
  }

  // The all-products page, always opened at the top (Back from a product keeps its place).
  const openProducts = (nextFilter) => {
    setCartOpen(false)
    if (nextFilter) setFilter(nextFilter)
    savedScroll.products = 0
    if (parseRoute().page === 'products') window.scrollTo({ top: 0, behavior: 'smooth' })
    else window.location.hash = PRODUCTS_HASH
  }

  const page = route.page
  const activeProduct = page === 'product' ? products.find((p) => p.id === route.id) : null

  const value = {
    lines, count, subtotal, discount, shipping, total, promo,
    addToCart, updateQty, removeItem, clearCart, applyPromo, removePromo: () => setPromo(null),
    wishlist, toggleWish,
    cartOpen, setCartOpen,
    checkoutOpen, setCheckoutOpen, openCheckout,
    page, activeProduct, openProduct, openProducts, closeProduct: () => goHome(),
    toast, showToast,
    filter, setFilter, query, setQuery,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export const useStore = () => useContext(StoreContext)

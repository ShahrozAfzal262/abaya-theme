import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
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

export const scrollToId = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => load('haya-cart', []))
  const [wishlist, setWishlist] = useState(() => load('haya-wishlist', []))
  const [promo, setPromo] = useState(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [activeProduct, setActiveProduct] = useState(null)
  const [toast, setToast] = useState(null)
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')

  useEffect(() => localStorage.setItem('haya-cart', JSON.stringify(cart)), [cart])
  useEffect(() => localStorage.setItem('haya-wishlist', JSON.stringify(wishlist)), [wishlist])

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
    setActiveProduct(null)
    setCheckoutOpen(true)
  }

  const value = {
    lines, count, subtotal, discount, shipping, total, promo,
    addToCart, updateQty, removeItem, clearCart, applyPromo, removePromo: () => setPromo(null),
    wishlist, toggleWish,
    cartOpen, setCartOpen,
    checkoutOpen, setCheckoutOpen, openCheckout,
    activeProduct, openProduct: setActiveProduct, closeProduct: () => setActiveProduct(null),
    toast, showToast,
    filter, setFilter, query, setQuery,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export const useStore = () => useContext(StoreContext)

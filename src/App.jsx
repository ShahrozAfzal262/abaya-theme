import { useEffect } from 'react'
import { StoreProvider, useStore } from './context/StoreContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Collections from './components/Collections'
import Shop from './components/Shop'
import Promo from './components/Promo'
import Features from './components/Features'
import Footer from './components/Footer'
import ProductPage from './components/ProductPage'
import ProductsPage from './components/ProductsPage'
import CartDrawer from './components/CartDrawer'
import Checkout from './components/Checkout'
import Toast from './components/Toast'

function Site() {
  const { cartOpen, checkoutOpen, activeProduct, page } = useStore()
  const locked = cartOpen || checkoutOpen

  // Stop the page behind a pop-up from scrolling.
  useEffect(() => {
    document.body.style.overflow = locked ? 'hidden' : ''
  }, [locked])

  return (
    <>
      <Navbar />
      {activeProduct ? (
        <ProductPage key={activeProduct.id} product={activeProduct} />
      ) : page === 'products' ? (
        <ProductsPage />
      ) : (
        <main>
          <Hero />
          <Collections />
          <Shop />
          <Promo />
          <Features />
        </main>
      )}
      <Footer />
      <CartDrawer />
      <Checkout />
      <Toast />
    </>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <Site />
    </StoreProvider>
  )
}

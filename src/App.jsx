import { useEffect } from 'react'
import { StoreProvider, useStore } from './context/StoreContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Collections from './components/Collections'
import Shop from './components/Shop'
import Promo from './components/Promo'
import Features from './components/Features'
import Footer from './components/Footer'
import ProductModal from './components/ProductModal'
import CartDrawer from './components/CartDrawer'
import Checkout from './components/Checkout'
import Toast from './components/Toast'

function Site() {
  const { cartOpen, checkoutOpen, activeProduct } = useStore()
  const locked = cartOpen || checkoutOpen || !!activeProduct

  // Stop the page behind a pop-up from scrolling.
  useEffect(() => {
    document.body.style.overflow = locked ? 'hidden' : ''
  }, [locked])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Collections />
        <Shop />
        <Promo />
        <Features />
      </main>
      <Footer />
      <ProductModal />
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

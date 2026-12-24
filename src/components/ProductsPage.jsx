import { useEffect, useState } from 'react'
import { FILTERS, products } from '../data/products'
import { useStore } from '../context/StoreContext'
import Icon from './Icon'
import ProductCard from './ProductCard'
import Reveal from './Reveal'

const SORTS = [
  { id: 'featured', label: 'Featured', fn: () => 0 },
  { id: 'price-asc', label: 'Price: low to high', fn: (a, b) => a.price - b.price },
  { id: 'price-desc', label: 'Price: high to low', fn: (a, b) => b.price - a.price },
  { id: 'rating', label: 'Top rated', fn: (a, b) => b.rating - a.rating },
  { id: 'name', label: 'Name A–Z', fn: (a, b) => `${a.name} ${a.color}`.localeCompare(`${b.name} ${b.color}`) },
]

// One swatch per colour, in catalogue order.
const COLOURS = [...new Map(products.map((p) => [p.color, p.hex])).entries()].map(([name, hex]) => ({ name, hex }))

// All products in one place: collection filters, colour, sort, and the navbar search.
export default function ProductsPage() {
  const { filter, setFilter, query, setQuery, wishlist, closeProduct } = useStore()
  const [sort, setSort] = useState('featured')
  const [colour, setColour] = useState(null)

  useEffect(() => {
    const before = document.title
    document.title = 'All Products | Abaya'
    return () => {
      document.title = before
    }
  }, [])

  const filters = [...FILTERS, { id: 'wishlist', label: 'Wishlist', test: (p) => wishlist.includes(p.id) }]
  const active = filters.find((f) => f.id === filter) ?? filters[0]
  const q = query.trim().toLowerCase()
  const shown = products
    .filter(active.test)
    .filter((p) => !colour || p.color === colour)
    .filter((p) => !q || `${p.name} ${p.color} ${p.collection} ${p.category}`.toLowerCase().includes(q))
    .sort(SORTS.find((s) => s.id === sort).fn)

  const reset = () => {
    setFilter('all')
    setColour(null)
    setQuery('')
    setSort('featured')
  }
  const filtered = active.id !== 'all' || colour || q

  return (
    <main className="plp">
      <div className="container">
        <nav className="crumbs" aria-label="Breadcrumb">
          <button onClick={closeProduct}>Home</button>
          <Icon name="right" size={14} />
          <span aria-current="page">Products</span>
        </nav>

        <header className="plp-head">
          <div>
            <span className="eyebrow">Shop</span>
            <h1 className="title">
              All <em>Products</em>
            </h1>
            <p className="plp-count" aria-live="polite">
              {shown.length} {shown.length === 1 ? 'piece' : 'pieces'}
              {active.id !== 'all' && ` in ${active.label}`}
              {colour && ` · ${colour}`}
              {q && ` · “${query}”`}
            </p>
          </div>
          <label className="plp-sort">
            <span>Sort by</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
            <Icon name="down" size={16} />
          </label>
        </header>

        <div className="plp-bar">
          <div className="chips" role="tablist" aria-label="Filter by collection">
            {filters.map((f) => (
              <button
                key={f.id}
                role="tab"
                aria-selected={f.id === active.id}
                className={`chip ${f.id === active.id ? 'active' : ''}`}
                onClick={() => setFilter(f.id)}
              >
                {f.id === 'wishlist' && <Icon name="heart" size={16} />}
                {f.label}
                <span className="n">{products.filter(f.test).length}</span>
              </button>
            ))}
          </div>
          <div className="plp-colours" role="group" aria-label="Filter by colour">
            {COLOURS.map((c) => (
              <button
                key={c.name}
                className={`swatch ${colour === c.name ? 'active' : ''}`}
                style={{ background: c.hex }}
                onClick={() => setColour((cur) => (cur === c.name ? null : c.name))}
                aria-pressed={colour === c.name}
                aria-label={c.name}
                title={c.name}
              />
            ))}
            {filtered && (
              <button className="link plp-clear" onClick={reset}>
                <Icon name="close" size={14} /> Clear all
              </button>
            )}
          </div>
        </div>

        {shown.length ? (
          <div className="grid">
            {shown.map((p, i) => (
              <Reveal key={`${active.id}-${colour}-${sort}-${p.id}`} delay={(i % 4) * 80}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="empty">
            <Icon name={active.id === 'wishlist' ? 'heart' : 'search'} size={40} />
            <h3>{active.id === 'wishlist' ? 'Your wishlist is empty' : 'No abayas found'}</h3>
            <p>{active.id === 'wishlist' ? 'Tap the heart on any piece to save it here.' : 'Try a different colour or filter.'}</p>
            <button className="btn btn-primary" onClick={reset}>
              View all products
            </button>
          </div>
        )}
      </div>
    </main>
  )
}

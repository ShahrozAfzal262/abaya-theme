import { FILTERS, products } from '../data/products'
import { useStore } from '../context/StoreContext'
import Icon from './Icon'
import ProductCard from './ProductCard'
import Reveal from './Reveal'

export default function Shop() {
  const { filter, setFilter, query, setQuery, wishlist } = useStore()

  const filters = [...FILTERS, { id: 'wishlist', label: 'Wishlist', test: (p) => wishlist.includes(p.id) }]
  const active = filters.find((f) => f.id === filter) ?? filters[0]
  const q = query.trim().toLowerCase()
  const shown = products
    .filter(active.test)
    .filter((p) => !q || `${p.name} ${p.color} ${p.collection} ${p.category}`.toLowerCase().includes(q))

  return (
    <section id="shop" className="section">
      <div className="container">
        <Reveal className="section-head">
          <div>
            <span className="eyebrow">Shop</span>
            <h2 className="title">
              Exclusive <em>Collection</em>
            </h2>
          </div>
          <div className="chips" role="tablist" aria-label="Filter products">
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
        </Reveal>

        {q && (
          <div className="search-note">
            Showing results for “{query}”
            <button onClick={() => setQuery('')}>
              <Icon name="close" size={16} /> Clear
            </button>
          </div>
        )}

        {shown.length ? (
          <div className="grid">
            {shown.map((p, i) => (
              <Reveal key={`${active.id}-${p.id}`} delay={(i % 4) * 90}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="empty">
            <Icon name={active.id === 'wishlist' ? 'heart' : 'search'} size={40} />
            <h3>{active.id === 'wishlist' ? 'Your wishlist is empty' : 'No abayas found'}</h3>
            <p>
              {active.id === 'wishlist'
                ? 'Tap the heart on any piece to save it here.'
                : 'Try a different word or filter.'}
            </p>
            <button
              className="btn btn-primary"
              onClick={() => {
                setFilter('all')
                setQuery('')
              }}
            >
              View all items
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

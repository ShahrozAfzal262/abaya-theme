import { products } from '../data/products'
import { scrollToId, useStore } from '../context/StoreContext'
import Icon from './Icon'
import Reveal from './Reveal'
import Tilt from './Tilt'
import { asset } from '../data/asset'

const COLLECTIONS = [
  {
    filter: 'butterfly',
    title: 'Noor Butterfly',
    text: 'Flowing satin capes with hand-beaded florals.',
    image: asset('/images/maroon/haya10.webp'),
  },
  {
    filter: 'jilbab',
    title: 'Haya Jilbab',
    text: 'Two-piece sets with tie-front cape khimar.',
    image: asset('/images/cocoa/haya24.webp'),
  },
]

export default function Collections() {
  const { setFilter } = useStore()

  const open = (filter) => {
    setFilter(filter)
    scrollToId('shop')
  }

  return (
    <section id="collections" className="section">
      <div className="container">
        <Reveal className="section-head">
          <div>
            <span className="eyebrow">Our Collections</span>
            <h2 className="title">
              Two silhouettes, <em>endless</em> grace
            </h2>
          </div>
          <p className="lead">Every piece is cut from soft, breathable satin and finished by hand in small batches.</p>
        </Reveal>

        <div className="coll-grid">
          {COLLECTIONS.map((c, i) => {
            const items = products.filter((p) => p.category === c.filter)
            return (
              <Reveal key={c.filter} delay={i * 150}>
                <Tilt as="button" className="coll-card" max={8} onClick={() => open(c.filter)}>
                  <img src={c.image} alt={c.title} loading="lazy" />
                  <div className="coll-body">
                    <span className="coll-count">{items.length} colours</span>
                    <h3>{c.title}</h3>
                    <p>{c.text}</p>
                    <div className="coll-foot">
                      <div className="dots">
                        {items.map((p) => (
                          <span key={p.id} className="dot" style={{ background: p.hex }} />
                        ))}
                      </div>
                      <span className="coll-link">
                        Shop now <Icon name="arrow" size={18} />
                      </span>
                    </div>
                  </div>
                </Tilt>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

import Icon from './Icon'
import Reveal from './Reveal'

const FEATURES = [
  { icon: 'truck', title: 'Free Delivery', text: 'Nationwide on orders over Rs. 10,000.' },
  { icon: 'refresh', title: '7-Day Exchange', text: 'Wrong length? Swap it, no questions asked.' },
  { icon: 'shield', title: 'Cash on Delivery', text: 'Pay when your order reaches your door.' },
  { icon: 'gift', title: 'Gift Packaging', text: 'Every order arrives in a keepsake box.' },
]

export default function Features() {
  return (
    <section className="section features-wrap">
      <div className="container features">
        {FEATURES.map((f, i) => (
          <Reveal key={f.title} className="feature" delay={i * 100}>
            <div className="feature-icon">
              <Icon name={f.icon} size={28} />
            </div>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

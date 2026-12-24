const WORDS = ['Free delivery over Rs. 10,000', 'Hand-beaded embroidery', 'Liquid satin', 'Easy 7-day exchange', 'Matching niqab included']

export default function Marquee() {
  const row = [...WORDS, ...WORDS]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map((w, i) => (
          <span key={i}>
            {w} <b>✦</b>
          </span>
        ))}
      </div>
    </div>
  )
}

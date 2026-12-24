import { useRef } from 'react'

// Wraps children in a card that tilts in 3D toward the mouse, with a soft light shine.
export default function Tilt({ children, className = '', max = 10, as: Tag = 'div', ...rest }) {
  const ref = useRef(null)

  const move = (e) => {
    if (e.pointerType !== 'mouse') return
    const el = ref.current
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    el.style.transform = `perspective(1000px) rotateX(${(0.5 - y) * max}deg) rotateY(${(x - 0.5) * max}deg) scale3d(1.02,1.02,1.02)`
    el.style.setProperty('--mx', `${x * 100}%`)
    el.style.setProperty('--my', `${y * 100}%`)
  }
  const leave = () => {
    ref.current.style.transform = ''
  }

  return (
    <Tag ref={ref} className={`tilt ${className}`} onPointerMove={move} onPointerLeave={leave} {...rest}>
      {children}
      <span className="tilt-shine" aria-hidden="true" />
    </Tag>
  )
}

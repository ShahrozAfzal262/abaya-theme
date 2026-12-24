// Brand mark: an "A" drawn as a pointed mihrab arch, with an eight-point star as its crossbar.
export default function LogoMark({ className = '' }) {
  return (
    <span className={`logo-mark ${className}`} aria-hidden="true">
      <svg viewBox="0 0 40 40" width="100%" height="100%">
        <path
          d="M10.5 31.5C12 22.5 15.2 14.4 20 7.5c4.8 6.9 8 15 9.5 24"
          fill="none"
          stroke="#fff"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M14.2 31.5c.9-4.6 2.2-8.4 4-11.4M25.8 31.5c-.9-4.6-2.2-8.4-4-11.4" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="1.1" strokeLinecap="round" />
        <g fill="#f2d39b" transform="translate(20 22.6)">
          <rect x="-3" y="-3" width="6" height="6" rx=".6" />
          <rect x="-3" y="-3" width="6" height="6" rx=".6" transform="rotate(45)" />
        </g>
        <circle cx="20" cy="22.6" r="1.3" fill="#0a5f5c" />
      </svg>
    </span>
  )
}

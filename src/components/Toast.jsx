import { useStore } from '../context/StoreContext'
import Icon from './Icon'

export default function Toast() {
  const { toast, setCartOpen } = useStore()
  if (!toast) return null
  return (
    <div className="toast" key={toast.id} role="status">
      <span className="toast-icon">
        <Icon name="check" size={16} />
      </span>
      <span>{toast.msg}</span>
      {toast.action === 'bag' && <button onClick={() => setCartOpen(true)}>View Bag</button>}
    </div>
  )
}

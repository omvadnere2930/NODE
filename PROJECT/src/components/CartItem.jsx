import { useCartStore } from '../stores/productStore'

export default function CartItem({ item, onRemove, onUpdateQuantity }) {
  return (
    <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1 }}>
        <div style={{ fontSize: '2rem' }}>{item.image}</div>
        <div>
          <h4>{item.name}</h4>
          <p className="text-sm" style={{ color: 'var(--secondary-color)' }}>
            ₹{item.price} each
          </p>
        </div>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border-color)', borderRadius: '0.375rem' }}>
          <button
            className="btn-secondary"
            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
            style={{ padding: '0.25rem 0.5rem', borderRadius: 0, border: 'none', backgroundColor: 'transparent', color: 'var(--secondary-color)' }}
          >
            −
          </button>
          <span style={{ padding: '0.25rem 1rem', minWidth: '3rem', textAlign: 'center' }}>
            {item.quantity}
          </span>
          <button
            className="btn-secondary"
            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
            style={{ padding: '0.25rem 0.5rem', borderRadius: 0, border: 'none', backgroundColor: 'transparent', color: 'var(--secondary-color)' }}
          >
            +
          </button>
        </div>
        
        <div style={{ minWidth: '100px', textAlign: 'right', fontWeight: '600' }}>
          ₹{item.price * item.quantity}
        </div>
        
        <button
          className="btn-danger"
          onClick={() => onRemove(item.id)}
          style={{ padding: '0.5rem 1rem' }}
        >
          Remove
        </button>
      </div>
    </div>
  )
}

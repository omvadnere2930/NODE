import { useCartStore } from '../stores/productStore'

export default function ProductCard({ product }) {
  const addToCart = useCartStore(state => state.addToCart)
  
  return (
    <div className="card">
      <div style={{ fontSize: '3rem', textAlign: 'center', marginBottom: '1rem' }}>
        {product.image}
      </div>
      <h3 className="mb-1">{product.name}</h3>
      <p className="text-sm" style={{ color: 'var(--secondary-color)', marginBottom: '1rem' }}>
        {product.description}
      </p>
      
      <div className="flex justify-between align-items-center mb-2">
        <span className="font-bold" style={{ fontSize: '1.25rem', color: 'var(--primary-color)' }}>
          ₹{product.price}
        </span>
        <span className="text-sm" style={{ color: 'var(--secondary-color)' }}>
          ⭐ {product.rating}
        </span>
      </div>
      
      <button
        className="btn-primary"
        onClick={() => addToCart(product)}
        style={{ width: '100%' }}
      >
        Add to Cart
      </button>
    </div>
  )
}

import { Link } from 'react-router-dom'
import { useCartStore } from '../stores/productStore'
import CartItem from '../components/CartItem'

export default function CartPage() {
  const cart = useCartStore(state => state.cart)
  const removeFromCart = useCartStore(state => state.removeFromCart)
  const updateQuantity = useCartStore(state => state.updateQuantity)
  const getTotalPrice = useCartStore(state => state.getTotalPrice)
  
  const totalPrice = getTotalPrice()
  const taxAmount = totalPrice * 0.1
  const shippingCost = cart.length > 0 ? 9.99 : 0
  const finalTotal = totalPrice + taxAmount + shippingCost
  
  if (cart.length === 0) {
    return (
      <div className="container">
        <h1 className="mb-2">Shopping Cart</h1>
        <div className="card text-center" style={{ padding: '3rem' }}>
          <p style={{ color: 'var(--secondary-color)', marginBottom: '1rem' }}>
            Your cart is empty
          </p>
          <Link to="/">
            <button className="btn-primary">Continue Shopping</button>
          </Link>
        </div>
      </div>
    )
  }
  
  return (
    <div className="container">
      <h1 className="mb-2">Shopping Cart</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem' }}>
        {/* Cart Items */}
        <div className="grid gap-1">
          {cart.map(item => (
            <CartItem
              key={item.id}
              item={item}
              onRemove={removeFromCart}
              onUpdateQuantity={updateQuantity}
            />
          ))}
        </div>
        
        {/* Summary */}
        <div className="card" style={{ height: 'fit-content', position: 'sticky', top: '80px' }}>
          <h3 className="mb-2">Order Summary</h3>
          
          <div className="mb-2" style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
            <div className="flex justify-between mb-1">
              <span>Subtotal:</span>
              <span>₹{totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-1">
              <span>Tax (10%):</span>
              <span>₹{taxAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping:</span>
              <span>₹{shippingCost.toFixed(2)}</span>
            </div>
          </div>
          
          <div className="flex justify-between mb-2" style={{ fontSize: '1.125rem', fontWeight: '600' }}>
            <span>Total:</span>
            <span style={{ color: 'var(--primary-color)' }}>₹{finalTotal.toFixed(2)}</span>
          </div>
          
          <Link to="/checkout" style={{ display: 'block' }}>
            <button className="btn-primary" style={{ width: '100%', marginBottom: '0.5rem' }}>
              Proceed to Checkout
            </button>
          </Link>
          
          <Link to="/">
            <button className="btn-secondary" style={{ width: '100%' }}>
              Continue Shopping
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}

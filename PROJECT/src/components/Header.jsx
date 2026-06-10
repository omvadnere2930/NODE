import { Link } from 'react-router-dom'
import { useCartStore } from '../stores/productStore'

export default function Header() {
  const cartCount = useCartStore(state => state.getCartCount())
  
  return (
    <header>
      <nav className="container flex justify-between align-items-center">
        <div>
          <Link to="/" className="font-bold text-lg">
            🛍️ EShop
          </Link>
        </div>
        <div className="flex gap-2">
          <Link to="/">Products</Link>
          <Link to="/cart">
            Cart {cartCount > 0 && <span className="badge badge-primary">{cartCount}</span>}
          </Link>
        </div>
      </nav>
    </header>
  )
}

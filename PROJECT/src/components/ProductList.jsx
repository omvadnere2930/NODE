import ProductCard from './ProductCard'
import { useProductStore } from '../stores/productStore'

export default function ProductList() {
  const filteredProducts = useProductStore(state => state.filteredProducts)
  
  if (filteredProducts.length === 0) {
    return (
      <div className="text-center" style={{ padding: '3rem', color: 'var(--secondary-color)' }}>
        <p style={{ fontSize: '1.125rem' }}>No products found</p>
      </div>
    )
  }
  
  return (
    <div className="grid grid-cols-3">
      {filteredProducts.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}

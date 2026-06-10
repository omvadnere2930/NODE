import { useEffect } from 'react'
import ProductFilters from '../components/ProductFilters'
import ProductList from '../components/ProductList'
import { useProductStore } from '../stores/productStore'

export default function ProductsPage() {
  const loadProducts = useProductStore((state) => state.loadProducts)

  useEffect(() => {
    loadProducts()
  }, [loadProducts])

  return (
    <div className="container">
      <h1 className="mb-2">Products</h1>
      <ProductFilters />
      <ProductList />
    </div>
  )
}

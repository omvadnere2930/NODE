import { useProductStore } from '../stores/productStore'

export default function ProductFilters() {
  const { filters, setFilters } = useProductStore()
  
  const categories = ['all', 'electronics', 'accessories']
  const sortOptions = [
    { value: 'name', label: 'Name (A-Z)' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Rating' }
  ]
  
  return (
    <div className="card mb-2">
      <h3 className="mb-2">Filters</h3>
      
      <div className="gap-2" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
        {/* Search */}
        <div>
          <label className="text-sm font-bold">Search</label>
          <input
            type="text"
            placeholder="Search products..."
            value={filters.search}
            onChange={(e) => setFilters({ search: e.target.value })}
            style={{ width: '100%', marginTop: '0.5rem' }}
          />
        </div>
        
        {/* Category */}
        <div>
          <label className="text-sm font-bold">Category</label>
          <select
            value={filters.category}
            onChange={(e) => setFilters({ category: e.target.value })}
            style={{ width: '100%', marginTop: '0.5rem' }}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        </div>
        
        {/* Sort */}
        <div>
          <label className="text-sm font-bold">Sort By</label>
          <select
            value={filters.sortBy}
            onChange={(e) => setFilters({ sortBy: e.target.value })}
            style={{ width: '100%', marginTop: '0.5rem' }}
          >
            {sortOptions.map(opt => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}

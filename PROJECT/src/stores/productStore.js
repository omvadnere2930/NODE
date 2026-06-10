import { create } from 'zustand'

// Merchant Configuration - Update with your personal UPI ID
export const MERCHANT_CONFIG = {
  upiId: 'merchant@upi', // ⬅️ APNA UPI ID YAHAN DALEIN - YOUR UPI ID HERE
  merchantName: 'EShop Store', // ⬅️ Aapka naam
  note: 'Payment for Order'
}

// Sample product data (Prices in INR)
const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 5999,
    category: 'electronics',
    rating: 4.5,
    image: '🎧',
    description: 'Premium wireless headphones with noise cancellation'
  },
  {
    id: 2,
    name: 'USB-C Cable',
    price: 999,
    category: 'accessories',
    rating: 4.2,
    image: '🔌',
    description: 'Durable and fast USB-C charging cable'
  },
  {
    id: 3,
    name: 'Laptop Stand',
    price: 2499,
    category: 'accessories',
    rating: 4.7,
    image: '🖥️',
    description: 'Adjustable aluminum laptop stand'
  },
  {
    id: 4,
    name: 'Mechanical Keyboard',
    price: 9299,
    category: 'electronics',
    rating: 4.8,
    image: '⌨️',
    description: 'RGB mechanical keyboard with customizable switches'
  },
  {
    id: 5,
    name: 'Mouse Pad',
    price: 1499,
    category: 'accessories',
    rating: 4.3,
    image: '🖱️',
    description: 'Extended gaming mouse pad with non-slip base'
  },
  {
    id: 6,
    name: 'USB Hub',
    price: 3599,
    category: 'electronics',
    rating: 4.4,
    image: '🔗',
    description: '7-port USB 3.0 hub with power adapter'
  },
  {
    id: 7,
    name: 'Monitor Light Bar',
    price: 4299,
    category: 'electronics',
    rating: 4.6,
    image: '💡',
    description: 'Auto-dimming monitor light bar for eye care'
  },
  {
    id: 8,
    name: 'Phone Stand',
    price: 1099,
    category: 'accessories',
    rating: 4.5,
    image: '📱',
    description: 'Adjustable phone stand for desk'
  }
]

// Cart store
export const useCartStore = create((set, get) => ({
  cart: JSON.parse(localStorage.getItem('cart')) || [],
  
  addToCart: (product) => {
    set((state) => {
      const existingItem = state.cart.find(item => item.id === product.id)
      let newCart
      
      if (existingItem) {
        newCart = state.cart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      } else {
        newCart = [...state.cart, { ...product, quantity: 1 }]
      }
      
      localStorage.setItem('cart', JSON.stringify(newCart))
      return { cart: newCart }
    })
  },
  
  removeFromCart: (productId) => {
    set((state) => {
      const newCart = state.cart.filter(item => item.id !== productId)
      localStorage.setItem('cart', JSON.stringify(newCart))
      return { cart: newCart }
    })
  },
  
  updateQuantity: (productId, quantity) => {
    set((state) => {
      let newCart
      if (quantity <= 0) {
        newCart = state.cart.filter(item => item.id !== productId)
      } else {
        newCart = state.cart.map(item =>
          item.id === productId
            ? { ...item, quantity }
            : item
        )
      }
      localStorage.setItem('cart', JSON.stringify(newCart))
      return { cart: newCart }
    })
  },
  
  clearCart: () => {
    localStorage.removeItem('cart')
    set({ cart: [] })
  },
  
  getTotalPrice: () => {
    const { cart } = get()
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0)
  },
  
  getCartCount: () => {
    const { cart } = get()
    return cart.reduce((count, item) => count + item.quantity, 0)
  }
}))

// Product store
export const useProductStore = create((set) => ({
  products: INITIAL_PRODUCTS,
  filteredProducts: INITIAL_PRODUCTS,
  filters: {
    category: 'all',
    search: '',
    sortBy: 'name'
  },
  
  setFilters: (newFilters) => {
    set((state) => {
      const updatedFilters = { ...state.filters, ...newFilters }
      const filtered = applyFilters(state.products, updatedFilters)
      return {
        filters: updatedFilters,
        filteredProducts: filtered
      }
    })
  },
  
  resetFilters: () => {
    set((state) => ({
      filters: {
        category: 'all',
        search: '',
        sortBy: 'name'
      },
      filteredProducts: state.products
    }))
  },

  loadProducts: async () => {
    try {
      const response = await fetch('/api/products')
      if (!response.ok) {
        throw new Error('Unable to load products')
      }

      const products = await response.json()
      set({
        products,
        filteredProducts: products
      })
    } catch (error) {
      console.error('Product load failed:', error)
    }
  }
}))

// Helper function to apply filters
function applyFilters(products, filters) {
  let result = [...products]
  
  // Category filter
  if (filters.category !== 'all') {
    result = result.filter(p => p.category === filters.category)
  }
  
  // Search filter
  if (filters.search) {
    const searchLower = filters.search.toLowerCase()
    result = result.filter(p =>
      p.name.toLowerCase().includes(searchLower) ||
      p.description.toLowerCase().includes(searchLower)
    )
  }
  
  // Sorting
  switch (filters.sortBy) {
    case 'price-low':
      result.sort((a, b) => a.price - b.price)
      break
    case 'price-high':
      result.sort((a, b) => b.price - a.price)
      break
    case 'rating':
      result.sort((a, b) => b.rating - a.rating)
      break
    case 'name':
    default:
      result.sort((a, b) => a.name.localeCompare(b.name))
      break
  }
  
  return result
}

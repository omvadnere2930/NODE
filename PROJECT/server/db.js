import mongoose from 'mongoose'
import Product from './models/Product.js'

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ecommerce'

export const SAMPLE_PRODUCTS = [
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

export default async function connectDB() {
  try {
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 10000
    })
    console.log('Connected to MongoDB')

    const productCount = await Product.countDocuments()
    if (productCount === 0) {
      await Product.insertMany(SAMPLE_PRODUCTS)
      console.log('Inserted sample products into the database')
    }
    isConnected = true
  } catch (error) {
    console.error('MongoDB connection error:', error)
    throw error
  }
}

let isConnected = false

export const isDbConnected = () => isConnected

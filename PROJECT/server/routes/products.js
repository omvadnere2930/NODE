import express from 'express'
import Product from '../models/Product.js'
import { SAMPLE_PRODUCTS, isDbConnected } from '../db.js'

const router = express.Router()
let inMemoryProducts = [...SAMPLE_PRODUCTS]

const getNextProductId = () => {
  const ids = inMemoryProducts.map(p => p.id)
  return ids.length ? Math.max(...ids) + 1 : 1
}

router.get('/', async (req, res) => {
  try {
    const { category, search, sortBy } = req.query
    const filter = {}

    if (category && category !== 'all') {
      filter.category = category
    }

    if (search) {
      const searchRegex = new RegExp(search, 'i')
      filter.$or = [
        { name: searchRegex },
        { description: searchRegex }
      ]
    }

    const sortOptions = {}
    switch (sortBy) {
      case 'price-low':
        sortOptions.price = 1
        break
      case 'price-high':
        sortOptions.price = -1
        break
      case 'rating':
        sortOptions.rating = -1
        break
      case 'name':
      default:
        sortOptions.name = 1
        break
    }

    if (!isDbConnected()) {
      const fallbackProducts = inMemoryProducts.filter((product) => {
        if (category && category !== 'all' && product.category !== category) {
          return false
        }
        if (search) {
          const searchLower = search.toLowerCase()
          return (
            product.name.toLowerCase().includes(searchLower) ||
            product.description.toLowerCase().includes(searchLower)
          )
        }
        return true
      })

      if (sortBy === 'price-low') {
        fallbackProducts.sort((a, b) => a.price - b.price)
      } else if (sortBy === 'price-high') {
        fallbackProducts.sort((a, b) => b.price - a.price)
      } else if (sortBy === 'rating') {
        fallbackProducts.sort((a, b) => b.rating - a.rating)
      } else {
        fallbackProducts.sort((a, b) => a.name.localeCompare(b.name))
      }

      return res.json(fallbackProducts)
    }

    const products = await Product.find(filter).sort(sortOptions)
    res.json(products)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Failed to fetch products' })
  }
})

router.post('/', async (req, res) => {
  const { name, price, category, rating, image, description } = req.body
  if (!name || price == null || !category || rating == null || !image || !description) {
    return res.status(400).json({ message: 'Missing required product information' })
  }

  const productPayload = {
    id: req.body.id || getNextProductId(),
    name,
    price,
    category,
    rating,
    image,
    description
  }

  if (!isDbConnected()) {
    inMemoryProducts.push(productPayload)
    return res.status(201).json(productPayload)
  }

  try {
    const product = await Product.create(productPayload)
    res.status(201).json(product)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Failed to create product' })
  }
})

router.put('/:id', async (req, res) => {
  const updates = req.body

  if (!isDbConnected()) {
    const productIndex = inMemoryProducts.findIndex(p => p.id === Number(req.params.id))
    if (productIndex === -1) {
      return res.status(404).json({ message: 'Product not found' })
    }
    inMemoryProducts[productIndex] = {
      ...inMemoryProducts[productIndex],
      ...updates,
      id: Number(req.params.id)
    }
    return res.json(inMemoryProducts[productIndex])
  }

  try {
    const product = await Product.findOneAndUpdate(
      { id: Number(req.params.id) },
      updates,
      { new: true }
    )
    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }
    res.json(product)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Failed to update product' })
  }
})

router.delete('/:id', async (req, res) => {
  if (!isDbConnected()) {
    const productIndex = inMemoryProducts.findIndex(p => p.id === Number(req.params.id))
    if (productIndex === -1) {
      return res.status(404).json({ message: 'Product not found' })
    }
    const deleted = inMemoryProducts.splice(productIndex, 1)[0]
    return res.json(deleted)
  }

  try {
    const product = await Product.findOneAndDelete({ id: Number(req.params.id) })
    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }
    res.json(product)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Failed to delete product' })
  }
})

router.get('/:id', async (req, res) => {
  try {
    if (!isDbConnected()) {
      const product = inMemoryProducts.find(p => p.id === Number(req.params.id))
      if (!product) {
        return res.status(404).json({ message: 'Product not found' })
      }
      return res.json(product)
    }

    const product = await Product.findOne({ id: Number(req.params.id) })
    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }
    res.json(product)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Failed to fetch product' })
  }
})

export default router

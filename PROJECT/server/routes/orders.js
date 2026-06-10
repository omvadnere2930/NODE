import express from 'express'
import Order from '../models/Order.js'
import { isDbConnected } from '../db.js'

const router = express.Router()
const inMemoryOrders = []

router.post('/', async (req, res) => {
  const orderData = req.body
  if (!orderData.orderId || !orderData.customerName || !orderData.total || !orderData.items?.length) {
    return res.status(400).json({ message: 'Missing required order information' })
  }

  if (!isDbConnected()) {
    const fallbackOrder = {
      ...orderData,
      createdAt: new Date(),
      updatedAt: new Date()
    }
    inMemoryOrders.push(fallbackOrder)
    return res.status(201).json(fallbackOrder)
  }

  try {
    const order = await Order.create({
      ...orderData,
      orderDate: new Date(orderData.orderDate),
      deliveryDate: new Date(orderData.deliveryDate)
    })
    res.status(201).json(order)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Failed to create order' })
  }
})

router.get('/', async (req, res) => {
  try {
    if (!isDbConnected()) {
      return res.json(inMemoryOrders)
    }
    const orders = await Order.find().sort({ createdAt: -1 })
    res.json(orders)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Failed to fetch orders' })
  }
})

router.put('/:id', async (req, res) => {
  const updates = req.body

  if (!isDbConnected()) {
    const orderIndex = inMemoryOrders.findIndex(order => order.orderId === req.params.id)
    if (orderIndex === -1) {
      return res.status(404).json({ message: 'Order not found' })
    }
    inMemoryOrders[orderIndex] = {
      ...inMemoryOrders[orderIndex],
      ...updates,
      orderId: req.params.id
    }
    return res.json(inMemoryOrders[orderIndex])
  }

  try {
    const order = await Order.findOneAndUpdate(
      { orderId: req.params.id },
      updates,
      { new: true }
    )
    if (!order) {
      return res.status(404).json({ message: 'Order not found' })
    }
    res.json(order)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Failed to update order' })
  }
})

router.delete('/:id', async (req, res) => {
  if (!isDbConnected()) {
    const orderIndex = inMemoryOrders.findIndex(order => order.orderId === req.params.id)
    if (orderIndex === -1) {
      return res.status(404).json({ message: 'Order not found' })
    }
    const deleted = inMemoryOrders.splice(orderIndex, 1)[0]
    return res.json(deleted)
  }

  try {
    const order = await Order.findOneAndDelete({ orderId: req.params.id })
    if (!order) {
      return res.status(404).json({ message: 'Order not found' })
    }
    res.json(order)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Failed to delete order' })
  }
})

router.get('/:id', async (req, res) => {
  try {
    if (!isDbConnected()) {
      const order = inMemoryOrders.find(order => order.orderId === req.params.id)
      if (!order) {
        return res.status(404).json({ message: 'Order not found' })
      }
      return res.json(order)
    }
    const order = await Order.findOne({ orderId: req.params.id })
    if (!order) {
      return res.status(404).json({ message: 'Order not found' })
    }
    res.json(order)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Failed to fetch order' })
  }
})

export default router

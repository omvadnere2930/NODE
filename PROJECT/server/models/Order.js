import mongoose from 'mongoose'

const orderItemSchema = new mongoose.Schema({
  id: Number,
  name: String,
  price: Number,
  category: String,
  quantity: Number,
  image: String
}, { _id: false })

const orderSchema = new mongoose.Schema({
  orderId: { type: String, required: true, unique: true },
  customerName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, default: 'N/A' },
  address: { type: String, required: true },
  city: { type: String, required: true },
  zipCode: { type: String, required: true },
  items: { type: [orderItemSchema], required: true },
  subtotal: { type: Number, required: true },
  tax: { type: Number, required: true },
  shipping: { type: Number, required: true },
  total: { type: Number, required: true },
  paymentMethod: { type: String, required: true },
  transactionRef: { type: String, required: true },
  status: { type: String, default: 'PENDING' },
  orderDate: { type: Date, required: true },
  deliveryDate: { type: Date, required: true }
}, { timestamps: true })

export default mongoose.models.Order || mongoose.model('Order', orderSchema)

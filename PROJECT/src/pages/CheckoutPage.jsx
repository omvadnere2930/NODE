import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCartStore, MERCHANT_CONFIG } from '../stores/productStore'
import QRCodeDisplay from '../components/QRCodeDisplay'
import QRCodeScanner from '../components/QRCodeScanner'
import BillDisplay from '../components/BillDisplay'
import { generateQRCodeData, processUPIPayment, generateTransactionId, parseUPIString } from '../utils/upiPayment'

export default function CheckoutPage() {
  const navigate = useNavigate()
  const cart = useCartStore(state => state.cart)
  const getTotalPrice = useCartStore(state => state.getTotalPrice)
  const clearCart = useCartStore(state => state.clearCart)
  
  const [paymentMethod, setPaymentMethod] = useState('upi') // 'upi', 'card', or 'cod'
  const [upiId, setUpiId] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [transactionId] = useState(generateTransactionId())
  const [orderData, setOrderData] = useState(null)
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  })
  
  const [orderPlaced, setOrderPlaced] = useState(false)
  
  const totalPrice = getTotalPrice()
  const taxAmount = totalPrice * 0.1
  const shippingCost = cart.length > 0 ? 9.99 : 0
  const finalTotal = totalPrice + taxAmount + shippingCost
  
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Validation
    if (!formData.firstName || !formData.lastName || !formData.email ||
        !formData.address || !formData.city || !formData.zipCode) {
      alert('Please fill in all shipping details')
      return
    }
    
    if (paymentMethod === 'upi' && !upiId) {
      alert('Please enter your UPI ID')
      return
    }
    
    if (paymentMethod === 'card' && (!formData.cardNumber || !formData.expiryDate || !formData.cvv)) {
      alert('Please fill in all card details')
      return
    }
    
    setIsProcessing(true)
    
    try {
      if (paymentMethod === 'upi') {
        // Process UPI payment
        await processUPIPayment(upiId, finalTotal, transactionId)
      }
      
      // Create order data for bill
      const orderId = `ORD_${Date.now()}`
      const orderDate = new Date().toLocaleDateString()
      const deliveryDate = new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString()
      
      const orderBody = {
        orderId,
        customerName: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        phone: formData.phone || 'N/A',
        address: formData.address,
        city: formData.city,
        zipCode: formData.zipCode,
        items: cart,
        subtotal: totalPrice,
        tax: taxAmount,
        shipping: shippingCost,
        total: finalTotal,
        paymentMethod,
        transactionRef: transactionId,
        status: paymentMethod === 'upi' ? 'PAID' : 'PENDING',
        orderDate,
        deliveryDate
      }
      
      const orderResponse = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(orderBody)
      })

      if (!orderResponse.ok) {
        throw new Error('Failed to save order')
      }

      const savedOrder = await orderResponse.json()
      setOrderData(savedOrder)
      setOrderPlaced(true)
      clearCart()
    } catch (error) {
      alert('Payment processing failed. Please try again.')
      setIsProcessing(false)
    }
  }
  
  const handleQRScan = (scannedData) => {
    // Parse the scanned UPI string
    const parsed = parseUPIString(scannedData)
    if (parsed && parsed.pa) {
      setUpiId(parsed.pa)
      alert('✅ UPI ID scanned successfully!')
    } else {
      alert('Invalid UPI QR code. Please try again.')
    }
  }
  
  if (orderPlaced) {
    return (
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>✅</div>
          <h1 className="mb-2">Order Confirmed!</h1>
          <p style={{ color: 'var(--secondary-color)', marginBottom: '1rem' }}>
            Thank you for your purchase. Your order details are below:
          </p>
        </div>
        {orderData && <BillDisplay orderData={orderData} />}
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <Link to="/">
            <button className="btn-primary">Back to Home</button>
          </Link>
        </div>
      </div>
    )
  }
  
  if (cart.length === 0) {
    return (
      <div className="container">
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
      <h1 className="mb-2">Checkout</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '2rem' }}>
        {/* Checkout Form */}
        <div>
          <form onSubmit={handleSubmit}>
            {/* Shipping Address */}
            <div className="card mb-2">
              <h3 className="mb-2">Shipping Address</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <label className="text-sm font-bold">First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    style={{ width: '100%', marginTop: '0.25rem' }}
                  />
                </div>
                <div>
                  <label className="text-sm font-bold">Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    style={{ width: '100%', marginTop: '0.25rem' }}
                  />
                </div>
              </div>
              
              <div style={{ marginBottom: '1rem' }}>
                <label className="text-sm font-bold">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  style={{ width: '100%', marginTop: '0.25rem' }}
                />
              </div>
              
              <div style={{ marginBottom: '1rem' }}>
                <label className="text-sm font-bold">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  style={{ width: '100%', marginTop: '0.25rem' }}
                />
              </div>
              
              <div style={{ marginBottom: '1rem' }}>
                <label className="text-sm font-bold">Address</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  style={{ width: '100%', marginTop: '0.25rem' }}
                />
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label className="text-sm font-bold">City</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    style={{ width: '100%', marginTop: '0.25rem' }}
                  />
                </div>
                <div>
                  <label className="text-sm font-bold">ZIP Code</label>
                  <input
                    type="text"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    style={{ width: '100%', marginTop: '0.25rem' }}
                  />
                </div>
              </div>
            </div>
            
            {/* Payment Information */}
            <div className="card mb-2">
              <h3 className="mb-2">💳 Payment Method</h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('upi')}
                  style={{
                    padding: '1rem',
                    border: paymentMethod === 'upi' ? '2px solid var(--primary-color)' : '1px solid var(--border-color)',
                    borderRadius: '0.5rem',
                    backgroundColor: paymentMethod === 'upi' ? 'rgba(37, 99, 235, 0.1)' : 'white',
                    cursor: 'pointer',
                    fontSize: '0.9rem'
                  }}
                >
                  📱 UPI/QR
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  style={{
                    padding: '1rem',
                    border: paymentMethod === 'card' ? '2px solid var(--primary-color)' : '1px solid var(--border-color)',
                    borderRadius: '0.5rem',
                    backgroundColor: paymentMethod === 'card' ? 'rgba(37, 99, 235, 0.1)' : 'white',
                    cursor: 'pointer',
                    fontSize: '0.9rem'
                  }}
                >
                  💳 Card
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('cod')}
                  style={{
                    padding: '1rem',
                    border: paymentMethod === 'cod' ? '2px solid var(--primary-color)' : '1px solid var(--border-color)',
                    borderRadius: '0.5rem',
                    backgroundColor: paymentMethod === 'cod' ? 'rgba(37, 99, 235, 0.1)' : 'white',
                    cursor: 'pointer',
                    fontSize: '0.9rem'
                  }}
                >
                  💵 COD
                </button>
              </div>
              
              {paymentMethod === 'upi' ? (
                <div>
                  <div style={{ marginBottom: '1rem' }}>
                    <label className="text-sm font-bold">UPI ID</label>
                    <input
                      type="text"
                      placeholder="yourname@upi"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      style={{ width: '100%', marginTop: '0.25rem' }}
                    />
                  </div>
                  <p className="text-sm" style={{ color: 'var(--secondary-color)', marginBottom: '1rem' }}>
                    Or scan the QR code below with your UPI app
                  </p>
                </div>
              ) : (
                <div>
                  <div style={{ marginBottom: '1rem' }}>
                    <label className="text-sm font-bold">Card Number</label>
                    <input
                      type="text"
                      name="cardNumber"
                      placeholder="1234 5678 9012 3456"
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                      maxLength="16"
                      style={{ width: '100%', marginTop: '0.25rem' }}
                    />
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                      <label className="text-sm font-bold">Expiry Date</label>
                      <input
                        type="text"
                        name="expiryDate"
                        placeholder="MM/YY"
                        value={formData.expiryDate}
                        onChange={handleInputChange}
                        maxLength="5"
                        style={{ width: '100%', marginTop: '0.25rem' }}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-bold">CVV</label>
                      <input
                        type="text"
                        name="cvv"
                        placeholder="123"
                        value={formData.cvv}
                        onChange={handleInputChange}
                        maxLength="4"
                        style={{ width: '100%', marginTop: '0.25rem' }}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <div style={{ display: 'flex', gap: '1rem' }}>
              <Link to="/cart" style={{ flex: 1 }}>
                <button type="button" className="btn-secondary" style={{ width: '100%' }} disabled={isProcessing}>
                  Back to Cart
                </button>
              </Link>
              <button type="submit" className="btn-primary" style={{ flex: 1 }} disabled={isProcessing}>
                {isProcessing ? '⏳ Processing...' : '✅ Place Order'}
              </button>
            </div>
          </form>
        </div>
        
        {/* Order Summary & QR Code */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {paymentMethod === 'upi' && (
            <>
              <QRCodeDisplay 
                data={generateQRCodeData(finalTotal, transactionId)} 
                amount={finalTotal}
                transactionId={transactionId}
              />
              {!upiId && <QRCodeScanner onScan={handleQRScan} />}
            </>
          )}
          
          <div className="card" style={{ height: 'fit-content' }}>
            <h3 className="mb-2">Order Summary</h3>
            
            <div style={{ maxHeight: '300px', overflowY: 'auto', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
              {cart.map(item => (
                <div key={item.id} className="flex justify-between mb-1" style={{ fontSize: '0.875rem' }}>
                  <span>{item.name} x{item.quantity}</span>
                  <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            
            <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '1rem' }}>
              <div className="flex justify-between mb-1" style={{ fontSize: '0.875rem' }}>
                <span>Subtotal:</span>
                <span>₹{totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-1" style={{ fontSize: '0.875rem' }}>
                <span>Tax (10%):</span>
                <span>₹{taxAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between" style={{ fontSize: '0.875rem' }}>
                <span>Shipping:</span>
                <span>₹{shippingCost.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="flex justify-between" style={{ fontSize: '1.125rem', fontWeight: '600' }}>
              <span>Total:</span>
              <span style={{ color: 'var(--primary-color)' }}>
                ₹{finalTotal.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

import { downloadBill } from '../utils/billGenerator'

export default function BillDisplay({ orderData }) {
  const {
    orderId,
    customerName,
    email,
    phone,
    address,
    city,
    zipCode,
    items,
    subtotal,
    tax,
    shipping,
    total,
    paymentMethod,
    orderDate,
    deliveryDate
  } = orderData

  return (
    <div className="card" style={{ maxWidth: '600px', margin: '2rem auto' }}>
      {/* Header */}
      <div className="text-center mb-2" style={{ borderBottom: '2px solid var(--primary-color)', paddingBottom: '1rem' }}>
        <h2 style={{ color: 'var(--primary-color)', marginBottom: '0.5rem' }}>📄 INVOICE</h2>
        <p style={{ color: 'var(--secondary-color)', marginBottom: '0' }}>EShop Store</p>
      </div>

      {/* Order Details */}
      <div style={{ marginBottom: '1.5rem' }}>
        <h4 style={{ color: 'var(--primary-color)', marginBottom: '0.5rem' }}>Order Details</h4>
        <div className="flex justify-between mb-1" style={{ fontSize: '0.875rem' }}>
          <span>Order ID:</span>
          <span className="font-bold">{orderId}</span>
        </div>
        <div className="flex justify-between mb-1" style={{ fontSize: '0.875rem' }}>
          <span>Order Date:</span>
          <span>{orderDate}</span>
        </div>
        <div className="flex justify-between" style={{ fontSize: '0.875rem' }}>
          <span>Estimated Delivery:</span>
          <span>{deliveryDate}</span>
        </div>
      </div>

      {/* Billing Address */}
      <div style={{ marginBottom: '1.5rem', padding: '1rem', backgroundColor: 'var(--light-bg)', borderRadius: '0.375rem' }}>
        <h4 style={{ color: 'var(--primary-color)', marginBottom: '0.5rem' }}>Billing Address</h4>
        <p style={{ margin: '0.25rem 0', fontSize: '0.875rem' }} className="font-bold">{customerName}</p>
        <p style={{ margin: '0.25rem 0', fontSize: '0.875rem' }}>{email}</p>
        <p style={{ margin: '0.25rem 0', fontSize: '0.875rem' }}>{phone}</p>
        <p style={{ margin: '0.25rem 0', fontSize: '0.875rem' }}>
          {address}, {city} - {zipCode}
        </p>
      </div>

      {/* Items */}
      <div style={{ marginBottom: '1.5rem' }}>
        <h4 style={{ color: 'var(--primary-color)', marginBottom: '0.75rem' }}>Items Ordered</h4>
        <div style={{ borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
          {items.map((item, index) => (
            <div key={index} className="flex justify-between" style={{ 
              padding: '0.75rem 0',
              borderBottom: index < items.length - 1 ? '1px solid var(--border-color)' : 'none',
              fontSize: '0.875rem'
            }}>
              <div>
                <p className="font-bold">{item.name}</p>
                <p style={{ color: 'var(--secondary-color)', fontSize: '0.75rem' }}>
                  Qty: {item.quantity} x ₹{item.price}
                </p>
              </div>
              <span className="font-bold">₹{(item.price * item.quantity).toFixed(0)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div style={{ marginBottom: '1.5rem', padding: '1rem', backgroundColor: 'var(--light-bg)', borderRadius: '0.375rem' }}>
        <div className="flex justify-between mb-1" style={{ fontSize: '0.875rem' }}>
          <span>Subtotal:</span>
          <span>₹{subtotal.toFixed(0)}</span>
        </div>
        <div className="flex justify-between mb-1" style={{ fontSize: '0.875rem' }}>
          <span>Tax (10%):</span>
          <span>₹{tax.toFixed(0)}</span>
        </div>
        <div className="flex justify-between mb-1" style={{ fontSize: '0.875rem' }}>
          <span>Shipping:</span>
          <span>₹{shipping.toFixed(0)}</span>
        </div>
        <div style={{ borderTop: '1px solid var(--border-color)', marginTop: '0.75rem', paddingTop: '0.75rem' }}>
          <div className="flex justify-between" style={{ fontSize: '1rem', fontWeight: '600', color: 'var(--primary-color)' }}>
            <span>Total Amount:</span>
            <span>₹{total.toFixed(0)}</span>
          </div>
        </div>
      </div>

      {/* Payment Method */}
      <div style={{ marginBottom: '1.5rem', padding: '1rem', border: '2px solid var(--border-color)', borderRadius: '0.375rem' }}>
        <h4 style={{ color: 'var(--primary-color)', marginBottom: '0.5rem', margin: '0 0 0.5rem 0' }}>Payment Method</h4>
        <p className="font-bold" style={{ marginBottom: '0.5rem' }}>
          {paymentMethod === 'cod' ? '💵 Cash on Delivery' : paymentMethod === 'upi' ? '📱 UPI Payment' : '💳 Card Payment'}
        </p>
        {paymentMethod === 'cod' && (
          <p style={{ fontSize: '0.875rem', color: 'var(--success-color)', margin: '0.5rem 0 0 0' }}>
            ✓ Payment will be collected at the time of delivery
          </p>
        )}
        {paymentMethod === 'upi' && (
          <p style={{ fontSize: '0.875rem', color: 'var(--secondary-color)', margin: '0.5rem 0 0 0' }}>
            ✓ Payment completed via UPI
          </p>
        )}
      </div>

      {/* Download Button */}
      <button
        onClick={() => downloadBill(orderData)}
        className="btn-primary"
        style={{ width: '100%', marginBottom: '1rem' }}
      >
        📥 Download Invoice (PDF)
      </button>

      {/* Footer */}
      <div style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--secondary-color)', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
        <p>Thank you for your purchase! We appreciate your business.</p>
        <p style={{ margin: '0.25rem 0' }}>For support, visit our website or contact us.</p>
      </div>
    </div>
  )
}

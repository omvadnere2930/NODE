import jsPDF from 'jspdf'

/**
 * Generate PDF Bill/Invoice
 */
export const generateBillPDF = (orderData) => {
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

  const doc = new jsPDF()
  const pageWidth = doc.internal.pageSize.getWidth()
  const pageHeight = doc.internal.pageSize.getHeight()
  let yPosition = 20

  // Header
  doc.setFontSize(24)
  doc.setTextColor(37, 99, 235) // Primary color
  doc.text('📄 INVOICE', 20, yPosition)

  // Company Info
  yPosition += 15
  doc.setFontSize(10)
  doc.setTextColor(0, 0, 0)
  doc.text('EShop Store', 20, yPosition)
  yPosition += 5
  doc.text('Online Shopping Platform', 20, yPosition)
  yPosition += 5
  doc.text('India', 20, yPosition)

  // Order Info
  yPosition += 12
  doc.setFontSize(11)
  doc.setTextColor(37, 99, 235)
  doc.text('Order Details', 20, yPosition)

  yPosition += 8
  doc.setFontSize(10)
  doc.setTextColor(0, 0, 0)
  doc.text(`Order ID: ${orderId}`, 20, yPosition)
  yPosition += 5
  doc.text(`Order Date: ${orderDate}`, 20, yPosition)
  yPosition += 5
  doc.text(`Delivery Date: ${deliveryDate}`, 20, yPosition)

  // Bill To
  yPosition += 12
  doc.setFontSize(11)
  doc.setTextColor(37, 99, 235)
  doc.text('Bill To', 20, yPosition)

  yPosition += 8
  doc.setFontSize(10)
  doc.setTextColor(0, 0, 0)
  doc.text(customerName, 20, yPosition)
  yPosition += 5
  doc.text(`Email: ${email}`, 20, yPosition)
  yPosition += 5
  doc.text(`Phone: ${phone}`, 20, yPosition)
  yPosition += 5
  doc.text(`Address: ${address}, ${city} - ${zipCode}`, 20, yPosition)

  // Items Table
  yPosition += 15
  doc.setFontSize(11)
  doc.setTextColor(37, 99, 235)
  doc.text('Items Ordered', 20, yPosition)

  yPosition += 8
  doc.setFillColor(37, 99, 235)
  doc.setTextColor(255, 255, 255)
  doc.rect(20, yPosition - 4, pageWidth - 40, 6, 'F')
  doc.text('Product', 25, yPosition)
  doc.text('Qty', 90, yPosition)
  doc.text('Price', 110, yPosition)
  doc.text('Total', 135, yPosition)

  yPosition += 10
  doc.setTextColor(0, 0, 0)
  
  items.forEach((item) => {
    doc.text(item.name.substring(0, 40), 25, yPosition)
    doc.text(item.quantity.toString(), 95, yPosition)
    doc.text(`₹${item.price}`, 115, yPosition)
    doc.text(`₹${(item.price * item.quantity).toFixed(0)}`, 140, yPosition)
    yPosition += 6
  })

  // Summary
  yPosition += 8
  doc.setDrawColor(0, 0, 0)
  doc.line(20, yPosition, pageWidth - 20, yPosition)

  yPosition += 8
  doc.setFontSize(10)
  doc.text('Subtotal:', 110, yPosition)
  doc.text(`₹${subtotal.toFixed(0)}`, 140, yPosition)
  
  yPosition += 6
  doc.text('Tax (10%):', 110, yPosition)
  doc.text(`₹${tax.toFixed(0)}`, 140, yPosition)
  
  yPosition += 6
  doc.text('Shipping:', 110, yPosition)
  doc.text(`₹${shipping.toFixed(0)}`, 140, yPosition)

  yPosition += 8
  doc.setDrawColor(0, 0, 0)
  doc.line(20, yPosition, pageWidth - 20, yPosition)

  yPosition += 8
  doc.setFontSize(12)
  doc.setTextColor(37, 99, 235)
  doc.text('Total Amount:', 110, yPosition)
  doc.text(`₹${total.toFixed(0)}`, 140, yPosition)

  // Payment Method
  yPosition += 15
  doc.setFontSize(11)
  doc.setTextColor(0, 0, 0)
  doc.text(`Payment Method: ${paymentMethod.toUpperCase()}`, 20, yPosition)

  if (paymentMethod === 'cod') {
    yPosition += 6
    doc.setFontSize(9)
    doc.setTextColor(100, 100, 100)
    doc.text('✓ Payment to be collected at delivery', 20, yPosition)
  }

  // Footer
  yPosition = pageHeight - 20
  doc.setFontSize(9)
  doc.setTextColor(150, 150, 150)
  doc.text('Thank you for your purchase! Visit us again.', pageWidth / 2, yPosition, { align: 'center' })
  yPosition += 5
  doc.text(`Generated on: ${new Date().toLocaleString()}`, pageWidth / 2, yPosition, { align: 'center' })

  return doc
}

/**
 * Download PDF Bill
 */
export const downloadBill = (orderData) => {
  const doc = generateBillPDF(orderData)
  doc.save(`Invoice_${orderData.orderId}.pdf`)
}

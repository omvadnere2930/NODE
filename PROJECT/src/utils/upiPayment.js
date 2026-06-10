// UPI Payment Module
// Generates UPI strings and handles UPI payment processing

import { MERCHANT_CONFIG } from '../stores/productStore'

/**
 * Generate UPI String for payment
 * Format: upi://pay?pa=UPI_ID&pn=NAME&am=AMOUNT&tn=TRANSACTION_NOTE&tr=REFERENCE_ID
 */
export const generateUPIString = (amount, transactionId) => {
  const upiString = `upi://pay?pa=${MERCHANT_CONFIG.upiId}&pn=${MERCHANT_CONFIG.merchantName}&am=${amount}&tn=${MERCHANT_CONFIG.note}%20${transactionId}&tr=${transactionId}`
  return upiString
}

/**
 * Generate QR Code Data for UPI payment
 */
export const generateQRCodeData = (amount, transactionId) => {
  return generateUPIString(amount, transactionId)
}

/**
 * Process UPI Payment (Mocked)
 * In real scenario, this would connect to actual payment gateway
 */
export const processUPIPayment = async (upiId, amount, transactionId) => {
  return new Promise((resolve) => {
    // Simulate payment processing delay
    setTimeout(() => {
      // Mock transaction response
      const transactionRef = `TXN_${Date.now()}_${Math.random().toString(36).substr(2, 9).toUpperCase()}`
      resolve({
        success: true,
        transactionId: transactionRef,
        amount: amount,
        upiId: upiId,
        timestamp: new Date().toISOString(),
        status: 'SUCCESS'
      })
    }, 2000)
  })
}

/**
 * Parse UPI String from QR Code
 */
export const parseUPIString = (upiString) => {
  try {
    const url = new URL(upiString)
    return {
      pa: url.searchParams.get('pa'), // UPI ID
      pn: url.searchParams.get('pn'), // Payee Name
      am: url.searchParams.get('am'), // Amount
      tn: url.searchParams.get('tn'), // Transaction Note
      tr: url.searchParams.get('tr')  // Reference
    }
  } catch (e) {
    return null
  }
}

/**
 * Generate Transaction Reference ID
 */
export const generateTransactionId = () => {
  return `ORD_${Date.now()}_${Math.random().toString(36).substr(2, 9).toUpperCase()}`
}

/**
 * Format UPI ID for display
 */
export const formatUPIId = (upiId) => {
  if (!upiId) return ''
  const [user, provider] = upiId.split('@')
  return `${user.substring(0, 3)}***@${provider}`
}

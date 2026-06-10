import { useEffect, useRef } from 'react'
import QRCode from 'qrcode'
import { MERCHANT_CONFIG } from '../stores/productStore'

export default function QRCodeDisplay({ data, amount, transactionId }) {
  const canvasRef = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => {
    if (canvasRef.current && data) {
      QRCode.toCanvas(
        canvasRef.current,
        data,
        {
          errorCorrectionLevel: 'H',
          type: 'image/png',
          quality: 0.95,
          margin: 2,
          width: 250,
          color: {
            dark: '#000',
            light: '#FFF'
          }
        },
        (error) => {
          if (error) console.error('QR Code generation error:', error)
          else {
            // Add logo overlay after QR code is generated
            addLogoToQRCode()
          }
        }
      )
    }
  }, [data])

  const addLogoToQRCode = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const canvasWidth = canvas.width
    const canvasHeight = canvas.height
    
    // Create a circular background for the logo
    const logoSize = canvasWidth * 0.28
    const x = (canvasWidth - logoSize) / 2
    const y = (canvasHeight - logoSize) / 2

    // White background circle
    ctx.fillStyle = '#FFFFFF'
    ctx.beginPath()
    ctx.arc(canvasWidth / 2, canvasHeight / 2, logoSize / 2 + 8, 0, 2 * Math.PI)
    ctx.fill()

    // Draw border circle
    ctx.strokeStyle = '#E0E0E0'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.arc(canvasWidth / 2, canvasHeight / 2, logoSize / 2 + 8, 0, 2 * Math.PI)
    ctx.stroke()

    // Draw Google Pay colors (4 sections)
    const colors = ['#4285F4', '#EA4335', '#FBBC04', '#34A853'] // Google colors: Blue, Red, Yellow, Green
    const center = canvasWidth / 2
    const radius = logoSize / 3

    // Draw 4 colored squares
    const squareSize = radius * 0.9
    const positions = [
      { x: center - squareSize / 2, y: center - squareSize / 2 }, // Top-left: Blue
      { x: center + squareSize / 2 - squareSize, y: center - squareSize / 2 }, // Top-right: Red
      { x: center - squareSize / 2, y: center + squareSize / 2 - squareSize }, // Bottom-left: Yellow
      { x: center + squareSize / 2 - squareSize, y: center + squareSize / 2 - squareSize } // Bottom-right: Green
    ]

    positions.forEach((pos, idx) => {
      ctx.fillStyle = colors[idx]
      ctx.fillRect(pos.x, pos.y, squareSize, squareSize)
    })
  }

  const copyUPI = () => {
    navigator.clipboard.writeText(MERCHANT_CONFIG.upiId)
    alert('✅ UPI ID copied to clipboard!')
  }

  return (
    <div className="card text-center" ref={containerRef}>
      <h3 className="mb-2">📲 Scan with Google Pay / UPI App</h3>
      
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        marginBottom: '1rem',
        padding: '1rem',
        backgroundColor: 'var(--light-bg)',
        borderRadius: '0.5rem'
      }}>
        <canvas ref={canvasRef}></canvas>
      </div>
      
      <div style={{ color: 'var(--secondary-color)', marginBottom: '1rem' }}>
        <p className="text-sm">Amount: <span className="font-bold" style={{ color: 'var(--primary-color)' }}>₹{amount.toFixed(0)}</span></p>
        <p className="text-sm">Ref: {transactionId}</p>
      </div>

      {/* Merchant UPI Display */}
      <div style={{ 
        backgroundColor: 'rgba(37, 99, 235, 0.1)',
        border: '1px solid var(--primary-color)',
        borderRadius: '0.375rem',
        padding: '0.75rem',
        marginBottom: '1rem'
      }}>
        <p className="text-sm" style={{ color: 'var(--secondary-color)', marginBottom: '0.5rem' }}>
          Merchant UPI:
        </p>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
          <code style={{ 
            fontSize: '0.875rem',
            fontWeight: '600',
            color: 'var(--primary-color)',
            wordBreak: 'break-all'
          }}>
            {MERCHANT_CONFIG.upiId}
          </code>
          <button
            onClick={copyUPI}
            style={{
              padding: '0.25rem 0.5rem',
              backgroundColor: 'var(--primary-color)',
              color: 'white',
              border: 'none',
              borderRadius: '0.25rem',
              cursor: 'pointer',
              fontSize: '0.75rem',
              whiteSpace: 'nowrap'
            }}
          >
            📋 Copy
          </button>
        </div>
      </div>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: '1fr 1fr', 
        gap: '0.5rem',
        marginTop: '1rem'
      }}>
        <div style={{ fontSize: '0.75rem', color: 'var(--secondary-color)' }}>
          ✓ Google Pay
        </div>
        <div style={{ fontSize: '0.75rem', color: 'var(--secondary-color)' }}>
          ✓ PhonePe
        </div>
        <div style={{ fontSize: '0.75rem', color: 'var(--secondary-color)' }}>
          ✓ Paytm
        </div>
        <div style={{ fontSize: '0.75rem', color: 'var(--secondary-color)' }}>
          ✓ BHIM
        </div>
      </div>
    </div>
  )
}

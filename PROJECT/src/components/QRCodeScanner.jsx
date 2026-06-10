import { useEffect, useRef, useState } from 'react'
import { Html5QrcodeScanner } from 'html5-qrcode'

export default function QRCodeScanner({ onScan, onError }) {
  const scannerRef = useRef(null)
  const [isScanning, setIsScanning] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!isScanning) return

    const scanner = new Html5QrcodeScanner(
      'qr-reader',
      {
        fps: 10,
        qrbox: { width: 250, height: 250 },
        facingMode: 'environment' // Use back camera
      },
      false
    )

    scanner.render(
      (decodedText) => {
        // QR code detected
        setIsScanning(false)
        onScan(decodedText)
        scanner.clear()
      },
      (errorMessage) => {
        // Keep scanning, error is normal
      }
    )

    scannerRef.current = scanner

    return () => {
      if (scannerRef.current) {
        scannerRef.current.clear().catch(() => {})
      }
    }
  }, [isScanning, onScan])

  const handleStartScan = () => {
    setIsScanning(true)
    setError(null)
  }

  const handleStopScan = () => {
    setIsScanning(false)
    if (scannerRef.current) {
      scannerRef.current.clear().catch(() => {})
    }
  }

  return (
    <div className="card">
      <h3 className="mb-2">🎯 Scan QR Code</h3>
      
      {isScanning ? (
        <div>
          <div id="qr-reader" style={{ width: '100%', marginBottom: '1rem' }}></div>
          <button
            className="btn-danger"
            onClick={handleStopScan}
            style={{ width: '100%' }}
          >
            Stop Scanning
          </button>
        </div>
      ) : (
        <button
          className="btn-primary"
          onClick={handleStartScan}
          style={{ width: '100%' }}
        >
          📱 Start Camera Scan
        </button>
      )}
      
      {error && (
        <div style={{ color: 'var(--danger-color)', marginTop: '1rem' }}>
          {error}
        </div>
      )}
    </div>
  )
}

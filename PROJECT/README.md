# E-Commerce Platform

A modern, fully-featured React e-commerce application showcasing professional-level frontend development with state management, routing, local storage persistence, and **integrated UPI/QR Code payment processing**.

## 🚀 Features

### Core Features
- **Product Listing**: Browse a comprehensive catalog of products with emoji-based UI
- **Advanced Filtering**: Filter products by category with real-time updates
- **Intelligent Sorting**: Sort by name, price (ascending/descending), and rating
- **Search Functionality**: Full-text search across product names and descriptions
- **Shopping Cart**: Add, remove, and manage items with quantity controls
- **Local Storage Persistence**: Cart data persists across browser sessions

### 💳 Payment Features (NEW!)
- **UPI/QR Code Payment**: Generate QR codes for each transaction
- **QR Code Scanner**: Scan UPI QR codes with your device camera
- **Multiple Payment Methods**: Choose between UPI or Debit/Credit Card
- **Transaction Reference**: Unique transaction ID for each order
- **Payment Processing**: Mock payment gateway with realistic flow

### Order Management
- **Checkout Flow**: Complete checkout process with shipping and payment information
- **Order Confirmation**: Visual feedback after successful order placement
- **Responsive Design**: Mobile-friendly interface that works on all screen sizes

### Technical Stack
- **React 18**: Modern React with hooks
- **React Router 6**: Client-side routing and navigation
- **Zustand**: Lightweight state management library
- **Vite**: Lightning-fast build tool and dev server
- **QR Code Generation**: `qrcode` library for payment QR codes
- **QR Code Scanning**: `html5-qrcode` library for camera scanning
- **CSS3**: Custom styling with CSS variables

## 🛠️ Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start backend server**:
   ```bash
   npm run server
   ```
   For hot-reload during backend work:
   ```bash
   npm run dev:server
   ```
   Ensure MongoDB is running locally and copy `.env.example` to `.env` if needed.
   If MongoDB is unavailable, the backend will still start with sample data and in-memory order fallback.

3. **Start frontend development server**:
   ```bash
   npm run dev
   ```
   The application will open automatically at `http://localhost:3000`

4. **Build for production**:
   ```bash
   npm run build
   ```

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.jsx           # Navigation header with cart count
│   ├── ProductCard.jsx      # Individual product display card
│   ├── ProductList.jsx      # Grid layout for products
│   ├── ProductFilters.jsx   # Filtering and sorting controls
│   ├── CartItem.jsx         # Shopping cart item with quantity
│   ├── QRCodeDisplay.jsx    # QR code generator for payments
│   └── QRCodeScanner.jsx    # QR code scanner with camera
├── pages/
│   ├── ProductsPage.jsx     # Main products listing page
│   ├── CartPage.jsx         # Shopping cart page
│   └── CheckoutPage.jsx     # Checkout with UPI/Card payment
├── stores/
│   └── productStore.js      # Zustand store for state management
├── utils/
│   └── upiPayment.js        # UPI payment utilities
├── App.jsx                  # Main app with routing
├── main.jsx                 # Entry point
└── index.css                # Global styles
```

## 🎯 Key Skills Demonstrated

### State Management
- **Zustand Store**: Lightweight state management without boilerplate
- **Cart Management**: Add, remove, update quantity, clear cart
- **Product Filtering**: Real-time filter application and persistence
- **Derived State**: Cart count and total price calculations

### Payment Integration
- **UPI String Generation**: Creates payment URIs for QR codes
- **QR Code Generation**: Dynamic QR code based on order amount
- **QR Code Scanning**: Real-time camera scanning with fallback
- **Transaction Management**: Unique transaction IDs and references
- **Dual Payment Methods**: Support for both UPI and Card payments

### Routing & Navigation
- **React Router**: Multi-page SPA with seamless navigation
- **Navigation Components**: Header with active route awareness
- **Programmatic Navigation**: Redirect after checkout

### Local Storage
- **Persistent Cart**: Automatic saving and restoration of cart data
- **Data Serialization**: JSON serialization for complex objects

### Component Design
- **Reusable Components**: ProductCard, CartItem used in multiple contexts
- **Props & Composition**: Clean component interfaces
- **State Lifting**: Proper state management hierarchy
- **Hooks**: useState, useNavigate, useEffect, useRef, custom store hooks

### Styling & UX
- **CSS Variables**: Consistent color theming
- **Responsive Grid**: Auto-fitting columns with mobile fallback
- **Interactive Elements**: Hover states, loading indicators
- **Form Handling**: Multi-step checkout form with validation

## 📦 Sample Products

The store includes 8 sample products:
- Wireless Headphones (₹5,999)
- USB-C Cable (₹999)
- Laptop Stand (₹2,499)
- Mechanical Keyboard (₹9,299)
- Mouse Pad (₹1,499)
- USB Hub (₹3,599)
- Monitor Light Bar (₹4,299)
- Phone Stand (₹1,099)

## 🔄 Workflow

1. **Browse Products**: View all products on the home page
2. **Filter & Sort**: Use filters to find specific products
3. **Add to Cart**: Click "Add to Cart" on any product
4. **View Cart**: Navigate to cart to review items
5. **Adjust Quantities**: Modify item quantities or remove items
6. **Checkout**: Fill in shipping details
7. **Choose Payment Method**: Select UPI/QR or Debit/Credit Card
8. **UPI Payment**:
   - Option 1: Enter UPI ID directly (e.g., yourname@upi)
   - Option 2: Scan QR code with your phone's UPI app
9. **Confirmation**: Receive order confirmation

## 💾 Local Storage

The cart is automatically saved to browser's local storage:
```javascript
// Cart is stored with key 'cart'
localStorage.getItem('cart') // Returns stringified cart array
```

## 📱 UPI Payment Features

### QR Code Generation
```javascript
const qrData = generateQRCodeData(amount, transactionId)
// Generates: upi://pay?pa=merchant@upi&pn=EShop&am=AMOUNT&tn=Order_ID&tr=REFERENCE_ID
```

### QR Code Scanning
- Opens device camera automatically
- Real-time QR code detection
- Parses UPI string and extracts payment ID
- Visual feedback on successful scan

### Transaction Processing
```javascript
const result = await processUPIPayment(upiId, amount, transactionId)
// Returns: { success: true, transactionId, amount, timestamp, status }
```

## 🧪 Testing Payment Flow

### Manual Testing
1. Add products to cart
2. Go to checkout
3. Select UPI payment method
4. Either:
   - **Manual Entry**: Type a UPI ID (e.g., `yourname@upi`)
   - **QR Scan**: Click "Start Camera Scan" and allow camera access
5. Click "Place Order"
6. See order confirmation page

### Test UPI IDs
```
yourname@upi
merchant@upi
testuser@upi
payments@bank
```

### QR Code Details
- Each order has a unique transaction reference
- QR code encodes UPI string with amount and order ID
- Scanned QR can be used with any UPI app (Google Pay, PhonePe, Paytm, BHIM, etc.)

## 🔒 Security Notes

- All payment processing is mocked (development only)
- For production, integrate with actual payment gateway (Razorpay, Stripe, etc.)
- Never store actual UPI IDs or payment credentials in frontend
- Always validate payments on backend
- Use HTTPS for all production deployments

## 🚀 Production Deployment

For real payment integration:

1. **Razorpay Integration** (Recommended for India):
   ```javascript
   import Razorpay from 'razorpay'
   ```

2. **Stripe Integration** (International):
   ```javascript
   import { loadStripe } from '@stripe/js'
   ```

3. **Backend Requirements**:
   - Payment verification endpoints
   - Order management system
   - Transaction logging
   - PCI compliance

## 📝 Notes

- This is a demonstration application showcasing modern frontend practices
- All prices and products are sample data
- Cart persists for 30 days or until localStorage is cleared
- Payment gateway is fully mocked for development
- No actual transactions occur

## 🎁 Future Enhancements

- User authentication & profiles
- Real backend integration
- Order history & tracking
- Multiple payment gateways
- Product reviews and ratings
- Wishlist functionality
- Admin panel for inventory
- Email notifications
- SMS payment reminders
- Installment payment options
- Cryptocurrency payment support

## 📄 License

This project is open source and available under the MIT License.

---

**Built with ❤️ using React, Zustand, and modern web technologies**


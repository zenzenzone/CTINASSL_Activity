import { useState } from 'react'
import { Link } from 'react-router-dom'
import './shop.css'
import { useCart } from './CartContext.jsx'
import ShopNavbar from './ShopNavbar.jsx'
import { useAuth } from './AuthContext.jsx'

// Fixed pattern so the confetti looks random but stays pure
const CONFETTI = Array.from({ length: 36 }, (_, i) => ({
  left: (i * 29) % 100,
  delay: (i % 9) * 0.18,
  duration: 2.6 + (i % 5) * 0.5,
  color: ['#00e5ff', '#ff2bd6', '#7c4dff', '#f5c542', '#00ff9d'][i % 5],
}))

function Checkout() {
  const { cart, total, clearCart } = useCart()
  const { user } = useAuth()
  const [order, setOrder] = useState(null)

  function handleSubmit(e) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    // Later: POST the order to the Express API here.
    setOrder({
      id: '#GH-' + Date.now().toString().slice(-6),
      name: form.get('fullName'),
      payment: form.get('payment'),
      items: cart,
      total,
    })
    clearCart()
  }

  if (order) {
    return (
      <div className="shop-page">
        <ShopNavbar />
        <div className="confetti" aria-hidden="true">
          {CONFETTI.map((c, i) => (
            <span
              key={i}
              style={{
                left: c.left + '%',
                animationDelay: c.delay + 's',
                animationDuration: c.duration + 's',
                background: c.color,
              }}
            />
          ))}
        </div>

        <main className="shop-content mission">
          <span className="mission-small">QUEST CLEARED</span>
          <h1 className="mission-title">MISSION COMPLETE</h1>
          <p className="mission-xp">+{Math.floor(order.total / 10)} XP EARNED</p>
          <p>
            Thanks, {order.name}! Order <strong>{order.id}</strong> is placed ({order.payment}).
          </p>

          <div className="mission-loot">
            <h3>LOOT</h3>
            <ul>
              {order.items.map((item) => (
                <li key={item.id}>
                  {item.name} x {item.qty}
                  <span>₱{(item.price * item.qty).toLocaleString('en-PH')}</span>
                </li>
              ))}
            </ul>
            <h3>Total: ₱{order.total.toLocaleString('en-PH')}</h3>
          </div>

          <div className="mission-actions">
            <Link to="/shop" className="fx-btn">KEEP PLAYING</Link>
            <Link to="/home" className="fx-btn ghost">HOME</Link>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="shop-page">
      <ShopNavbar />

      <main className="shop-content">
        <h1>CHECKOUT</h1>

        {cart.length === 0 ? (
          <>
            <p style={{ margin: '20px 0' }}>Your cart is empty.</p>
            <Link to="/shop">Go to shop</Link>
          </>
        ) : !user ? (
          <>
            <p style={{ margin: '20px 0' }}>Log in or create an account to place your order.</p>
            <div className="mission-actions">
              <Link to="/login" state={{ from: '/checkout' }} className="fx-btn">LOGIN</Link>
              <Link to="/signup" state={{ from: '/checkout' }} className="fx-btn ghost">SIGN UP</Link>
            </div>
          </>
        ) : (
          <>
            <h2>Order Summary</h2>
            <ul style={{ margin: '10px 0 25px 20px' }}>
              {cart.map((item) => (
                <li key={item.id}>
                  {item.name} x {item.qty} (₱{(item.price * item.qty).toLocaleString('en-PH')})
                </li>
              ))}
            </ul>

            <h2>Delivery Information</h2>

            <form onSubmit={handleSubmit}>
              <input name="fullName" placeholder="Full Name" defaultValue={user?.name} required />
              <input type="email" name="email" placeholder="Email Address" defaultValue={user?.email} required />
              <input placeholder="Phone Number" required />
              <input placeholder="Delivery Address" required />

              <h2>Payment Method</h2>

              <select name="payment" required defaultValue="">
                <option value="">Select Payment Method</option>
                <option>Cash on Delivery</option>
                <option>GCash</option>
                <option>Credit/Debit Card</option>
              </select>

              <h2 style={{ marginTop: '25px' }}>
                Order Total: ₱{total.toLocaleString('en-PH')}
              </h2>

              <button type="submit">PLACE ORDER</button>
            </form>
          </>
        )}
      </main>
    </div>
  )
}

export default Checkout

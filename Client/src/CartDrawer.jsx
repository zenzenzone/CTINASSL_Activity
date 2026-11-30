import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from './CartContext.jsx'
import { onImgError } from './data/placeholders.js'

// Change this number to move the "free shipping" goal
const FREE_SHIPPING = 5000

function CartDrawer() {
  const { cart, drawerOpen, closeDrawer, updateQty, removeFromCart, total, itemCount } = useCart()

  useEffect(() => {
    if (!drawerOpen) return
    const onKey = (e) => e.key === 'Escape' && closeDrawer()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [drawerOpen, closeDrawer])

  const remaining = FREE_SHIPPING - total
  const pct = Math.min(100, (total / FREE_SHIPPING) * 100)

  return (
    <>
      <div className={'drawer-overlay' + (drawerOpen ? ' open' : '')} onClick={closeDrawer} />

      <aside className={'drawer' + (drawerOpen ? ' open' : '')} aria-hidden={!drawerOpen}>
        <div className="drawer-head">
          <h2>🎒 INVENTORY ({itemCount})</h2>
          <button onClick={closeDrawer} aria-label="Close cart">✕</button>
        </div>

        <div className="drawer-xp">
          <p>
            {remaining > 0
              ? 'Add ₱' + remaining.toLocaleString('en-PH') + ' more for FREE SHIPPING'
              : '🎉 FREE SHIPPING UNLOCKED!'}
          </p>
          <div className="xp-bar"><div style={{ width: pct + '%' }} /></div>
        </div>

        <div className="drawer-items">
          {cart.length === 0 ? (
            <p className="drawer-empty">Your inventory is empty.</p>
          ) : (
            cart.map((item) => (
              <div className="drawer-item" key={item.id}>
                <img src={item.image} alt={item.name} onError={onImgError(item.category)} />
                <div>
                  <strong>{item.name}</strong>
                  <span>₱{(item.price * item.qty).toLocaleString('en-PH')}</span>
                  <div className="drawer-qty">
                    <button onClick={() => updateQty(item.id, item.qty - 1)}>-</button>
                    <b>{item.qty}</b>
                    <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                    <button className="drawer-remove" onClick={() => removeFromCart(item.id)}>Remove</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="drawer-foot">
          <h3>Subtotal: ₱{total.toLocaleString('en-PH')}</h3>
          <Link to="/cart" onClick={closeDrawer} className="fx-btn ghost">VIEW CART</Link>
          {cart.length > 0 && (
            <Link to="/checkout" onClick={closeDrawer} className="fx-btn">CHECKOUT</Link>
          )}
        </div>
      </aside>
    </>
  )
}

export default CartDrawer

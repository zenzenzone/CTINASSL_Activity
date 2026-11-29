import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from './CartContext.jsx'
import AuthLinks from './AuthLinks.jsx'

function ShopNavbar() {
  const { itemCount, openDrawer } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className={'shop-navbar' + (menuOpen ? ' menu-open' : '')}>
      <Link to="/home" className="shop-logo">GAME<span>HUB</span></Link>
      <nav onClick={() => setMenuOpen(false)}>
        <Link to="/home">Home</Link>
        <Link to="/">Find Gear</Link>
        <Link to="/shop">Shop</Link>
        <Link to="/cart">Cart</Link>
      </nav>
      <div className="nav-right">
        <AuthLinks />
        <button className="shop-cart" data-cart-target onClick={openDrawer}>
          🛒 Cart ({itemCount})
        </button>
        <button
          className="menu-btn"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>
    </header>
  )
}

export default ShopNavbar

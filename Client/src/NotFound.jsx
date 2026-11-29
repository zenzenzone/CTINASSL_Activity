import { Link } from 'react-router-dom'
import './shop.css'
import ShopNavbar from './ShopNavbar.jsx'

function NotFound() {
  return (
    <div className="shop-page">
      <ShopNavbar />
      <main className="shop-content mission">
        <span className="mission-small">ERROR 404</span>
        <h1 className="mission-title">GAME OVER</h1>
        <p>This page doesn&apos;t exist. Looks like you wandered off the map.</p>
        <div className="mission-actions" style={{ marginTop: '24px' }}>
          <Link to="/home" className="fx-btn">BACK TO HOME</Link>
          <Link to="/shop" className="fx-btn ghost">BROWSE SHOP</Link>
        </div>
      </main>
    </div>
  )
}

export default NotFound

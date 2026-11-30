import { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import './App.css'

import Shop from './shop.jsx'
import ProductDetails from './ProductDetails.jsx'
import Cart from './cart.jsx'
import Checkout from './Checkout.jsx'
import Intro from './Intro.jsx'
import Auth from './Auth.jsx'
import NotFound from './NotFound.jsx'
import ScrollToTop from './ScrollToTop.jsx'
import AuthLinks from './AuthLinks.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import StarField from './StarField.jsx'
import Reveal from './Reveal.jsx'
import CartDrawer from './CartDrawer.jsx'
import { tiltProps } from './tilt.js'
import { discImage, onImgError } from './data/placeholders.js'
import { useProducts } from './ProductsContext.jsx'
import Status from './Status.jsx'
import { useCart } from './CartContext.jsx'
import consoleImg from './assets/console.jpg'
import controllerImg from './assets/controller.jpg'
import categoryAccessories from './assets/category-accessories.jpg'

const categoryCards = [
  { name: 'Consoles', image: consoleImg },
  { name: 'Controllers', image: controllerImg },
  { name: 'Disks', image: discImage },
  { name: 'Peripherals', image: categoryAccessories },
]

// Moves the hero art a little toward the mouse
function handleHeroMove(e) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
  e.currentTarget.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
}

function App() {
  const { addToCart, itemCount, openDrawer } = useCart()
  const { products, loading, error, reload } = useProducts()
  const featured = products.slice(0, 4)
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="app">
      {/* NAVIGATION */}
      <header className={'navbar' + (menuOpen ? ' menu-open' : '')}>
        <div className="logo">
          GAME<span>HUB</span>
        </div>

        <nav onClick={() => setMenuOpen(false)}>
          <Link to="/home">Home</Link>
          <Link to="/shop">Shop</Link>
          <a href="#categories">Categories</a>
        </nav>

        <div className="nav-right">
          <AuthLinks />
          <button className="cart-button" data-cart-target onClick={openDrawer}>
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

      <main>
        {/* HERO SECTION */}
        <section className="hero-section" id="home" onMouseMove={handleHeroMove}>
          <div className="hero-content">
            <span className="hero-label">YOUR ULTIMATE GAMING STORE</span>

            <h1>
              LEVEL UP
              <br />
              YOUR <span className="glitch" data-text="GAME.">GAME.</span>
            </h1>

            <p>
              Discover gaming accessories, gadgets, and everything you need for
              your next adventure.
            </p>

            <Link to="/shop" className="shop-button">
              SHOP NOW →
            </Link>
          </div>

          <div className="hero-visual">
            <div className="hero-circle">🎮</div>
            <span className="floating-icon">🎧</span>
            <span className="floating-icon second">🕹️</span>
          </div>
        </section>

        {/* CATEGORIES */}
        <section className="categories" id="categories">
          <Reveal>
            <h2>SHOP BY CATEGORY</h2>

            <div className="category-list">
              {categoryCards.map((c) => (
                <Link to={`/shop?category=${c.name}`} className="category-card" key={c.name}>
                  <img src={c.image} alt={c.name} />
                  <h3>{c.name}</h3>
                </Link>
              ))}
            </div>
          </Reveal>
        </section>

        {/* FEATURED PRODUCTS */}
        <section className="products-section" id="products">
          <Reveal>
            <div className="section-heading">
              <div>
                <span className="small-label">OUR COLLECTION</span>
                <h2>FEATURED PRODUCTS</h2>
              </div>

              <span className="product-count">{featured.length} Products</span>
            </div>

            <Status loading={loading} error={error} onRetry={reload} />

            <div className="product-grid">
              {featured.map((product) => (
                <div className="product-card tilt" key={product.id} {...tiltProps}>
                  {product.tag && <span className="product-tag">{product.tag}</span>}

                  <div className="product-image">
                    <img src={product.image} alt={product.name} onError={onImgError(product.category)} />
                  </div>

                  <div className="product-info">
                    <span className="product-category">{product.category}</span>

                    <h3>
                      <Link to={`/product/${product.id}`}>{product.name}</Link>
                    </h3>

                    <p className="price">
                      ₱{product.price.toLocaleString('en-PH')}
                    </p>

                    <button
                      className="add-button"
                      onClick={(e) => addToCart(product, e)}
                    >
                      ADD TO CART +
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* PROMOTION */}
        <section className="promo-section">
          <div>
            <span>SPECIAL OFFER</span>
            <h2>READY TO LEVEL UP?</h2>
            <p>Find your next favorite gaming gear at GameHub.</p>
          </div>

          <Link to="/shop" className="shop-button">
            EXPLORE PRODUCTS →
          </Link>
        </section>
      </main>

      {/* FOOTER */}
      <footer>
        <h2>
          GAME<span>HUB</span>
        </h2>

        <p>Your ultimate destination for gaming gear.</p>

        <p>© 2026 GameHub. All rights reserved.</p>
      </footer>
    </div>
  )
}

function MainApp() {
  return (
    <>
      <ScrollToTop />
      <StarField />
      <ThemeToggle />
      <CartDrawer />
      <Routes>
        <Route path="/" element={<Intro />} />
        <Route path="/home" element={<App />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/login" element={<Auth mode="login" />} />
        <Route path="/signup" element={<Auth mode="signup" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default MainApp

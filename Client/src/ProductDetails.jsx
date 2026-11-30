import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import './shop.css'
import { useProducts } from './ProductsContext.jsx'
import { useCart } from './CartContext.jsx'
import ShopNavbar from './ShopNavbar.jsx'
import ProductCard from './ProductCard.jsx'
import Status from './Status.jsx'
import { onImgError } from './data/placeholders.js'

const PERKS = [
  '🚚 Fast delivery within Metro Manila',
  '🔒 Secure checkout',
  '↩️ 7-day easy returns',
]

function Details({ id }) {
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const { products, loading, error, reload } = useProducts()
  const [qty, setQty] = useState(1)
  const product = products.find((p) => p.id === id)

  if (loading || error) {
    return (
      <div className="shop-page">
        <ShopNavbar />
        <main className="shop-content">
          <Status loading={loading} error={error} onRetry={reload} />
        </main>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="shop-page">
        <ShopNavbar />
        <main className="shop-content mission">
          <h1 className="mission-title">NOT FOUND</h1>
          <p>We couldn&apos;t find that product.</p>
          <div className="mission-actions" style={{ marginTop: '24px' }}>
            <Link to="/shop" className="fx-btn">BACK TO SHOP</Link>
          </div>
        </main>
      </div>
    )
  }

  const others = products.filter((p) => p.id !== product.id)
  const related = [
    ...others.filter((p) => p.category === product.category),
    ...others.filter((p) => p.category !== product.category),
  ].slice(0, 4)

  return (
    <div className="shop-page">
      <ShopNavbar />

      <main className="shop-content details">
        <nav className="crumbs">
          <Link to="/home">Home</Link> / <Link to="/shop">Shop</Link> /{' '}
          <Link to={`/shop?category=${product.category}`}>{product.category}</Link> /{' '}
          <span>{product.name}</span>
        </nav>

        <div className="details-grid">
          <div className="details-image">
            {product.tag && <span className="details-tag">{product.tag}</span>}
            <img src={product.image} alt={product.name} onError={onImgError(product.category)} />
          </div>

          <div className="details-info">
            <span className="details-cat">{product.category}</span>
            <h1>{product.name}</h1>
            <p className="details-price">₱{product.price.toLocaleString('en-PH')}</p>
            <p className="details-desc">{product.description}</p>

            <div className="details-qty">
              <span>Quantity</span>
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease">-</button>
              <b>{qty}</b>
              <button onClick={() => setQty((q) => Math.min(10, q + 1))} aria-label="Increase">+</button>
            </div>
            <p className="details-total">Total: ₱{(product.price * qty).toLocaleString('en-PH')}</p>

            <div className="details-actions">
              <button className="fx-btn" onClick={(e) => addToCart(product, e, qty)}>
                ADD TO CART +
              </button>
              <button
                className="fx-btn ghost"
                onClick={(e) => {
                  addToCart(product, e, qty)
                  navigate('/checkout')
                }}
              >
                BUY NOW
              </button>
            </div>

            <ul className="details-perks">
              {PERKS.map((perk) => (
                <li key={perk}>{perk}</li>
              ))}
            </ul>
          </div>
        </div>

        <h2 className="related-title">YOU MIGHT ALSO LIKE</h2>
        <div className="shop-grid">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </main>
    </div>
  )
}

// key resets the quantity when you jump to another product
function ProductDetails() {
  const { id } = useParams()
  return <Details key={id} id={id} />
}

export default ProductDetails

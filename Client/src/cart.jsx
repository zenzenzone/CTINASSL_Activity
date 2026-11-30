import { Link } from 'react-router-dom'
import './shop.css'
import { useCart } from './CartContext.jsx'
import ShopNavbar from './ShopNavbar.jsx'
import { onImgError } from './data/placeholders.js'

function Cart() {
  const { cart, updateQty, removeFromCart, total } = useCart()

  return (
    <div className="shop-page">
      <ShopNavbar />

      <main className="shop-content">
        <h1>MY SHOPPING CART</h1>

        {cart.length === 0 ? (
          <>
            <p style={{ margin: '20px 0' }}>Your cart is empty.</p>
            <Link to="/shop">Go to shop</Link>
          </>
        ) : (
          <>
            {cart.map((item) => (
              <div className="shop-product-card" key={item.id} style={{ marginBottom: '20px' }}>
                <div className="shop-product-image">
                  <img src={item.image} alt={item.name} onError={onImgError(item.category)} />
                </div>
                <div className="shop-product-info">
                  <h3>{item.name}</h3>
                  <p>₱{item.price.toLocaleString('en-PH')}</p>
                  <p>
                    Quantity:{' '}
                    <button onClick={() => updateQty(item.id, item.qty - 1)}>-</button>
                    {' '}{item.qty}{' '}
                    <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                  </p>
                  <p>Item total: ₱{(item.price * item.qty).toLocaleString('en-PH')}</p>
                  <button onClick={() => removeFromCart(item.id)}>REMOVE ITEM</button>
                </div>
              </div>
            ))}

            <div style={{ marginTop: '30px' }}>
              <h2>Subtotal: ₱{total.toLocaleString('en-PH')}</h2>
              <Link to="/checkout">
                <button className="shop-product-info button">PROCEED TO CHECKOUT</button>
              </Link>
            </div>
          </>
        )}
      </main>
    </div>
  )
}

export default Cart

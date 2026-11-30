import { Link } from 'react-router-dom'
import { useCart } from './CartContext.jsx'
import { tiltProps } from './tilt.js'
import { onImgError } from './data/placeholders.js'

function ProductCard({ product }) {
  const { addToCart } = useCart()

  return (
    <div className="shop-product-card tilt" {...tiltProps}>
      <Link to={`/product/${product.id}`} className="shop-product-image">
        <img src={product.image} alt={product.name} onError={onImgError(product.category)} />
      </Link>

      <div className="shop-product-info">
        <span>{product.category}</span>
        <h3>
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>
        <p>₱{product.price.toLocaleString('en-PH')}</p>
        <button onClick={(e) => addToCart(product, e)}>ADD TO CART +</button>
      </div>
    </div>
  )
}

export default ProductCard

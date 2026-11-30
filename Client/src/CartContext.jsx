import { createContext, useContext, useEffect, useRef, useState } from 'react'

const CartContext = createContext(null)

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem('gamehub-cart-v2')) || []
  } catch {
    return []
  }
}

// Little copy of the product image flies into the cart button
function flyToCart(sourceEl) {
  const target = document.querySelector('[data-cart-target]')
  if (!sourceEl || !target) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const from = sourceEl.getBoundingClientRect()
  const to = target.getBoundingClientRect()
  const clone = document.createElement('img')
  clone.src = sourceEl.src
  clone.className = 'fly-item'
  Object.assign(clone.style, {
    left: from.left + 'px',
    top: from.top + 'px',
    width: from.width + 'px',
    height: from.height + 'px',
  })
  document.body.appendChild(clone)

  const dx = to.left + to.width / 2 - (from.left + from.width / 2)
  const dy = to.top + to.height / 2 - (from.top + from.height / 2)
  const anim = clone.animate(
    [
      { transform: 'translate(0, 0) scale(1)', opacity: 1 },
      { transform: `translate(${dx}px, ${dy}px) scale(0.08)`, opacity: 0.4 },
    ],
    { duration: 750, easing: 'cubic-bezier(.5, -0.2, .8, .4)' }
  )
  anim.onfinish = () => {
    clone.remove()
    target.classList.add('cart-bump')
    setTimeout(() => target.classList.remove('cart-bump'), 400)
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(loadCart)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const toastTimer = useRef(null)

  useEffect(() => {
    try {
      localStorage.setItem('gamehub-cart-v2', JSON.stringify(cart))
    } catch {
      // ignore storage errors
    }
  }, [cart])

  // Pass the click event as 2nd argument to get the fly-to-cart animation
  function addToCart(product, event, quantity = 1) {
    const card = event?.currentTarget?.closest('.product-card, .shop-product-card, .details-grid')
    flyToCart(card?.querySelector('img'))

    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + quantity } : item
        )
      }
      return [...prev, { ...product, qty: quantity }]
    })

    setToast((quantity > 1 ? quantity + ' x ' : '') + product.name + ' added to cart')
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(null), 2200)
  }

  function updateQty(id, qty) {
    if (qty < 1) return removeFromCart(id)
    setCart((prev) => prev.map((item) => (item.id === id ? { ...item, qty } : item)))
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((item) => item.id !== id))
  }

  function clearCart() {
    setCart([])
  }

  const openDrawer = () => setDrawerOpen(true)
  const closeDrawer = () => setDrawerOpen(false)

  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0)
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)

  return (
    <CartContext.Provider
      value={{
        cart, addToCart, updateQty, removeFromCart, clearCart,
        itemCount, total, drawerOpen, openDrawer, closeDrawer,
      }}
    >
      {children}
      {toast && <div className="toast" role="status">✓ {toast}</div>}
    </CartContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  return useContext(CartContext)
}

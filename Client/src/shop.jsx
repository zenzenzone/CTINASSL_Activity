import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import './shop.css'
import { useProducts } from './ProductsContext.jsx'
import ShopNavbar from './ShopNavbar.jsx'
import ProductCard from './ProductCard.jsx'
import Status from './Status.jsx'

const CATEGORIES = ['All', 'Consoles', 'Controllers', 'Disks', 'Peripherals']

const SORTS = {
  featured: () => 0, // keeps the order from the database
  'price-low': (a, b) => a.price - b.price,
  'price-high': (a, b) => b.price - a.price,
  name: (a, b) => a.name.localeCompare(b.name),
}

function Shop() {
  const { products, loading, error, reload } = useProducts()
  const [searchParams, setSearchParams] = useSearchParams()
  const category = searchParams.get('category') || 'All'
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('featured')
  const [maxPriceRaw, setMaxPrice] = useState(null)

  const MAX_PRICE = Math.max(500, Math.ceil(Math.max(0, ...products.map((p) => p.price)) / 500) * 500)
  const maxPrice = maxPriceRaw ?? MAX_PRICE

  function setCategory(item) {
    setSearchParams(item === 'All' ? {} : { category: item })
  }

  function clearAll() {
    setSearchParams({})
    setSearch('')
    setSort('featured')
    setMaxPrice(null)
  }

  const filteredProducts = products
    .filter((p) => category === 'All' || p.category === category)
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    .filter((p) => p.price <= maxPrice)
    .sort(SORTS[sort])

  const hasFilters =
    category !== 'All' || search || sort !== 'featured' || (maxPriceRaw !== null && maxPriceRaw < MAX_PRICE)

  return (
    <div className="shop-page">
      <ShopNavbar />

      <section className="shop-banner">
        <span>GAMEHUB COLLECTION</span>
        <h1>ALL PRODUCTS</h1>
        <p>Find the perfect gaming gear for your next adventure.</p>
      </section>

      <main className="shop-content">
        <div className="shop-heading">
          <h2>Explore Our Products</h2>
          <span>{loading ? '...' : filteredProducts.length + ' Products Found'}</span>
        </div>

        <div className="shop-controls">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="shop-filters">
            {CATEGORIES.map((item) => (
              <button
                key={item}
                className={category === item ? 'active' : ''}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="shop-tools">
          <label>
            Sort by
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="featured">Featured</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </label>

          <label>
            Max price: ₱{maxPrice.toLocaleString('en-PH')}
            <input
              type="range"
              min="500"
              max={MAX_PRICE}
              step="500"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
            />
          </label>

          {hasFilters && (
            <button className="clear-btn" onClick={clearAll}>Clear filters</button>
          )}
        </div>

        <Status loading={loading} error={error} onRetry={reload} />

        <div className="shop-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {!loading && !error && filteredProducts.length === 0 && (
          <div className="no-products">
            <h3>No products found</h3>
            <p>Try a different search or loosen your filters.</p>
            <button className="fx-btn" onClick={clearAll} style={{ margin: '16px auto 0' }}>
              CLEAR FILTERS
            </button>
          </div>
        )}
      </main>

      <footer className="shop-footer">
        <h2>GAME<span>HUB</span></h2>
        <p>Your ultimate destination for gaming gear.</p>
        <p>© 2026 GameHub. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default Shop

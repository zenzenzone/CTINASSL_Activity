import { createContext, useContext, useEffect, useState } from 'react'
import { API_URL, normalize } from './api.js'

const ProductsContext = createContext(null)

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false

    fetch(API_URL + '/api/products')
      .then((res) => {
        if (!res.ok) throw new Error('Server error ' + res.status)
        return res.json()
      })
      .then((data) => {
        if (cancelled) return
        setProducts(data.map(normalize))
        setError('')
        setLoading(false)
      })
      .catch(() => {
        if (cancelled) return
        setError("Couldn't reach the server. Make sure it is running.")
        setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [attempt])

  function reload() {
    setLoading(true)
    setError('')
    setAttempt((a) => a + 1)
  }

  return (
    <ProductsContext.Provider value={{ products, loading, error, reload }}>
      {children}
    </ProductsContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useProducts() {
  return useContext(ProductsContext)
}

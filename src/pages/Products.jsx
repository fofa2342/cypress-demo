import { useEffect, useMemo, useState } from 'react'
import { useCart } from '../state/CartContext.jsx'
import localProducts from '../data/products.json'

export default function Products() {
  const { addItem } = useCart()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('name-asc')
  const [error, setError] = useState('')
  const [toast, setToast] = useState('')

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError('')
    // Fetch from /api/products. If the network is not mocked,
    // fall back to local JSON so the app remains usable standalone.
    fetch('/api/products')
      .then((r) => {
        if (!r.ok) throw new Error('Failed to load products')
        return r.json()
      })
      .then((data) => {
        if (!cancelled) {
          setProducts(data)
          setLoading(false)
        }
      })
      .catch(() => {
        if (!cancelled) {
          setProducts(localProducts)
          setLoading(false)
        }
      })
    return () => {
      cancelled = true
    }
  }, [])

  const categories = useMemo(() => {
    const set = new Set(products.map((p) => p.category))
    return ['All', ...Array.from(set).sort()]
  }, [products])

  const visible = useMemo(() => {
    let list = products
    if (search.trim()) {
      const q = search.trim().toLowerCase()
      list = list.filter((p) => p.name.toLowerCase().includes(q))
    }
    if (category !== 'All') {
      list = list.filter((p) => p.category === category)
    }
    list = [...list]
    switch (sort) {
      case 'name-asc':
        list.sort((a, b) => a.name.localeCompare(b.name))
        break
      case 'name-desc':
        list.sort((a, b) => b.name.localeCompare(a.name))
        break
      case 'price-asc':
        list.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        list.sort((a, b) => b.price - a.price)
        break
      default:
        break
    }
    return list
  }, [products, search, category, sort])

  function onAdd(product) {
    addItem(product)
    setToast(`Added ${product.name} to cart`)
    window.clearTimeout(onAdd._t)
    onAdd._t = window.setTimeout(() => setToast(''), 1500)
  }

  return (
    <section data-cy="products-page">
      <h1 className="page-title">Products</h1>
      <p className="page-subtitle">Browse and add items to your cart.</p>

      {toast && (
        <div className="alert success" data-cy="toast" role="status">
          {toast}
        </div>
      )}
      {error && (
        <div className="alert error" data-cy="products-error">
          {error}
        </div>
      )}

      <div className="toolbar">
        <input
          className="input"
          style={{ maxWidth: 280 }}
          placeholder="Search products"
          data-cy="search-input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="select"
          style={{ maxWidth: 200 }}
          data-cy="category-filter"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select
          className="select"
          style={{ maxWidth: 200 }}
          data-cy="sort-select"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="name-asc">Name (A → Z)</option>
          <option value="name-desc">Name (Z → A)</option>
          <option value="price-asc">Price (low → high)</option>
          <option value="price-desc">Price (high → low)</option>
        </select>
        <div className="spacer" />
        <span data-cy="result-count" style={{ color: 'var(--muted)', fontSize: 13 }}>
          {visible.length} item{visible.length === 1 ? '' : 's'}
        </span>
      </div>

      {loading ? (
        <div className="loading" data-cy="loading">
          Loading products…
        </div>
      ) : visible.length === 0 ? (
        <div className="empty" data-cy="empty-state">
          No products found.
        </div>
      ) : (
        <div className="product-grid" data-cy="product-grid">
          {visible.map((p) => (
            <article
              key={p.id}
              className="product-card"
              data-cy="product-card"
              data-product-id={p.id}
              data-product-name={p.name}
            >
              <span className="category">{p.category}</span>
              <span className="name">{p.name}</span>
              <span className="price" data-cy="product-price">
                ${p.price.toFixed(2)}
              </span>
              <span className="stock">{p.stock} in stock</span>
              <div className="row">
                <button
                  className="btn"
                  data-cy="add-to-cart"
                  onClick={() => onAdd(p)}
                >
                  Add to cart
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

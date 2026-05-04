import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="card" data-cy="not-found">
      <h1 className="page-title">Page not found</h1>
      <p className="page-subtitle">The page you are looking for does not exist.</p>
      <Link to="/products" className="btn" data-cy="back-home">
        Back to products
      </Link>
    </section>
  )
}

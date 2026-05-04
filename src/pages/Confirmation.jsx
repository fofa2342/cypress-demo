import { Link, useLocation, Navigate } from 'react-router-dom'

export default function Confirmation() {
  const location = useLocation()
  const state = location.state

  if (!state || !state.orderId) {
    return <Navigate to="/products" replace />
  }

  return (
    <section className="card" data-cy="confirmation-page">
      <div className="success-banner">
        <div className="icon" aria-hidden>
          ✓
        </div>
        <h2 data-cy="success-message">Order placed successfully</h2>
        <p>
          Thank you{state.customer?.fullName ? `, ${state.customer.fullName}` : ''}.
        </p>
        <p className="order-id" data-cy="order-id">
          {state.orderId}
        </p>
        <p>
          Total paid:{' '}
          <strong data-cy="order-total">${state.total.toFixed(2)}</strong>
        </p>
        <div className="actions" style={{ justifyContent: 'center', marginTop: 16 }}>
          <Link to="/products" className="btn" data-cy="continue-shopping">
            Continue shopping
          </Link>
        </div>
      </div>
    </section>
  )
}

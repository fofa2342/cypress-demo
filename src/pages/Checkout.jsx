import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../state/CartContext.jsx'

const REQUIRED_FIELDS = [
  { name: 'fullName', label: 'Full name' },
  { name: 'address', label: 'Address' },
  { name: 'city', label: 'City' },
  { name: 'zip', label: 'ZIP code' }
]

export default function Checkout() {
  const { items, totalPrice, clear } = useCart()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    fullName: '',
    address: '',
    city: '',
    zip: '',
    paymentMethod: 'Card'
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [serverError, setServerError] = useState('')

  if (items.length === 0) {
    return (
      <section data-cy="checkout-page">
        <h1 className="page-title">Checkout</h1>
        <div className="empty" data-cy="empty-checkout">
          Your cart is empty. Add products before checking out.
        </div>
      </section>
    )
  }

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  function validate() {
    const next = {}
    REQUIRED_FIELDS.forEach(({ name, label }) => {
      if (!form[name].trim()) next[name] = `${label} is required`
    })
    if (form.zip && !/^\d{4,6}$/.test(form.zip.trim())) {
      next.zip = 'ZIP code must be 4 to 6 digits'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function onSubmit(e) {
    e.preventDefault()
    setServerError('')
    if (!validate()) return
    setSubmitting(true)
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: form,
          items,
          total: totalPrice
        })
      })
      if (!res.ok) {
        let message = 'Could not place your order. Please try again.'
        try {
          const data = await res.json()
          if (data && data.message) message = data.message
        } catch {
          // ignore
        }
        setServerError(message)
        setSubmitting(false)
        return
      }
      const data = await res.json()
      const orderId = data.orderId || `ORD-${Date.now()}`
      clear()
      navigate('/confirmation', {
        replace: true,
        state: { orderId, total: totalPrice, customer: form }
      })
    } catch {
      setServerError('Network error. Please try again.')
      setSubmitting(false)
    }
  }

  return (
    <section data-cy="checkout-page">
      <h1 className="page-title">Checkout</h1>
      <p className="page-subtitle">
        {items.length} item{items.length === 1 ? '' : 's'} · Total $
        {totalPrice.toFixed(2)}
      </p>

      {serverError && (
        <div className="alert error" data-cy="server-error" role="alert">
          {serverError}
        </div>
      )}

      <form className="form" onSubmit={onSubmit} data-cy="checkout-form" noValidate>
        <div className="field">
          <label htmlFor="fullName">Full name</label>
          <input
            id="fullName"
            className="input"
            data-cy="name-input"
            value={form.fullName}
            onChange={(e) => update('fullName', e.target.value)}
          />
          {errors.fullName && (
            <span className="error" data-cy="error-fullName">
              {errors.fullName}
            </span>
          )}
        </div>
        <div className="field">
          <label htmlFor="address">Address</label>
          <input
            id="address"
            className="input"
            data-cy="address-input"
            value={form.address}
            onChange={(e) => update('address', e.target.value)}
          />
          {errors.address && (
            <span className="error" data-cy="error-address">
              {errors.address}
            </span>
          )}
        </div>
        <div className="field">
          <label htmlFor="city">City</label>
          <input
            id="city"
            className="input"
            data-cy="city-input"
            value={form.city}
            onChange={(e) => update('city', e.target.value)}
          />
          {errors.city && (
            <span className="error" data-cy="error-city">
              {errors.city}
            </span>
          )}
        </div>
        <div className="field">
          <label htmlFor="zip">ZIP code</label>
          <input
            id="zip"
            className="input"
            data-cy="zip-input"
            value={form.zip}
            onChange={(e) => update('zip', e.target.value)}
          />
          {errors.zip && (
            <span className="error" data-cy="error-zip">
              {errors.zip}
            </span>
          )}
        </div>
        <div className="field">
          <label htmlFor="paymentMethod">Payment method</label>
          <select
            id="paymentMethod"
            className="select"
            data-cy="payment-method"
            value={form.paymentMethod}
            onChange={(e) => update('paymentMethod', e.target.value)}
          >
            <option value="Card">Credit Card</option>
            <option value="Paypal">PayPal</option>
            <option value="Cash">Cash on Delivery</option>
          </select>
        </div>
        <button
          type="submit"
          className="btn success"
          data-cy="submit-order"
          disabled={submitting}
        >
          {submitting ? 'Placing order…' : `Place order · $${totalPrice.toFixed(2)}`}
        </button>
      </form>
    </section>
  )
}

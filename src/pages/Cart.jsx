import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../state/CartContext.jsx'

export default function Cart() {
  const { items, increment, decrement, removeItem, clear, totalPrice, totalItems } =
    useCart()
  const navigate = useNavigate()

  if (items.length === 0) {
    return (
      <section data-cy="cart-page">
        <h1 className="page-title">Your cart</h1>
        <div className="empty" data-cy="empty-cart">
          Your cart is empty.{' '}
          <Link to="/products" data-cy="go-shopping">
            Browse products
          </Link>
          .
        </div>
      </section>
    )
  }

  return (
    <section data-cy="cart-page">
      <h1 className="page-title">Your cart</h1>
      <p className="page-subtitle">
        {totalItems} item{totalItems === 1 ? '' : 's'} in your cart.
      </p>

      <div className="card">
        <table className="cart-table" data-cy="cart-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Subtotal</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {items.map((it) => (
              <tr key={it.id} data-cy="cart-item" data-product-id={it.id}>
                <td>
                  <strong data-cy="cart-item-name">{it.name}</strong>
                  <div style={{ color: 'var(--muted)', fontSize: 12 }}>
                    {it.category}
                  </div>
                </td>
                <td data-cy="cart-item-price">${it.price.toFixed(2)}</td>
                <td>
                  <div className="qty-control">
                    <button
                      data-cy="qty-decrement"
                      onClick={() => decrement(it.id)}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span data-cy="cart-item-qty">{it.quantity}</span>
                    <button
                      data-cy="qty-increment"
                      onClick={() => increment(it.id)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </td>
                <td data-cy="cart-item-subtotal">
                  ${(it.price * it.quantity).toFixed(2)}
                </td>
                <td>
                  <button
                    className="btn danger"
                    data-cy="remove-item"
                    onClick={() => removeItem(it.id)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="summary">
          <span>Total</span>
          <span className="total" data-cy="cart-total">
            ${totalPrice.toFixed(2)}
          </span>
        </div>

        <div className="actions" style={{ marginTop: 16 }}>
          <button
            className="btn secondary"
            data-cy="clear-cart"
            onClick={clear}
          >
            Clear cart
          </button>
          <button
            className="btn success"
            data-cy="checkout-button"
            onClick={() => navigate('/checkout')}
          >
            Proceed to checkout
          </button>
        </div>
      </div>
    </section>
  )
}

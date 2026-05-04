import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../state/AuthContext.jsx'
import { useCart } from '../state/CartContext.jsx'

export default function Header() {
  const { user, logout } = useAuth()
  const { totalItems } = useCart()
  const navigate = useNavigate()

  function onLogout() {
    logout()
    navigate('/login')
  }

  return (
    <header className="header" data-cy="header">
      <div className="header-inner">
        <NavLink to={user ? '/products' : '/login'} className="brand" data-cy="brand">
          Quick<span className="brand-mark">Cart</span>
        </NavLink>
        <nav className="nav" data-cy="nav">
          {user && (
            <>
              <NavLink
                to="/products"
                data-cy="nav-products"
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                Products
              </NavLink>
              <NavLink
                to="/cart"
                data-cy="nav-cart"
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                Cart
                <span className="cart-badge" data-cy="cart-badge">
                  {totalItems}
                </span>
              </NavLink>
              <span data-cy="user-email" style={{ color: 'var(--muted)', fontSize: 13 }}>
                {user.email}
              </span>
              <button
                className="btn secondary"
                data-cy="logout-button"
                onClick={onLogout}
              >
                Log out
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}

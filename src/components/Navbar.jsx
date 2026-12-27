import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, ShoppingBag, User, UtensilsCrossed, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { totalItems, user } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const firstName = user?.name ? user.name.trim().split(' ')[0] : null;

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand-logo" onClick={closeMobileMenu}>
          <span className="brand-icon" aria-hidden="true">
            <UtensilsCrossed size={20} />
          </span>
          <span>
            Foodie<span className="brand-accent">Hub</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary Navigation">
          <ul className="nav-links">
            <li>
              <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/menu" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                Menu
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                About Us
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                Contact
              </NavLink>
            </li>
          </ul>
        </nav>

        <div className="nav-actions">
          <Link to="/cart" className="nav-cart-btn" aria-label={`Shopping cart with ${totalItems} items`}>
            <ShoppingBag size={18} />
            <span className="nav-cart-label">Cart</span>
            <span className="cart-badge">{totalItems}</span>
          </Link>

          <NavLink
            to="/profile"
            className={({ isActive }) => `nav-profile-btn ${isActive ? 'active' : ''}`}
            aria-label="Login or User Profile"
          >
            <User size={18} />
            <span className="nav-profile-label">{firstName || 'Login / Profile'}</span>
          </NavLink>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav className="mobile-drawer" aria-label="Mobile Navigation">
          <NavLink to="/" end onClick={closeMobileMenu}>
            Home
          </NavLink>
          <NavLink to="/menu" onClick={closeMobileMenu}>
            Menu
          </NavLink>
          <NavLink to="/about" onClick={closeMobileMenu}>
            About Us
          </NavLink>
          <NavLink to="/contact" onClick={closeMobileMenu}>
            Contact
          </NavLink>
          <NavLink to="/cart" onClick={closeMobileMenu}>
            Shopping Cart ({totalItems})
          </NavLink>
          <NavLink to="/profile" onClick={closeMobileMenu}>
            {firstName ? `Profile (${firstName})` : 'Login / Profile & Orders'}
          </NavLink>
        </nav>
      )}
    </header>
  );
}

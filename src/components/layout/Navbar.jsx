
import { useState, useLayoutEffect, useRef, useEffect } from "react";
import {
  NavLink,
  useNavigate,
  useLocation,
  Link,
} from "react-router-dom";

import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
  UserRound,
  Bell,
  Package,
  Home,
  Store,
  LogIn,
} from "lucide-react";

import "./Navbar.css";

const Navbar = ({ cartCount = 0, wishlistCount = 0 }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const navRef = useRef(null);
  const indicatorRef = useRef(null);

  const closeMenu = () => setMenuOpen(false);

  // Close mobile menu whenever route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  // Close menu when browser window becomes desktop size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 767) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Search functionality
  const handleSearch = (e) => {
    e.preventDefault();

    const value = search.trim();

    navigate(
      value
        ? `/shop?search=${encodeURIComponent(value)}`
        : "/shop"
    );

    setSearch("");
    closeMenu();
  };

  // Active navigation underline
  useLayoutEffect(() => {
    const updateIndicator = () => {
      const nav = navRef.current;
      const indicator = indicatorRef.current;

      if (!nav || !indicator) return;

      const activeLink = nav.querySelector(
        ".navbar-link.active"
      );

      if (!activeLink) {
        indicator.style.opacity = "0";
        return;
      }

      indicator.style.width = `${activeLink.offsetWidth}px`;
      indicator.style.transform = `translateX(${activeLink.offsetLeft}px)`;
      indicator.style.opacity = "1";
    };

    updateIndicator();

    const frame = requestAnimationFrame(updateIndicator);

    window.addEventListener("resize", updateIndicator);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", updateIndicator);
    };
  }, [location.pathname, location.search]);

  const navLinkClass = ({ isActive }) =>
    `navbar-link ${isActive ? "active" : ""}`;

  return (
    <>
      <header className="navbar">
        <div className="navbar-container">

          {/* Logo */}
          <NavLink
            to="/"
            end
            className="navbar-logo"
            onClick={closeMenu}
            title="ShopEase Home"
          >
            <span className="navbar-logo-icon">
              <ShoppingBag size={21} />
            </span>

            <span className="navbar-logo-text">
              Shop<span>Ease</span>
              <small>.</small>
            </span>
          </NavLink>

          {/* Desktop Navigation */}
          <nav
            className={`navbar-links ${menuOpen ? "active" : ""}`}
            aria-label="Main navigation"
            ref={navRef}
          >
            <span
              className="navbar-active-indicator"
              ref={indicatorRef}
            />

            <NavLink
              to="/"
              end
              className={navLinkClass}
              onClick={closeMenu}
            >
              Home
            </NavLink>

            <NavLink
              to="/shop"
              className={navLinkClass}
              onClick={closeMenu}
            >
              Shop
            </NavLink>

            <NavLink
              to="/about"
              className={navLinkClass}
              onClick={closeMenu}
            >
              About
            </NavLink>

            <NavLink
              to="/contact"
              className={navLinkClass}
              onClick={closeMenu}
            >
              Contact
            </NavLink>

            {/* Mobile Login */}
            <Link
              to="/login"
              className="navbar-mobile-login"
              onClick={closeMenu}
            >
              <LogIn size={18} />
              <span>Login</span>
            </Link>
          </nav>

          {/* Navbar Actions */}
          <div className="navbar-actions">

            {/* Search */}
            <form
              className="navbar-search"
              onSubmit={handleSearch}
              role="search"
            >
              <button
                type="submit"
                aria-label="Search products"
                title="Search products"
              >
                <Search size={18} />
              </button>

              <input
                type="search"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search products"
              />
            </form>

            {/* Desktop Login */}
            <Link
              to="/login"
              className="navbar-login-btn"
              title="Login to your account"
              onClick={closeMenu}
            >
              <LogIn size={17} />
              <span>Login</span>
            </Link>

            {/* Wishlist */}
            <NavLink
              to="/wishlist"
              className={({ isActive }) =>
                `navbar-icon ${isActive ? "active" : ""}`
              }
              aria-label="Wishlist"
              title="Wishlist"
              onClick={closeMenu}
            >
              <Heart size={20} />

              {wishlistCount > 0 && (
                <span className="nav-count">
                  {wishlistCount}
                </span>
              )}
            </NavLink>

            {/* Cart */}
            <NavLink
              to="/cart"
              className={({ isActive }) =>
                `navbar-icon ${isActive ? "active" : ""}`
              }
              aria-label="Shopping cart"
              title="Cart"
              onClick={closeMenu}
            >
              <ShoppingBag size={20} />

              {cartCount > 0 && (
                <span className="nav-count">
                  {cartCount}
                </span>
              )}
            </NavLink>

            {/* Notifications */}
            <NavLink
              to="/notifications"
              className={({ isActive }) =>
                `navbar-icon ${isActive ? "active" : ""}`
              }
              aria-label="Notifications"
              title="Notifications"
              onClick={closeMenu}
            >
              <Bell size={20} />
            </NavLink>

            {/* Orders */}
            <NavLink
              to="/orders"
              className={({ isActive }) =>
                `navbar-icon ${isActive ? "active" : ""}`
              }
              aria-label="My orders"
              title="My Orders"
              onClick={closeMenu}
            >
              <Package size={20} />
            </NavLink>

            {/* Profile */}
            <NavLink
              to="/profile"
              className={({ isActive }) =>
                `navbar-icon profile-icon ${isActive ? "active" : ""}`
              }
              aria-label="My account"
              title="My Account"
              onClick={closeMenu}
            >
              <UserRound size={20} />
            </NavLink>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className={`mobile-menu-btn ${
                menuOpen ? "active" : ""
              }`}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={
                menuOpen ? "Close menu" : "Open menu"
              }
              aria-expanded={menuOpen}
              title={menuOpen ? "Close menu" : "Open menu"}
            >
              {menuOpen ? (
                <X size={22} />
              ) : (
                <Menu size={22} />
              )}
            </button>

          </div>
        </div>
      </header>

      {/* Mobile Overlay */}
      {menuOpen && (
        <button
          type="button"
          className="navbar-mobile-overlay"
          onClick={closeMenu}
          aria-label="Close navigation menu"
        />
      )}

      {/* Mobile Bottom Navigation */}
      <nav
        className="mobile-bottom-nav"
        aria-label="Mobile navigation"
      >
        <NavLink
          to="/"
          end
          onClick={closeMenu}
          className={({ isActive }) =>
            `bottom-nav-item ${isActive ? "active" : ""}`
          }
        >
          <Home size={20} />
          <span>Home</span>
        </NavLink>

        <NavLink
          to="/shop"
          onClick={closeMenu}
          className={({ isActive }) =>
            `bottom-nav-item ${isActive ? "active" : ""}`
          }
        >
          <Store size={20} />
          <span>Shop</span>
        </NavLink>

        <NavLink
          to="/wishlist"
          onClick={closeMenu}
          className={({ isActive }) =>
            `bottom-nav-item ${isActive ? "active" : ""}`
          }
        >
          <span className="bottom-nav-icon">
            <Heart size={20} />

            {wishlistCount > 0 && (
              <span className="bottom-nav-count">
                {wishlistCount}
              </span>
            )}
          </span>

          <span>Wishlist</span>
        </NavLink>

        {/* Cart */}
        <NavLink
          to="/cart"
          onClick={closeMenu}
          className={({ isActive }) =>
            `bottom-nav-item ${isActive ? "active" : ""}`
          }
        >
          <span className="bottom-nav-icon">
            <ShoppingBag size={20} />

            {cartCount > 0 && (
              <span className="bottom-nav-count">
                {cartCount}
              </span>
            )}
          </span>

          <span>Cart</span>
        </NavLink>

        <NavLink
          to="/profile"
          onClick={closeMenu}
          className={({ isActive }) =>
            `bottom-nav-item ${isActive ? "active" : ""}`
          }
        >
          <UserRound size={20} />
          <span>Profile</span>
        </NavLink>
      </nav>
    </>
  );
};

export default Navbar;

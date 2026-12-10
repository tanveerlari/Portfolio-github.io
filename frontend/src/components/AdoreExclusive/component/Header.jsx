import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "../../image/logo.jpg";
import { useCart } from "./CartContext";
import { getAllProducts } from "./getAllProducts";

// --- Modern Minimalist Icons (SVGs) ---
const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const UserIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

// Shopping Bag / Cart icon (Luxury brands me bag icon zyada premium lagta hai)
const CartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);

const MenuIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { cartCount } = useCart();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Shop All", path: "/shop" },
    { name: "Bed Sheets", path: "/category/bed-sheets" },
    { name: "Curtains", path: "/category/curtains" },
    { name: "Cushions", path: "/category/cushion-covers" },
    { name: "Blankets", path: "/category/blankets" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const suggestions =
    searchText.trim().length > 0
      ? getAllProducts()
          .filter((p) => p.name.toLowerCase().includes(searchText.toLowerCase()))
          .slice(0, 5)
      : [];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchText.trim()) return;
    navigate(`/search?q=${encodeURIComponent(searchText)}`);
    setSearchOpen(false);
    setSearchText("");
  };

  const handleSuggestionClick = () => {
    setSearchOpen(false);
    setSearchText("");
  };

  return (
    <header className={`header ${isScrolled ? "header-scrolled" : ""}`}>
      <div className="logo">
        <Link to="/">
          <img src={logo} alt="Adoré Exclusive" className="logo-img" />
        </Link>
      </div>

      {/* Desktop nav */}
      <nav className="nav">
        {navItems.map((item) => (
          <Link
            to={item.path}
            key={item.name}
            className={location.pathname === item.path ? "active" : ""}
          >
            {item.name.toUpperCase()}
          </Link>
        ))}
      </nav>

      <div className="header-icons">
        {searchOpen && (
          <div className="search-wrapper">
            <form className="search-box" onSubmit={handleSearchSubmit}>
              <input
                type="text"
                placeholder="Search products..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                autoFocus
              />
            </form>
            {suggestions.length > 0 && (
              <div className="search-dropdown">
                {suggestions.map((item) => (
                  <Link
                    to={`/product/${item.id}`}
                    key={item.id}
                    className="search-suggestion"
                    onClick={handleSuggestionClick}
                  >
                    <img src={item.image} alt={item.name} />
                    <div>
                      <p>{item.name}</p>
                      <span>₹{item.price}</span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Search button */}
        <button 
          type="button" 
          className="icon-btn" 
          onClick={() => setSearchOpen(!searchOpen)} 
          aria-label="Search"
        >
          {searchOpen ? <CloseIcon /> : <SearchIcon />}
        </button>

        {/* User Account */}
        <Link to="/signin" className="icon-btn" aria-label="Sign In">
          <UserIcon />
        </Link>

        {/* Cart */}
        <Link to="/cart" className="icon-btn cart-icon" aria-label="Cart">
          <CartIcon />
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </Link>

        {/* Mobile Hamburger toggle */}
        <button 
          type="button" 
          className="icon-btn hamburger" 
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile slide-down menu */}
      {menuOpen && (
        <nav className="mobile-nav">
          {navItems.map((item) => (
            <Link
              to={item.path}
              key={item.name}
              className={location.pathname === item.path ? "active" : ""}
            >
              {item.name}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export default Header;
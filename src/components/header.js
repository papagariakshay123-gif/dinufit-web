import { useState } from "react";
import { NavLink } from "react-router-dom";
import '../assests/header.css';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <div className="logo">
        <NavLink to="/" end onClick={closeMenu}>
          <img src="/favicon.jpeg" alt="DiNuFit logo" />
        </NavLink>
      </div>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        ☰
      </button>

      <nav className={`nav ${menuOpen ? "active" : ""}`}>
        <ul>
          <li>
            <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          </li>
          <li>
            <NavLink to="/services" onClick={closeMenu}>Services</NavLink>
          </li>
          <li>
            <NavLink to="/blog" onClick={closeMenu}>Blog</NavLink>
          </li>
          <li>
            <NavLink to="/faqs" onClick={closeMenu}>FAQs</NavLink>
          </li>
          <li>
            <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
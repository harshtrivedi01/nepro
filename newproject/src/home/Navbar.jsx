import React, { useState } from "react";
import "./Navbar.css";
const navItems = [
  { name: "Home", href: "#", isActive: true },
  { name: "About", href: "#" },
  { name: "Services", href: "#" },
  { name: "Portfolio", href: "#" },
  { name: "Pricing", href: "#" },
  { name: "Blog", href: "#" },
  { name: "Contact", href: "#" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuClasses = `main-navbar__menu ${menuOpen ? "is-active" : ""}`;
  return (
    <header className="site-header">

      <div className="top-bar">
        <div className="top-bar__inner header-container">
          <p className="top-bar__text">
            Phone no: <span>+00 1234 567</span> or email us:{" "}
            <a href="mailto:emailsample@email.com">
              emailsample@email.com
            </a>
          </p>

          <div className="top-bar-section social-links">

            <a href="#" aria-label="Facebook" className="social-icon">
              f
            </a>
            <a href="#" aria-label="Twitter" className="social-icon">
              t
            </a>
            <a href="#" aria-label="Instagram" className="social-icon">
              i
            </a>
            <a href="#" aria-label="Dribbble" className="social-icon">
              d
            </a>
          </div>
        </div>
      </div>


      <div className="main-navbar header-container">
        <a href="#" className="main-navbar__brand">
          <span className="brand-main">CLEANING</span>
          <span className="brand-highlight">COMPANY</span>
        </a>


        <button
          className={`main-navbar__toggle ${menuOpen ? "is-active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>



        <nav className={menuClasses} aria-label="Main navigation">
          <ul className="main-navbar__list">
            {navItems.map((item) => (

              <li key={item.name} className="main-navbar__item">
                <a
                  className={`main-navbar__link ${item.isActive ? "main-navbar__link--active" : ""}`}
                  href={item.href}
                  {...(item.isActive && { "aria-current": "page" })}
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

      </div>
    </header>
  );
}

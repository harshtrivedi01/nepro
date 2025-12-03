import React, { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      {/* -------- TOP BLUE BAR -------- */}
      <div className="top-bar">
        <div className="top-bar__inner header-container">
          <p className="top-bar__text">
            Phone no: <span>+00 1234 567</span> or email us:{" "}
            <a href="mailto:emailsample@email.com">
              emailsample@email.com
            </a>
          </p>

          <div className="top-bar-section social-links">
            {/* Social icons – using simple letters/icons so you don't need extra libs */}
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

      {/* -------- MAIN NAV -------- */}
      <div className="main-navbar header-container">
        <a href="#" className="main-navbar__brand">
          <span className="brand-main">CLEANING</span>
          <span className="brand-highlight">COMPANY</span>
        </a>

        {/* MOBILE TOGGLE */}
        <button
          className={`main-navbar__toggle ${menuOpen ? "is-active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>

        {/* MENU */}
        <nav className={`main-navbar__menu ${menuOpen ? "is-active" : ""}`}>
          <ul className="main-navbar__list">
            <li className="main-navbar__item">
              <a
                className="main-navbar__link main-navbar__link--active"
                href="#"
              >
                Home
              </a>
            </li>
            <li className="main-navbar__item">
              <a className="main-navbar__link" href="#">
                About
              </a>
            </li>
            <li className="main-navbar__item">
              <a className="main-navbar__link" href="#">
                Services
              </a>
            </li>
            <li className="main-navbar__item">
              <a className="main-navbar__link" href="#">
                Portfolio
              </a>
            </li>
            <li className="main-navbar__item">
              <a className="main-navbar__link" href="#">
                Pricing
              </a>
            </li>
            <li className="main-navbar__item">
              <a className="main-navbar__link" href="#">
                Blog
              </a>
            </li>
            <li className="main-navbar__item">
              <a className="main-navbar__link" href="#">
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

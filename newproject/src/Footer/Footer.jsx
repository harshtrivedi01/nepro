import React from "react";
import "./Footer.css";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section about-company">
          <h4>Cleaning Company</h4>
          <p>
            A small river named Duden flows by their place and supplies it with the necessary regielalia.
            It is a paradisematic country, in which roasted parts of sentences fly into your mouth.
          </p>
          <div className="social-icons">
            <a href="#twitter" aria-label="Twitter">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="#facebook" aria-label="Facebook">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="#instagram" aria-label="Instagram">
              <i className="fab fa-instagram"></i>
            </a>
          </div>
        </div>

        <div className="footer-section latest-news">
          <h4>Latest News</h4>
          <div className="news-item">
            <img src="/path/to/image1.jpg" alt="News 1" />
            <div className="news-content">
              <p>Even the all-powerful Pointing has no control about</p>
              <small>Mar. 04, 2020 &nbsp; Admin &nbsp; 19</small>
            </div>
          </div>
          <div className="news-item">
            <img src="/path/to/image2.jpg" alt="News 2" />
            <div className="news-content">
              <p>Even the all-powerful Pointing has no control about</p>
              <small>Mar. 04, 2020 &nbsp; Admin &nbsp; 19</small>
            </div>
          </div>
        </div>

        <div className="footer-section quick-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#works">Works</a></li>
            <li><a href="#blog">Blog</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-section contact-info">
          <h4>Have a Questions?</h4>
          <ul>
            <li>
              <i className="fas fa-map-marker-alt"></i>
              203 Fake St. Mountain View, San Francisco, California, USA
            </li>
            <li>
              <i className="fas fa-phone"></i>
              +2 392 3929 210
            </li>
            <li>
              <i className="fas fa-paper-plane"></i>
              info@yourdomain.com
            </li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          Copyright ©2024 All rights reserved | This template is made with{" "}
          <span role="img" aria-label="heart">❤️</span> by{" "}
          <a href="" target="_blank" rel="noopener noreferrer" className="colorlib-link">Colorlib.com</a>
        </p>
      </div>
    </footer>
  );
}

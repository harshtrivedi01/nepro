import React, { useState } from "react";
import "./Header.css";
import img from "./../assets/herosection.jpg";
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
   name: "",
   phone: "",
   service: "",
   cleaner: ""
 });

 const handleChange = (e) => {
   setFormData({
     ...formData,
     [e.target.name]: e.target.value
   });
 };

 const handleSubmit = (e) => {
   e.preventDefault();
   console.log("Form submitted:", formData);
 };
  return (
    <>
  <main class="main container">
  <section class="section banner banner-section">
    <div class="container banner-column">

      <img class="banner-image" src={img} alt="Illustration" />

      <div class="banner-inner">
        <h1 class="heading-xl">All Your Files in One Secure Location.</h1>
        <p class="paragraph">
          We stores all your most important files in one secure location.
          Access them whenever needed, share and collaborate with
          your connections.
        </p>
        <button class="btn btn-blue">
          LEARN MORE 
        </button>
      </div>

    </div>

    <div className="appointment-form-container">
              <form className="appointment-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">NAME</label>
                  <input
                    type="text"
                    name="name"
                    className="form-input"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">PHONE NUMBER</label>
                  <input
                    type="tel"
                    name="phone"
                    className="form-input"
                    placeholder="Phone number"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">SELECT SERVICES</label>
                  <select
                    name="service"
                    className="form-input form-select"
                    value={formData.service}
                    onChange={handleChange}
                  >
                    <option value="">Select Services</option>
                    <option value="deep-cleaning">Deep Cleaning</option>
                    <option value="regular-cleaning">Regular Cleaning</option>
                    <option value="window-cleaning">Window Cleaning</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">SELECT CLEANERS</label>
                  <select
                    name="cleaner"
                    className="form-input form-select"
                    value={formData.cleaner}
                    onChange={handleChange}
                  >
                    <option value="">Select Cleaners</option>
                    <option value="cleaner1">Cleaner 1</option>
                    <option value="cleaner2">Cleaner 2</option>
                    <option value="cleaner3">Cleaner 3</option>
                  </select>
                </div>

                <button type="submit" className="appointment-button">
                  MAKE AN APPOINTMENT
                </button>
              </form>
            </div>
  </section>
</main>

    </>
  );
}

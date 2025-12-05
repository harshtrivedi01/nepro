import React from "react";

export default function Banner({ image, title, description, buttonText }) {
  return (
    <section className="section banner banner-section">
      <div className="container banner-column">
        <img className="banner-image" src={image} alt="Banner" />

        <div className="banner-inner">
          <h1 className="heading-xl">{title}</h1>
          <p className="paragraph">{description}</p>
          <button className="btn btn-blue">{buttonText}</button>
        </div>
      </div>
    </section>
  );
}

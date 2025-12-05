import React, { useState, useEffect } from "react";
import "./Home5.css";

import cardsData from "../../data/carddata";
import Testimonial from "../../component/Testimonial";

export default function Home5() {

  const getCardsPerSlide = () => (window.innerWidth <= 768 ? 1 : 3);
  
  const [cardsPerSlide, setCardsPerSlide] = useState(getCardsPerSlide());
  
  useEffect(() => {
    const handleResize = () => {
      setCardsPerSlide(getCardsPerSlide());
    };
  
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const totalSlides = Math.ceil(cardsData.length / cardsPerSlide);
  const [currentSlide, setCurrentSlide] = useState(0);

  const prevSlide = () => setCurrentSlide((prev) => Math.max(prev - 1, 0));
  const nextSlide = () => setCurrentSlide((prev) => Math.min(prev + 1, totalSlides - 1));
  const goToSlide = (index) => setCurrentSlide(index);

  const cardWidthPercent = 50 / cardsPerSlide;

  return (
    <div className="container5">
      <div className="carousel-container">
        
        <h2 className="title-testimonial">Testimonial</h2>
        <h2 className="testimonial-heading">Happy Customer</h2>

        <div className="carousel-viewport">
          
          <div
            className="carousel-cards-row"
            style={{
              width: `${totalSlides * 100}%`,
              transform: `translateX(-${currentSlide * (100 / totalSlides)}%)`,
            }}
          >
            {cardsData.map(({ id, title, designation, description, img }) => (
              <div
                key={id}
                className="carousel-card-wrapper"
                style={{ flex: `0 0 ${cardWidthPercent}%` }}
              >
                <Testimonial title={title} designation= {designation} description={description} img={img} />
              </div>
            ))}
          </div>
        </div>

     
        <button onClick={prevSlide} disabled={currentSlide === 0} className="carousel-button carousel-button-prev">
          &#8249;
        </button>

        <button onClick={nextSlide} disabled={currentSlide === totalSlides - 1} className="carousel-button carousel-button-next">
          &#8250;
        </button>

       
        <div className="carousel-dots">
          {Array.from({ length: totalSlides }).map((_, index) => (
            <div
              key={index}
              className={`carousel-dot ${index === currentSlide ? "active" : ""}`}
              onClick={() => goToSlide(index)}
            />
          ))}
        </div>

      </div>
    </div>
  );
}

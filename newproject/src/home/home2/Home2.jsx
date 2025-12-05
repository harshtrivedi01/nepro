import React from "react";
import "./Home2.css";
import image from "./../../assets/about.jpg";
import Stats from "../../component/Stats";
import statsdata from "../../data/statsdata";


export default function Home2() {
  return (
    <section className="image-text-section">
      <div className="image-container">
        <img src={image} alt="Section" className="section-image" />
      </div>
      <div className="text-container">
        <p className="main-section-heading">  {statsdata.heading}</p>
        <h2 className="section-heading">{statsdata.title}</h2>
        <p className="section-paragraph">{statsdata.paragraph}
        
        </p>
          <div className="stats-container">
         {statsdata.stats.map((stat, index) => (
            <Stats key={index} Number={stat.number} text={stat.text} />
          ))}
       </div>
      </div>
    </section>
  );
};



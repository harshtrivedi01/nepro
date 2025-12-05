import React from "react";
import "./Home6.css";
import imagegrid from "../../data/imagegrid";

export default function Home6() {
  return (
    <div className="container6">
      <h2 className="projectheading">OUR PROJECT</h2>
      <h2 className="project-heading">
        We have done many latest cleaning project
      </h2>

      <section className="cards-grid2">
        {imagegrid.map((item, index) => (
          <div className="card" key={index}>
            <img src={item.icon} className="imgproject" alt="project" />
          </div>
        ))}
      </section>

    </div>
  );
}

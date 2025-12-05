import React, { useState } from "react";
import "./Home3.css";

import ServiceCard from "../../component/ServiceCard";
import { servicesData } from "../../data/servicesData";

export default function Home3() {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleCard = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className="container3">
      <section className="cards-grid">
        {servicesData.map((item, index) => (
          <ServiceCard
            key={index}
            icon={item.icon}
            title={item.title}
            className="card"
            shortText={item.shortText}
            fullText={item.fullText}
            expanded={expandedIndex === index}
            onToggle={() => toggleCard(index)}
          />
        ))}
      </section>
    </div>
  );
}

import React, { useState } from "react";
import PlanCard from "../../component/PlanCard";
import "./Home8.css";
import plansData from "../../data/plansdata";

export default function Home8() {
  const [selectedPlan, setSelectedPlan] = useState("Standard");

  return (
    <section className="pricing-section">
      <p className="section-subtitle">PRICE & PLANS</p>
      <h2 className="section-title">Choose Your Perfect Plans</h2>

      <div className="plans-grid">
        {plansData.map((plan) => (
          <PlanCard
            key={plan.name}
            {...plan}
            selected={selectedPlan === plan.name}
            onClick={() => setSelectedPlan(plan.name)}
          />
        ))}
      </div>
    </section>
  );
}

import React from "react";

export default function PlanCard({
  icon,
  name,
  price,
  features = [],
  selected = false,
  onClick,
}) {
  return (
    <div
      className={`plan-card ${selected ? "selected" : ""}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyPress={(e) => e.key === "Enter" && onClick && onClick()}
    >
      <div className="icon-circle">
        {/* <img src={icon} alt={`${name} icon`} /> */}
      </div>
      <h3 className="plan-name">{name.toUpperCase()}</h3>
      <p className="plan-price">
        <span className="dollar-sign">$</span>
        {price}
      </p>
      <ul className="features-list">
        {features.map(({ label, active }, i) => (
          <li key={i} className={active ? "active" : "inactive"}>
            <span className="checkmark">{active ? "✔" : "✔"}</span>
            {label}
          </li>
        ))}
      </ul>
      <button className="btn-get-started">GET STARTED</button>
    </div>
  );
}

import React from "react";

export default function Stats({ Number, text }) {
  return (
    <div className="stat-item">
      <h3 className="stat-number">{Number}</h3>
      <p className="stat-text">
        {text.split("\n").map((line, i) => (
          <React.Fragment key={i}>
            {line}
            <br />
          </React.Fragment>
        ))}
      </p>
    </div>
  );
}

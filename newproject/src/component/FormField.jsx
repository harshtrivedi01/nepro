import React from "react";

export default function FormField({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  options = [],
}) {
  return (
    <div className="form-group">
      <label className="form-label">{label}</label>

      {type === "select" ? (
        <select
          name={name}
          className="form-input form-select"
          value={value}
          onChange={onChange}
        >
          <option value="">Select {label}</option>
          {options.map((opt, idx) => (
            <option key={idx} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          name={name}
          className="form-input"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
        />
      )}
    </div>
  );
}

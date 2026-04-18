import React from "react";

const EventInput = ({
  label,
  type,
  placeholder,
  name,
  handleChange,
  value,
}) => {
  return (
    <label className="mb-4">
      {label}
      <input
        className="border-1 ml-4 p-2"
        type={type}
        placeholder={placeholder}
        onChange={handleChange}
        name={name}
        value={value}
      />
    </label>
  );
};

export default EventInput;

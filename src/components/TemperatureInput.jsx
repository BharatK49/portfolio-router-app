import React from 'react';

function TemperatureInput({ value, unit, onChange }) {
  const handleChange = (e) => {
    const newValue = parseInt(e.target.value) || 0;
    onChange(newValue);
  };

  return (
    <div className="temperature-input">
      <label htmlFor="temp-input">Set Temperature:</label>
      <input
        id="temp-input"
        type="number"
        value={value}
        onChange={handleChange}
        min={unit === 'C' ? -50 : -58}
        max={unit === 'C' ? 50 : 122}
      />
      <span>°{unit}</span>
    </div>
  );
}

export default TemperatureInput;
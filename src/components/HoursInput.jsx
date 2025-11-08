import React from 'react';

function HoursInput({ value, onChange }) {
  const handleChange = (e) => {
    const newValue = Math.max(0, Math.min(23, parseInt(e.target.value) || 0));
    onChange(newValue);
  };

  return (
    <div className="time-input-group">
      <label>Hours</label>
      <input
        type="number"
        value={value}
        onChange={handleChange}
        min="0"
        max="23"
        className="time-input"
      />
    </div>
  );
}

export default HoursInput;
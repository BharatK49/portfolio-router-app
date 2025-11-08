import React from 'react';

function MinutesInput({ value, onChange }) {
  const handleChange = (e) => {
    const newValue = Math.max(0, Math.min(59, parseInt(e.target.value) || 0));
    onChange(newValue);
  };

  return (
    <div className="time-input-group">
      <label>Minutes</label>
      <input
        type="number"
        value={value}
        onChange={handleChange}
        min="0"
        max="59"
        className="time-input"
      />
    </div>
  );
}

export default MinutesInput;
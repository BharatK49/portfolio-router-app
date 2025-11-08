import React from 'react';
import QuickButton from './QuickButton';

function QuickSetTray({ onQuickSet }) {
  const quickOptions = [
    { label: "1 min", duration: 60 },
    { label: "5 min", duration: 300 },
    { label: "10 min", duration: 600 },
    { label: "15 min", duration: 900 },
    { label: "30 min", duration: 1800 }
  ];

  return (
    <div className="quick-set-tray">
      <h3>Quick Set</h3>
      <div className="quick-buttons">
        {quickOptions.map((option, index) => (
          <QuickButton
            key={index}
            label={option.label}
            duration={option.duration}
            onQuickSet={onQuickSet}
          />
        ))}
      </div>
    </div>
  );
}

export default QuickSetTray;
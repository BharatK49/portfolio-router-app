import React from 'react';

function AchievementItem({ text, date }) {
  return (
    <div className="achievement-item">
      <span className="achievement-text">{text}</span>
      <span className="achievement-date">{date}</span>
    </div>
  );
}

export default AchievementItem;
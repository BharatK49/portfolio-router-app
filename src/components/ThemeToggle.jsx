import React from 'react';

function ThemeToggle({ theme, onToggleTheme }) {
  return (
    <button 
      className={`theme-toggle ${theme}`}
      onClick={onToggleTheme}
      aria-label="Toggle theme"
    >
      {theme === 'light' ? '🌙' : '☀️'}
    </button>
  );
}

export default ThemeToggle;
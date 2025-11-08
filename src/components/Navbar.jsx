import React from 'react';
import { NavLink } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

function Navbar({ theme, onToggleTheme }) {
  return (
    <nav className={`navbar ${theme}`}>
      <div className="nav-container">
        <div className="nav-links">
          <NavLink to="/" className="nav-link">Home</NavLink>
          <NavLink to="/cv/education" className="nav-link">Education</NavLink>
          <NavLink to="/cv/skills" className="nav-link">Skills</NavLink>
          <NavLink to="/cv/experience" className="nav-link">Experience</NavLink>
          <NavLink to="/cv/projects" className="nav-link">Projects</NavLink>
          <NavLink to="/cv/achievements" className="nav-link">Achievements</NavLink>
          <NavLink to="/thermostat" className="nav-link">Thermostat</NavLink>
          <NavLink to="/timer" className="nav-link">Timer</NavLink>
        </div>
        <ThemeToggle theme={theme} onToggleTheme={onToggleTheme} />
      </div>
    </nav>
  );
}

export default Navbar;
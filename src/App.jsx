import React, { useState } from 'react';
import {Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import CVContainer from './pages/CVContainer';
import ThermostatPage from './pages/ThermostatPage';
import TimerPage from './pages/TimerPage';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [theme, setTheme] = useState('light');

  const handleToggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  return (
    <div className={`app ${theme}`}>
      <Navbar theme={theme} onToggleTheme={handleToggleTheme} />
      <main>
        <Routes>
          <Route path="/" element={<HomePage theme={theme} />} />
          <Route path="/cv/:section" element={<CVContainer theme={theme} />} />
          <Route path="/thermostat" element={<ThermostatPage theme={theme} />} />
          <Route path="/timer" element={<TimerPage theme={theme} />} />
        </Routes>
      </main>
      <Footer theme={theme} />
    </div>
  );
}

export default App;
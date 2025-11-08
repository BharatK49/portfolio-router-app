import React from 'react';
import Credits from './Credits';
import Link from './Link';

function Footer({ theme }) {
  return (
    <footer className={`footer ${theme}`}>
      <div className="footer-container">
        <Credits text="© 2024 Portfolio App. Built with React." />
        <div className="footer-links">
          <Link href="https://github.com" label="GitHub" />
          <Link href="https://linkedin.com" label="LinkedIn" />
          <Link href="mailto:contact@example.com" label="Contact" />
        </div>
      </div>
    </footer>
  );
}

export default Footer;
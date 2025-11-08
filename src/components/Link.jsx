import React from 'react';

function Link({ href, label }) {
  return (
    <a 
      href={href} 
      className="footer-link"
      target="_blank" 
      rel="noopener noreferrer"
    >
      {label}
    </a>
  );
}

export default Link;
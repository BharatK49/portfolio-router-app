import React from 'react';

function CVEntry({ title, subtitle, date, description, tags, link }) {
  return (
    <div className="cv-entry">
      <div className="cv-entry-header">
        <div className="cv-entry-info">
          <h3 className="cv-entry-title">{title}</h3>
          <h4 className="cv-entry-subtitle">{subtitle}</h4>
        </div>
        <div className="cv-entry-date">{date}</div>
      </div>
      <p className="cv-entry-description">{description}</p>
      {tags && (
        <div className="cv-entry-tags">
          {tags.map((tag, index) => (
            <span key={index} className="tag">{tag}</span>
          ))}
        </div>
      )}
      {link && (
        <a href={link} className="cv-entry-link" target="_blank" rel="noopener noreferrer">
          View Project
        </a>
      )}
    </div>
  );
}

export default CVEntry;
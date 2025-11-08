import React from 'react';
import SkillItem from './SkillItem';

function SkillCategory({ categoryName, skills }) {
  return (
    <div className="skill-category">
      <h3 className="skill-category-name">{categoryName}</h3>
      <div className="skill-items">
        {skills.map((skill, index) => (
          <SkillItem key={index} name={skill} />
        ))}
      </div>
    </div>
  );
}

export default SkillCategory;
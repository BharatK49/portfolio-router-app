import React from 'react';
import { useParams } from 'react-router-dom';
import Section from '../components/Section';
import CVEntry from '../components/CVEntry';
import SkillCategory from '../components/SkillCategory';
import AchievementItem from '../components/AchievementItem';

function CVContainer({ theme }) {
  const { section } = useParams();
  
  // Sample CV data
  const cvData = {
    education: [
      {
        title: "Bachelor of Artificial Intelligence and Data Science",
        subtitle: "Shiv Nadar University Chennai",
        date: "2023-2027",
        description: "Specialized in Machine Learning and AI agents"
      },
      {
        title: "CBSE 12th Grade",
        subtitle: "Delhi Public School Nacharam",
        date: "2021-2023",
        description: "Graduated with 93% in CBSE Board Examinations"
      },
      {
        title: "ICSE 10th Grade",
        subtitle: "Gitanjali Devshala",
        date: "2013-2021",
        description: "Graduated with 95.5% in ICSE Board Examinations"
      }
    ],
    experience: [
      {
        title: "Software Developer",
        subtitle: "StartUp Solutions",
        date: "2013-2024",
        description: "Developed mobile and web applications",
        tags: ["JavaScript", "Python", "Docker"]
      }
    ],
    projects: [
      {
        title: "Fuel Blend Prediction",
        subtitle: "Hackathon Submission",
        date: "2025",
        description: "Developed a Streamlit-based ML pipeline using CatBoost to predict sustainable fuel blend properties with a leaderboard score of 86.62, reducing costly experimental trials in fuel design.",
        tags: ["Streamlit", "CatBoost", "Regression", "Machine Learning"],
        link: "https://github.com/BharatK0049/Fuel-Blend-Prediction-Model"
      },
      {
        title: "Mental Illness Detection",
        subtitle: "Hackathon Submission",
        date: "2024",
        description: "Built a Flask-based web app that detects mental illness with 86.3% accuracy by combining NLP techniques, Logistic Regression, and ensemble methods for robust predictions.",
        tags: ["Flask", "NLP", "XGBoost", "Machine Learning", "Classification"],
        link: "https://github.com/BharatK0049/mental-health-datathon"
      }
    ],
    skills: {
      "Programming Languages": ["Python", "Java", "C", "SQL", "HTML", "CSS", "JavaScript"],
      "Frameworks": ["Flask", "React", "Node.js", "Express", "Django"],
      "Tools": ["Git", "Docker", "AWS", "MongoDB"]
    },
    achievements: [
      { text: "Completed Grade 8 Piano Examination (Merit), Trinity College London", date:"2023"},
      { text: "Gold Medal - SOF National Science Olympiad (City Level)", date:"2022"},
      { text: "1st Place - Times of India Quiz Competition", date: "2019" },
      { text: "4th Place - The Hindu Interschool Quiz", date: "2018" }
    ]
  };

  const renderSection = () => {
    switch(section) {
      case 'education':
        return (
          <Section title="Education">
            {cvData.education.map((item, index) => (
              <CVEntry
                key={index}
                title={item.title}
                subtitle={item.subtitle}
                date={item.date}
                description={item.description}
              />
            ))}
          </Section>
        );
      
      case 'experience':
        return (
          <Section title="Experience">
            {cvData.experience.map((item, index) => (
              <CVEntry
                key={index}
                title={item.title}
                subtitle={item.subtitle}
                date={item.date}
                description={item.description}
                tags={item.tags}
              />
            ))}
          </Section>
        );
      
      case 'projects':
        return (
          <Section title="Projects">
            {cvData.projects.map((item, index) => (
              <CVEntry
                key={index}
                title={item.title}
                subtitle={item.subtitle}
                date={item.date}
                description={item.description}
                tags={item.tags}
                link={item.link}
              />
            ))}
          </Section>
        );
      
      case 'skills':
        return (
          <Section title="Skills">
            {Object.entries(cvData.skills).map(([categoryName, skills]) => (
              <SkillCategory
                key={categoryName}
                categoryName={categoryName}
                skills={skills}
              />
            ))}
          </Section>
        );
      
      case 'achievements':
        return (
          <Section title="Achievements">
            {cvData.achievements.map((item, index) => (
              <AchievementItem
                key={index}
                text={item.text}
                date={item.date}
              />
            ))}
          </Section>
        );
      
      default:
        return <Section title="Section Not Found">Please select a valid CV section.</Section>;
    }
  };

  return (
    <div className={`cv-container ${theme}`}>
      {renderSection()}
    </div>
  );
}

export default CVContainer;
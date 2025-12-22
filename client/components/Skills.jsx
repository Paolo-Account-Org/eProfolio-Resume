import React from "react";
import "./global.css";
const skillCategories = [
  {
    category: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "React", "Streamlit"]
  },
  {
    category: "Backend & Databases",
    skills: ["Node.js", "Express", "MongoDB", "SQLite", "MySQL", "SQL", "REST API", "Vector DBs", "RAG", "LLMs"]
  },
  {
    category: "Embedded & Hardware",
    skills: ["Arduino", "C++", "Embedded Systems"]
  },
  {
    category: "Tools & Platforms",
    skills: ["Jira", "GitHub", "Power BI"]
  },
  {
    category: "OS & Productivity",
    skills: ["Windows", "Linux", "MS Office", "Google Services"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="page-section">
      <h2 className="section-title">Technical Skills</h2>
      <div className="grid-3-responsive max-w-6xl mx-auto">
        {skillCategories.map(cat => (
          <div key={cat.category} className="card">
            <h3 className="card-title">{cat.category}</h3>
            <div className="flex-center-wrap">
              {cat.skills.map(skill => (
                <span key={skill} className="badge">{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

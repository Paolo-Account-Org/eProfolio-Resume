import React from "react";

const skills = [
  "HTML", "CSS", "JavaScript", "React", "Node.js", "Express", "MongoDB", "REST API",
  "Python", "SQLite", "MySQL", "SQL", "Streamlit", "Vector DBs", "RAG", "LLMs",
  "Arduino", "C++", "Embedded Systems",
  "Jira", "GitHub", "Power BI",
  "Windows", "Linux", "MS Office", "Google Services"
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-4 md:px-0 bg-gray-100 page-section">
      <img className="skills-logo" src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%232564eb' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><path d='M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4'/><circle cx='12' cy='12' r='3'/></svg>" alt="skills" />
      <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Technical Skills</h2>
      <div className="flex flex-wrap justify-center gap-6">
        {skills.map(skill => (
          <span key={skill} className="skill-badge">
            {skill}
          </span>
        ))}
      </div>
    </section>

  );
}

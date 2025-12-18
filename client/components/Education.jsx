import React from "react";

const education = [
  {
    school: "Centennial College",
    program: "Software Engineering Technology",
    date: "In progress",
    details: "Focused coursework in software development, databases, and AI-related projects."
  }
];

export default function Education() {
  return (
    <section id="education" className="py-16 px-4 md:px-0 page-section">
      <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Education</h2>
      <div className="max-w-3xl mx-auto">
        {education.map((e, i) => (
          <div key={i} className="mb-6 project-card">
            <div className="mb-2">
              <h3 className="project-title">{e.program}</h3>
              <div className="muted">{e.school} • {e.date}</div>
            </div>
            <p className="project-desc">{e.details}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

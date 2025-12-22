import React from "react";

const education = [
  {
    school: "Centennial College",
    program: "Software Engineering Technology",
    date: "In progress",
    details: "Focused coursework in software development, databases, and AI-related projects.",
    courses: "AI Programming, Database Systems, Web Development, Software Design"

  }
];

const college = [
{
  school: "Lemery College",
  program: "Bachelor of Science in Information Technology",
  date: "2015 - 2019",
  details: "Studied core IT concepts including programming, networking, and database management.",
  courses: "Programming, Networking, Database Management, Systems Analysis"
}
]

export default function Education() {
  return (
    <section id="education" className="page-section">
      <h2 className="section-title">Education</h2>
      <div className="max-w-4xl mx-auto grid gap-6">
        {education.map((e, i) => (
          <div key={i} className="card text-center">
            <h3 className="card-title">{e.program}</h3>
            <p className="card-subtitle">{e.school} • {e.date}</p>
            <p className="card-text">{e.details}</p>
          </div>
        ))}
        {college.map((c, i) => (
          <div key={i} className="card text-center">
            <h3 className="card-title">{c.program}</h3>
            <p className="card-subtitle">{c.school} • {c.date}</p>
            <p className="card-text">{c.details}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

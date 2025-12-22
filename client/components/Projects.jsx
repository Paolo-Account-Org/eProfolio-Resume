import React from "react";
import "./global.css";
const projects = [
  {
    name: "Job Application Tracker (JAT)",
    date: "Sep 2025 - Present",
    description:
      "A professionally deployed, full-stack MERN application to organize and track job applications through the entire pipeline. Features CRUD, authentication, and a dynamic dashboard.",
    tech: ["MongoDB", "Express", "React", "Node.js", "REST API"],
  },
  {
    name: "MathWiz - Agentic AI Math Solver",
    date: "Sep 2025 - Dec 2025",
    description:
      "Multi-agent AI system that routes math problems to specialized solver agents, includes a naïve RAG pipeline over academic PDFs and a Streamlit front-end.",
    tech: ["Python", "LLMs", "RAG", "Streamlit", "Vector DBs"],
  },
  {
    name: "Employee Management System (EMS)",
    date: "Apr 2025 - Present",
    description:
      "Employee Management System for managing employee details and profiles. Built with Python and web front-end components for CRUD operations.",
    tech: ["Python", "SQLite", "HTML", "Jira"],
  },
  {
    name: "MultiLanguageTranslator",
    date: "Apr 2025 - Present",
    description: "A multilingual translation tool built with Python and web technologies to assist with translations and content localization.",
    tech: ["Python", "HTML"],
  },
  {
    name: "Laptopia",
    date: "Mar 2025 - Jun 2025",
    description: "Web design project focusing on modern responsive design, enhanced with JavaScript interactivity.",
    tech: ["HTML", "CSS", "JavaScript"],
  },
  {
    name: "HandTalk - Smart Glove Interpreter",
    date: "Oct 2018 - Mar 2019",
    description:
      "Wearable smart glove with sensors that translates hand gestures into text and audio to assist communication for students with special needs; prototype using Arduino.",
    tech: ["Arduino", "C++", "Embedded Systems"],
  }
];

export default function Projects() {
  return (
    <section id="projects" className="page-section">
      <h2 className="section-title">Projects</h2>
      <div className="grid-3-responsive max-w-6xl mx-auto">
        {projects.map((p, idx) => (
          <div key={idx} className="card">
            <h3 className="card-title">{p.name}</h3>
            <p className="card-subtitle">{p.date}</p>
            <p className="card-text">{p.description}</p>
            <div className="flex-center-wrap">
              {p.tech.map(t => (
                <span key={t} className="badge">{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

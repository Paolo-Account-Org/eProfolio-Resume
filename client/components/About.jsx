import React from "react";

const skills = [
  "MERN", "Python", "Java", "VB.NET", "SQL", "Linux", "Windows", 
  "Jira", "GitHub", "Streamlit", "Embedded Systems"
];

export default function About() {
  return (
    <section id="about" className="page-section">
      <div className="card max-w-4xl mx-auto p-10 text-center backdrop-blur-md bg-white/50">
        <h2 className="card-title text-3xl md:text-4xl mb-6">About Me</h2>
        <p className="card-text mb-4">
          I am Paolo Andrei Adame — a Software Engineering Technology student at Centennial College
          focused on Artificial Intelligence and a bilingual IT professional with hands-on experience
          in remote technical support, systems administration, and full-stack web development.
        </p>
        <p className="card-text mb-4">
          My background includes designing and maintaining HR and operational systems, building
          web applications using the MERN stack, and developing embedded/IoT prototypes. I enjoy
          building practical solutions that improve workflows and accessibility while learning
          and applying modern AI techniques.
        </p>

        <div className="mt-4">
          <h3 className="card-subtitle mb-3">Skills</h3>
          <div className="flex-center-wrap">
            {skills.map(skill => (
              <span key={skill} className="badge">{skill}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

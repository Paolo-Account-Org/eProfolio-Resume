import React from "react";

export default function About() {
  return (
    <section id="about" className="py-16 px-4 md:px-0 page-section">
      <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">About</h2>
      <div className="max-w-3xl mx-auto text-center">
        <p className="mb-4">
          I am Paolo Andrei Adame — a Software Engineering Technology student at Centennial College
          focused on Artificial Intelligence and a bilingual IT professional with hands-on experience
          in remote technical support, systems administration, and full-stack web development.
        </p>
        <p className="mb-4">
          My background includes designing and maintaining HR and operational systems, building
          web applications using the MERN stack, and developing embedded/IoT prototypes. I enjoy
          building practical solutions that improve workflows and accessibility while learning
          and applying modern AI techniques.
        </p>
        <p className="muted">
          Skills: MERN, Python, Java, VB.NET, SQL, Linux, Windows, Jira, GitHub, Streamlit, Embedded Systems
        </p>
      </div>
    </section>
  );
}

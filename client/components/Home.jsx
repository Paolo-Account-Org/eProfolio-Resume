import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="min-h-[calc(100vh-72px)] flex items-center justify-center">
      <div className="bg-white/5 backdrop-blur-md p-10 rounded-2xl text-center max-w-3xl mx-auto page-section">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Thank you for visiting!</h1>
        <p className="lead mb-6 max-w-2xl mx-auto text-lg md:text-xl">
          I'm Paolo Andrei Adame — a Software Engineering Technology student focused on AI and a
          bilingual IT professional. I work across IT support, software engineering, and design —
          building full-stack applications and user-focused front-end experiences.
        </p>
        <div className="mb-6">
          <div className="text-sm muted mb-2">Areas of interest</div>
          <div className="flex flex-wrap justify-center gap-3">
            <span className="skill-badge">IT Support</span>
            <span className="skill-badge">Software Engineering</span>
            <span className="skill-badge">Full Stack</span>
            <span className="skill-badge">Front-end</span>
            <span className="skill-badge">Back-end</span>
            <span className="skill-badge">UX / UI Design</span>
            <span className="skill-badge">AI / ML</span>
          </div>
        </div>
        <div className="flex items-center justify-center gap-4 mt-6">
          <Link to="/about" className="btn">About Me</Link>
          <Link to="/projects" className="btn" style={{background:'transparent', border:'1px solid rgba(255,255,255,0.08)', color:'var(--text)'}}>View Projects</Link>
        </div>
      </div>
    </section>
  );
}

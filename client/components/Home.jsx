import React from "react";
import { Link } from "react-router-dom";
import "./global.css";

export default function Home() {
  return (
    <section className="min-h-[calc(100vh-72px)] flex items-center justify-center page-section">
      <div className="card max-w-3xl mx-auto p-10 text-center">
        <h1 className="card-title text-4xl md:text-5xl mb-6">
          Thank you for visiting!
        </h1>
        <p className="card-text mb-8 text-lg md:text-xl max-w-2xl mx-auto">
          I'm Paolo Andrei Adame — a Software Engineering Technology student focused on AI and a
          bilingual IT professional. I work across IT support, software engineering, and design —
          building full-stack applications and user-focused front-end experiences.
        </p>

        <div className="mb-6">
          <hr></hr>
          <div className="text-sm text-gray-600 mb-2">Areas of interest:</div><br></br>
          <div className="flex-center-wrap">
            <span className="badge">IT Support</span>
            <span className="badge">Software Engineering</span>
            <span className="badge">Full Stack</span>
            <span className="badge">Front-end</span>
            <span className="badge">Back-end</span>
            <span className="badge">UX / UI Design</span>
            <span className="badge">AI / ML</span>
          </div>
        </div>
        <br></br>
        <br></br>
        <div className="flex flex-wrap justify-center gap-4 mt-6">
          <Link
            to="/about"
            className="btn px-6 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition"
          >
            About Me
          </Link>
          <Link
            to="/projects"
            className="btn px-6 py-2 rounded-lg border border-gray-300 text-gray-900 hover:bg-gray-100 transition"
          >
            View Projects
          </Link>
        </div>
      </div>
    </section>
  );
}

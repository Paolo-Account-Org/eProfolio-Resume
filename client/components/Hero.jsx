import React from "react";
import Contact from "./Contact";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-4 md:px-0 page-section bg-gradient-to-b from-blue-50/50 via-white/30 to-blue-50/50 backdrop-blur-sm">
      <h1 className="card-title text-4xl md:text-6xl mb-4">Paolo Andrei Adame</h1>
      <p className="card-text text-lg md:text-2xl mb-6 max-w-xl">
        Software Engineering Technology Student | IT Professional | Full-Stack MERN Developer
      </p>
      <a
        href="#projects"
        className="card-text px-6 py-3 rounded-lg bg-blue-100 text-blue-800 font-semibold hover:bg-blue-200 transition mb-6"
      >
        View Projects
      </a>
      <Contact />
    </section>
  );
}

import React from "react";
import Contact from "./Contact";

export default function Hero() {
  return (
    <section className="bg-gray-900 text-white min-h-screen flex flex-col justify-center items-center text-center px-4 md:px-0">
      <h1 className="text-4xl md:text-6xl font-bold mb-4">Paolo Andrei Adame</h1>
      <p className="text-lg md:text-2xl mb-6 max-w-xl">
        Software Engineering Technology Student | IT Professional | Full-Stack MERN Developer
      </p>
      <a
        href="#projects"
        className="bg-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-500 transition"
      >
        View Projects
      </a>
      <Contact />
    </section>
  );
}

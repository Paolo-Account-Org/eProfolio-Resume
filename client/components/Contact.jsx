import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="page-section">
      <div className="card max-w-xl mx-auto p-8 text-center backdrop-blur-md bg-white/50">
        <h2 className="card-title text-2xl mb-2">Contact</h2>
        <p className="card-subtitle mb-2">Toronto, ON</p>
        <p className="card-text mb-2">
          <a
            href="mailto:padame@my.centennialcollege.ca"
            className="badge hover:bg-blue-100 transition"
          >
            padame@my.centennialcollege.ca
          </a>
        </p>
        <p className="card-text">+1 (437) 223-6656 | +63 (966) 623-0289 </p> 
        
      </div>
    </section>
  );
}

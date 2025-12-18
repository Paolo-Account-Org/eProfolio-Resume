import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="py-16 px-4 md:px-0 page-section">
      <div className="max-w-xl mx-auto text-center bg-white/5 p-6 rounded-lg">
        <h2 className="text-2xl font-semibold mb-2">Contact</h2>
        <div className="muted">Toronto, ON</div>
        <div className="mt-2">
          <a href="mailto:padame@my.centennialcollege.ca" className="project-link">padame@my.centennialcollege.ca</a>
        </div>
        <div className="mt-2">(437) 223-6656</div>
      </div>
    </section>
  );
}

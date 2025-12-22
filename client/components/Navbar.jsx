import React, { useState, useRef, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import Resume from "../src/assets/resume.pdf";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function onDoc(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, []);

  return (
    <nav className="sticky top-0 bg-gray-900 text-white z-50 shadow-md">
      <div className="nav-inner w-full max-w-5xl mx-auto flex items-center justify-between p-4 md:p-6">
        <Link to="/" className="text-xl font-bold">Paolo Adame</Link>

        <div className="space-x-4 hidden md:flex items-center justify-center">
          <NavLink to="/" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Home</NavLink>
          <NavLink to="/about" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>About</NavLink>
          <NavLink to="/skills" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Skills</NavLink>
          <NavLink to="/projects" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Projects</NavLink>
          <NavLink to="/experience" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Experience</NavLink>
          <NavLink to="/education" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Education</NavLink>
          <NavLink to="/contact" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Contact</NavLink>
        </div>

        <div className="flex items-center space-x-4 nav-right">
          {/* Resume download: place `resume.pdf` under `client/public/assets/resume.pdf` to enable download at /assets/resume.pdf */}
          <a href={Resume} className="btn hidden md:inline-block" download aria-label="Download resume">Download Resume</a>

          {/* Group GitHub links into a single dropdown to save space */}
          <div className="relative" ref={dropdownRef}>
            <button
              aria-expanded={open}
              aria-label="Open GitHub links"
              onClick={() => setOpen(!open)}
              className="text-gray-200 hover:text-white p-1 rounded-md"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .5C5.73.5.75 5.48.75 11.76c0 4.95 3.2 9.14 7.64 10.62.56.1.76-.24.76-.54 0-.27-.01-1.16-.02-2.1-3.11.68-3.77-1.5-3.77-1.5-.51-1.3-1.24-1.65-1.24-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.42.11-2.97 0 0 .96-.31 3.15 1.15a10.9 10.9 0 012.87-.39c.97.01 1.95.13 2.87.39 2.18-1.46 3.14-1.15 3.14-1.15.61 1.55.23 2.69.11 2.97.72.78 1.16 1.78 1.16 3 0 4.29-2.62 5.24-5.11 5.52.4.35.75 1.05.75 2.11 0 1.52-.01 2.75-.01 3.12 0 .3.2.65.77.54C19.05 20.9 22.25 16.71 22.25 11.76 22.25 5.48 17.27.5 11 .5z"/>
              </svg>
            </button>
            {open && (
  <div 
    role="menu" 
    className="absolute right-0 mt-2 min-w-[200px] flex flex-col rounded-md border border-gray-700 bg-gray-900 p-1 shadow-2xl z-50"
    style={{ display: 'flex', flexDirection: 'column' }} // Forces the vertical stack
  >
    <a 
      role="menuitem" 
      href="https://github.com/adamepaolo" 
      target="_blank" 
      rel="noopener noreferrer" 
      className="block w-full px-4 py-3 text-sm text-gray-200 hover:bg-gray-800 hover:text-white rounded-sm transition-colors text-left"
    >
      Personal GitHub
    </a>
    <div className="border-t border-gray-700 my-1"></div> {/* Visual Divider Line */}
    <a 
      role="menuitem" 
      href="https://github.com/paocent" 
      target="_blank" 
      rel="noopener noreferrer" 
      className="block w-full px-4 py-3 text-sm text-gray-200 hover:bg-gray-800 hover:text-white rounded-sm transition-colors text-left"
    >
      College GitHub
    </a>
  </div>
)}
          </div>

          <a
            href="https://www.linkedin.com/in/paolo-andrei-adame-879a76194/" 
            target="_blank" 
            rel="noopener noreferrer"
            aria-label="Open LinkedIn profile"
            className="text-gray-200 hover:text-white"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.025-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667h-3.554V9h3.414v1.561h.049c.476-.9 1.637-1.852 3.37-1.852 3.604 0 4.271 2.373 4.271 5.455v6.288zM5.337 7.433c-1.144 0-2.07-.929-2.07-2.075 0-1.146.926-2.075 2.07-2.075 1.146 0 2.072.929 2.072 2.075 0 1.146-.926 2.075-2.072 2.075zM6.814 20.452H3.86V9h2.954v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.226.792 24 1.771 24h20.451C23.2 24 24 23.226 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/>
            </svg>
          </a>
        </div>
      </div>
    </nav>
  );
}

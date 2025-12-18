import React from "react";

const jobs = [
  {
    title: "IT Technical Support (Freelance)",
    company: "Freelance",
    date: "Jan 2025 - Present",
    location: "Remote",
    description:
      "Independent Remote IT Technical Support Specialist delivering secure, high-performance support using AnyDesk, managing Windows & Linux endpoints, and handling Jira-based incident workflows. Bilingual (English / Tagalog).",
    skills: ["AnyDesk", "Jira", "Windows", "Linux", "Technical Support"]
  },
  {
    title: "IT and Admin Operations Officer",
    company: "Parallel Columns Company for Oil Services (contract)",
    date: "Jun 2021 - Jan 2025",
    location: "Tripoli, Libya",
    description:
      "Maintained IT systems, managed employee accounts and schedules, and designed HR databases and tracking tools using Visual Basic, MySQL, Access, and Excel. Implemented QR-based attendance and cloud document management.",
    skills: ["Visual Basic", "MySQL", "Google Drive", "QR Integration"]
  },
  {
    title: "IT Specialist",
    company: "Gold Corner Travel & Tours",
    date: "Feb 2018 - Jan 2022",
    location: "Taal, Philippines",
    description:
      "Managed computer systems and document control using Java, Visual Basic, and MS Office. Improved administrative workflows, performed maintenance, and supported audits and reporting.",
    skills: ["Java", "VB.NET", "Microsoft Office", "IT Hardware Support"]
  },
  {
    title: "Accounting & Admin Assistant",
    company: "CCT Chemicals, Inc.",
    date: "Jun 2019 - Dec 2019",
    location: "Philippines",
    description:
      "Supported accounting and administrative tasks, maintained records, coordinated travel and onboarding, and provided basic IT support for hardware and networks.",
    skills: ["Microsoft Excel", "Administration", "Documentation"]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-4 md:px-0 page-section">
      <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Experience</h2>
      <div className="max-w-3xl mx-auto">
        {jobs.map((job, idx) => (
          <div key={idx} className="mb-8 project-card">
            <div className="flex items-center justify-between mb-2">
              <h3 className="project-title">{job.title}</h3>
              <span className="muted">{job.date}</span>
            </div>
            <div className="muted mb-2">{job.company} {job.location ? `• ${job.location}` : ''}</div>
            <p className="project-desc">{job.description}</p>
            {job.skills && job.skills.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {job.skills.map((s) => (
                  <span key={s} className="skill-badge">{s}</span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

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
    <section id="experience" className="page-section">
      <h2 className="section-title">Experience</h2>
      <div className="max-w-4xl mx-auto grid gap-6">
        {jobs.map((job, idx) => (
          <div key={idx} className="card">
            <div className="flex flex-col md:flex-row md:justify-between items-center mb-2">
              <h3 className="card-title">{job.title}</h3>
              <span className="card-subtitle"><center>{job.date}</center></span>
            </div>
            <p className="card-subtitle mb-2">
              {job.company} {job.location ? `• ${job.location}` : ''}
            </p>
            <p className="card-text">{job.description}</p>
            {job.skills && job.skills.length > 0 && (
              <div className="flex-center-wrap mt-3">
                {job.skills.map(s => (
                  <span key={s} className="badge">{s}</span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

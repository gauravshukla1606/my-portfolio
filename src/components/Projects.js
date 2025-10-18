import React from "react";

const projects = [
  {
    title: "Amazon Clone (Static)",
    desc: "My first project replicating the Amazon home page layout using HTML and CSS.",
    tech: "HTML, CSS",
  },
  {
    title: "Skill Learning Tracker",
    desc: "Frontend app to track skills, goals, and progress effectively.",
    tech: "React.js, CSS, JavaScript",
  },
  {
    title: "AI Career Navigator (In Progress)",
    desc: "A portfolio-integrated Gen-AI project providing personalized skill suggestions.",
    tech: "React.js, Node.js (planned), OpenAI API (planned)",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <h2 className="section-title">Projects</h2>
      <div className="project-grid">
        {projects.map((p, i) => (
          <div className="project-card" key={i}>
            <img
              src={`https://picsum.photos/400?random=${i + 1}`}
              alt={p.title}
            />
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <span className="tech">{p.tech}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

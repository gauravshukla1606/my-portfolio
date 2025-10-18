import React from "react";

const certificates = [
  {
    name: "HackerRank – Java (Basic)",
    date: "Oct 2025",
  },
  {
    name: "LaunchED Global – Web Development Internship",
    date: "Jun 2025",
  },
  {
    name: "NPTEL – Introduction to Operating Systems",
    date: "Jul–Sep 2025",
  },
];

export default function Certificates() {
  return (
    <section id="certificates" className="certificates">
      <h2 className="section-title">Certificates</h2>
      <div className="cert-grid">
        {certificates.map((c, i) => (
          <div className="cert-card" key={i}>
            <img src={`https://picsum.photos/400?grayscale&random=${i + 10}`} alt={c.name} />
            <h4>{c.name}</h4>
            <p>{c.date}</p>
          </div>
        ))}
      </div>
    </section>
  );
}


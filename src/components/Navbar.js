import React, { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const scrollTo = (e, id) => {
    e.preventDefault();
    setOpen(false);
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="navbar">
      <div className="nav-inner">
        <div className="logo">Abhishek Shukla</div>
        <nav className={`nav-links ${open ? "open" : ""}`}>
          <a href="#home" onClick={(e) => scrollTo(e, "home")}>Home</a>
          <a href="#about" onClick={(e) => scrollTo(e, "about")}>About</a>
          <a href="#projects" onClick={(e) => scrollTo(e, "projects")}>Projects</a>
          <a href="#certificates" onClick={(e) => scrollTo(e, "certificates")}>Certificates</a>
          <a href="#contact" onClick={(e) => scrollTo(e, "contact")}>Contact</a>
        </nav>
        <button className="nav-toggle" onClick={() => setOpen(!open)}>
          {open ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
}


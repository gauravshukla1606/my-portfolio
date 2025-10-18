import React from "react";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-inner">
        <div className="hero-left">
          <h1>Hi, I'm <span>Abhishek Shukla</span></h1>
          <p className="lead">Aspiring Full Stack Developer & AI Enthusiast</p>
          <p>
            B.Tech CSE (Big Data Analytics) student at SRMIST, Ramapuram.
            I’m passionate about creating responsive and productive web apps,
            exploring AI, and specializing in Backend Development.
          </p>
          <div className="cta">
            <a href="#projects" className="btn">My Projects</a>
            <a href="#contact" className="btn btn-outline">Contact Me</a>
          </div>
        </div>
        <div className="hero-right">
          <img
            src="https://avatars.githubusercontent.com/u/9919?s=200&v=4"
            alt="Profile"
          />
        </div>
      </div>
    </section>
  );
}

import React, { useState } from "react";
import "./App.css";

const aboutCards = [
  {
    icon: "📍",
    title: "Who I Am",
    text: "A warm soul wrapped in soft colors and a calm spirit, I create with an artistic heart and musical spirit. I believe there is beauty in simplicity and gentle detail.",
  },
  {
    icon: "🎨",
    title: "What I Love",
    text: "Crafting clean, well-put-together, and comforting designs that bring forward soft pastel colors and cozy hues. My inspiration blooms from musical whims and dream worthy ideas.",
  },
  {
    icon: "✨",
    title: "Sunlight Side",
    text: "I let ideas flow through me with patience, allowing them the time they need to grow and bloom.",
  },
];

const skills = ["HTML", "CSS", "JavaScript", "React", "Figma", "Git", "Photoshop CC"];

const projects = [
  {
    icon: "🌸",
    title: "N/A",
    text: "N/A",
    tools: "N/A",
    note: "N/A",
    button: "N/A",
  },
  {
    icon: "✧",
    title: "N/A",
    text: "N/A",
    tools: "N/A",
    note: "N/A",
  },
  {
    icon: "🪴",
   title: "N/A",
    text: "N/A",
    tools: "N/A",
    note: "N/A",
  },
];

export default function App() {
  const [lightMode, setLightMode] = useState(false);

  return (
    <div className={`page-shell ${lightMode ? "light-mode" : ""}`}>
      <section className="hero">
        <div className="hero-glow" />

        <button
          className="theme-toggle"
          aria-label="Toggle theme"
          onClick={() => setLightMode(!lightMode)}
        >
          {lightMode ? "☀" : "☾"}
        </button>

        <div className="hero-text">
          Hi there, I’m <h1>Bello/Belloaise</h1>
          <p>
            A skilled Frontend Software Engineer & Graphic Designer crafting digital footprints in the sand
          </p>
          <button className="hero-btn">Discover My Abilities</button>
        </div>

        <div className="avatar-frame">
          <div className="avatar-inner">
            <img
              src="src/assets/457314826_8347207442002447_7974855136436390062_n.jpg"
              alt="image of Belloaise"
              className="avatar-img"
            />
          </div>
        </div>
      </section>

      <div className="divider" />

      <section className="about">
        <h2>About Me</h2>
        <span className="heading-line" />

        <div className="about-grid">
          {aboutCards.map((card) => (
            <article className="about-card" key={card.title}>
              <h3>
                <span>{card.icon}</span> {card.title}
              </h3>
              <p>{card.text}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="divider" />

      <section className="skills-section">
        <h2>My Skills</h2>
        <span className="heading-line" />
        <p className="skills-copy">
          My toolkit for creating thoughtful, and beautifully detailed digital experiences.
        </p>

        <div className="skill-pills">
          {skills.map((skill) => (
            <span className="pill" key={skill}>
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section className="projects-section">
        <h2>Projects</h2>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <h3>
                <span>{project.icon}</span> {project.title}
              </h3>
              <p>{project.text}</p>
              <p>{project.tools}</p>
              <p>{project.note}</p>

              {project.button && (
                <button className="visit-btn">{project.button}</button>
              )}
            </article>
          ))}
        </div>
      </section>

      <div className="divider" />

      <section className="experience-section">
        <h2>Experience</h2>

        <div className="experience-timeline">
          <div className="timeline-line" />

          <div className="timeline-item">
            <div className="timeline-dot" />
            <div className="timeline-content">
              <h3>N/A</h3>
              <p className="timeline-sub">
                N/A
              </p>
              <p className="timeline-sub"></p>
              <ul>
                <li>N/A</li>
                <li>N/A</li>
                <li>N/A</li>
              </ul>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot" />
            <div className="timeline-content">
              <h3>Personal Projects & Learning</h3>
              <p className="timeline-sub">Ongoing</p>
              <ul>
                <li>N/A</li>
                <li>N/A</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="divider divider-pink" />

      <section className="contact-section">
        <h2>Let's shine together</h2>

        <div className="contact-grid">
          <div className="contact-left">
            <p>Drop a message to brighten my day, thanks!</p>
            <p>
              <strong>Email:</strong> bello.carrington@gmail.com
            </p>
            <p>
              <strong>Location:</strong> Cleveland, Ohio
            </p>
          </div>

          <form className="contact-form">
            <div className="contact-row">
              <input type="text" placeholder="Your Name" />
              <input type="email" placeholder="Your Email" />
            </div>

            <textarea placeholder="Your Message" />

            <button type="submit" className="send-btn">
              Send Some Sunshine
            </button>
          </form>
        </div>

        <footer className="footer-badge">
          <p> Made with sunlight by Belloaise | © 2026</p>
        </footer>
      </section>
    </div>
  );
}
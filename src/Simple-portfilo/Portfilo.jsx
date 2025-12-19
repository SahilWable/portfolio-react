import React from "react";
import "./portfilo.css";


const Portfilo = () => {
  return (
    <>
      {/* ================= NAVBAR ================= */}
      <nav className="navbar">
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
          <li>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="nav-btn"
            >
              View Resume
            </a>
          </li>
          <li>
            <a
              href="/resume.pdf"
              download
              className="nav-btn outline"
            >
              Download Resume
            </a>
          </li>
        </ul>
      </nav>

      {/* ================= HOME / HERO ================= */}
      <section id="home" className="hero">
        <div className="hero-content">
          <div className="image-wrapper">
            <img src="/sahil.jpg.jpeg" alt="Sahil Wable" className="profile-img" />


          </div>

          <h1>
            Hi, I'm <span>Sahil Wable</span>
          </h1>

          <p className="subtitle">
            Frontend Developer | React | JavaScript
          </p>

          <p className="tagline">
            I build clean, modern and user-friendly web applications.
          </p>

          <div className="hero-buttons">
            <a href="/resume.pdf" target="_blank" rel="noreferrer">
              <button className="btn primary">View Resume</button>
            </a>

            <a href="/resume.pdf" download>
              <button className="btn secondary">Download Resume</button>
            </a>
          </div>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section id="about" className="section about-section">
  <h2>About Me</h2>

  <div className="about-card">
    <p>
      👋 Hi, I’m <b>Sahil Wable</b>, a passionate frontend developer.
    </p>
    <p>
      I enjoy creating <b>modern, responsive and user-friendly</b> web
      applications using HTML, CSS, JavaScript and React.
    </p>
    <p>
      🚀 As a fresher, I’m always excited to learn new technologies and build
      real-world projects.
    </p>
  </div>
</section>


      {/* ================= SKILLS ================= */}
<section id="skills" className="section bg skills-section">
  <h2>Skills</h2>

  <div className="skills-grid">
    <div className="skill-card">
      <div className="skill-icon">🌐</div>
      <h4>HTML</h4>
      <div className="skill-bar">
        <div className="skill-fill html"></div>
      </div>
      <span>90%</span>
    </div>

    <div className="skill-card">
      <div className="skill-icon">🎨</div>
      <h4>CSS</h4>
      <div className="skill-bar">
        <div className="skill-fill css"></div>
      </div>
      <span>85%</span>
    </div>

    <div className="skill-card">
      <div className="skill-icon">⚡</div>
      <h4>JavaScript</h4>
      <div className="skill-bar">
        <div className="skill-fill js"></div>
      </div>
      <span>75%</span>
    </div>

    <div className="skill-card">
      <div className="skill-icon">⚛️</div>
      <h4>React</h4>
      <div className="skill-bar">
        <div className="skill-fill react"></div>
      </div>
      <span>70%</span>
    </div>
  </div>
</section>



      
      {/* ================= PROJECTS ================= */}
<section id="projects" className="section projects-section">
  <h2>Projects</h2>

  <div className="project-grid">
    <div className="project-card">
      <h3>📝 Todo App</h3>
      <p>
        A React-based Todo application to add, delete and manage daily tasks
        with a clean UI.
      </p>
      <div className="project-tech">
        <span>React</span>
        <span>CSS</span>
      </div>
      <div className="project-links">
        <a href="#" className="project-btn">Live Demo</a>
        <a href="#" className="project-btn outline">GitHub</a>
      </div>
    </div>

    <div className="project-card">
      <h3>🌐 Portfolio Website</h3>
      <p>
        Personal portfolio website showcasing my skills, projects and contact
        details with modern UI.
      </p>
      <div className="project-tech">
        <span>HTML</span>
        <span>CSS</span>
        <span>React</span>
      </div>
      <div className="project-links">
        <a href="#" className="project-btn">Live Demo</a>
        <a href="#" className="project-btn outline">GitHub</a>
      </div>
    </div>

    <div className="project-card">
      <h3>🎬 Hotstar UI Clone</h3>
      <p>
        Frontend UI clone of Hotstar built using React with responsive design
        and modern layout.
      </p>
      <div className="project-tech">
        <span>React</span>
        <span>CSS</span>
      </div>
      <div className="project-links">
        <a href="#" className="project-btn">Live Demo</a>
        <a href="#" className="project-btn outline">GitHub</a>
      </div>
    </div>
  </div>
</section>


      {/* ================= CONTACT ================= */}
      
<section id="contact" className="section bg">
  <h2>Contact</h2>

  <div className="contact-table-wrapper">
    <table className="contact-table">
      <tbody>
        <tr>
          <td>📧 Email</td>
          <td>
            <a href="mailto:sahilwable01607@gmail.com">
              sahilwable01607@gmail.com
            </a>
          </td>
        </tr>

        <tr>
          <td>📞 Phone</td>
          <td>
            <a href="tel:8805046075">8805046075</a>
          </td>
        </tr>

        <tr>
          <td>💻 GitHub</td>
          <td>
            <a
              href="https://github.com/sahilWable"
              target="_blank"
              rel="noreferrer"
            >
              github.com/sahilWable
            </a>
          </td>
        </tr>

        <tr>
          <td>🔗 LinkedIn</td>
          <td>
            <a
              href="https://www.linkedin.com/in/sahil-wable-879819284/"
              target="_blank"
              rel="noreferrer"
            >
              linkedin.com/in/sahil-wable-879819284
            </a>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</section>



      {/* ================= FOOTER ================= */}
      <footer className="footer">
        © 2025 Sahil Wable | All Rights Reserved
      </footer>
    </>
  );
};

export default Portfilo;

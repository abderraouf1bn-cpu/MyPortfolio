import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGitAlt,
  FaJava,
  FaShieldAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";
import { SiTypescript, SiNextdotjs, SiTailwindcss } from "react-icons/si";
import ThemeToggle from "./ThemeToggle";
import { AiFillGithub, AiFillLinkedin, AiOutlineMail } from "react-icons/ai";
const skills = [
  { icon: <FaHtml5 />, name: "HTML5" },
  { icon: <FaCss3Alt />, name: "CSS3" },
  { icon: <FaJs />, name: "JavaScript" },
  { icon: <SiTypescript />, name: "TypeScript" },
  { icon: <FaReact />, name: "React" },
  { icon: <SiNextdotjs />, name: "Next.js" },
  { icon: <FaGitAlt />, name: "Git" },
  { icon: <FaJava />, name: "Java" },
  { icon: <FaShieldAlt />, name: "Web Security", security: true },
];
const contacts = [
  { name: "Email", icon: <AiOutlineMail />, link: "raouxfbn@gmail.com" },
{ name: "LinkedIn", icon: <AiFillLinkedin />, link: "https://www.linkedin.com/in/benbaba-mohamed-abderraouf-58170a3a0?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
{ name: "GitHub", icon: <AiFillGithub />, link: "https://github.com/abderraouf1bn-cpu" },
];

export default function Home() {
  return (
    <main>
      <nav className="navbar">
        <div className="navbar-inner">

          <ul className="nav-links">
            <li><a href="#skills" className="nav-link">Skills</a></li>
            <li><a href="#about" className="nav-link">About</a></li>
            <li><a href="#projects" className="nav-link">Projects</a></li>
            <li><a href="#contact" className="nav-link">Contact</a></li>
            
          </ul>

          <div className="nav-actions">
            <ThemeToggle />
          </div>
        </div>
      </nav>

      <section id="hero" className="hero-section">
        <div className="hero-container">
          <div className="hero-text">
            <h1 className="hero-title">
              Hi, I'm <span className="gradient-text">Benbaba Mohamed Abderraouf</span>
            </h1>
            <p className="hero-subtitle">Full Stack Developer</p>
            <p className="hero-description">
              High-performance websites / applications using modern technologies
            </p>
          </div>
          <div className="hero-image-wrapper">
            <img
              src="/raouf.jpg"
              alt="Profile Image"
              className="hero-image"
            />
          </div>
        </div>
      </section>
      <section id="about" className="about-section">
  <div className="about-container">
    <h2 className="about-title">
      About <span className="gradient-text">Me</span>
    </h2>

    <div className="about-content">
      <div className="about-text">
        <p className="about-description">
          I'm <strong>Benbaba Mohamed Abderraouf</strong>,I started with curiosity and turned it into craft. Today, I specialize in 
  building modern web experiences from the ground up — from pixel-perfect 
  interfaces to robust API architecture. I turn ideas into clean, scalable, 
  and high-performance products using Next.js, React, and TypeScript. With a 
  background in web security, I write code that's not just functional, but safe.
        </p>
        <p className="about-description">
          I'm currently focused on Next.js, React, and TypeScript, while also
          exploring web security and CTF challenges.
        </p>

        <div className="about-info">
          <div className="info-item">
            <span className="info-label">Location</span>
            <span className="info-value">Meftah - Blida - Algeria</span>
          </div>
          <div className="info-item">
            <span className="info-label">Focus</span>
            <span className="info-value">Full Stack Development</span>
          </div>
          <div className="info-item">
            <span className="info-label">Interests</span>
            <span className="info-value">Web Security, CTF</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
      <section id="skills" className="skills-section">
        <div className="skills-container">
          <h2 className="skills-title">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="skills-subtitle">Technologies I work with</p>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div
                className={`skill-item ${skill.security ? "security" : ""}`}
                key={skill.name}
              >
                <div className="skill-icon">{skill.icon}</div>
                <p className="skill-name">{skill.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="projects" className="projects-section">
  <div className="projects-container">
    <h2 className="projects-title">
      My <span className="gradient-text">Projects</span>
    </h2>

    <div className="projects-grid">
      <div className="project-card">
        <div className="project-image-wrapper">
          <img src="/warid-preview.png" alt="BloodLink Project" className="project-image" />
        </div>
        <div className="project-content">
          <h3 className="project-name">BloodLink</h3>
          <p className="project-description">
            A blood donation platform connecting donors with people in need, built with React.
          </p>
          <div className="project-tech">
            <span className="tech-tag">Html, Css, Js</span>
          </div>
          <div className="project-links">
            <a href="https://github.com/abderraouf1bn-cpu/Warid-" target="_blank" rel="noopener noreferrer" className="project-link">
              GitHub
            </a>
          </div>
        </div>
      </div>

      <div className="project-card">
        <div className="project-image-wrapper">
          <img src="/todo-preview.png" alt="Todo App Project" className="project-image" />
        </div>
        <div className="project-content">
          <h3 className="project-name">Todo App</h3>
          <p className="project-description">
            A full CRUD todo application with API routes and file-system JSON storage.
          </p>
          <div className="project-tech">
            <span className="tech-tag">Next.js</span>
          </div>
          <div className="project-links">
            <a href="#" target="_blank" rel="noopener noreferrer" className="project-link">
              GitHub
            </a>
          </div>
        </div>
      </div>

      <div className="project-card">
        <div className="project-image-wrapper">
          <img src="/portfolio.png" alt="Portfolio Project" className="project-image" />
        </div>
        <div className="project-content">
          <h3 className="project-name">My Portfolio</h3>
          <p className="project-description">
            A full Portfolio to show my work and my projects.
          </p>
          <div className="project-tech">
            <span className="tech-tag">Next.js</span>
          </div>
          <div className="project-links">
            <a href="#" target="_blank" rel="noopener noreferrer" className="project-link">
              GitHub
            </a>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>

      <section id="contact" className="contact-section">
        <div className="contact-container">
          <h2 className="contact-title">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="contact-subtitle">Feel free to reach out anytime</p>
          <div className="contact-links">
            {contacts.map((contact) => (
              <a
                key={contact.name}
                href={contact.link}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                {contact.icon} {contact.name}
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
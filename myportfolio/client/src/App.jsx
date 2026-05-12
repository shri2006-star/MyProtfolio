import React, { useEffect, useState } from "react";
import axios from "axios";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import "./App.css";

/* HOME PAGE */

function Home() {
  return (
    <div className="hero">
      <nav className="navbar">
        <h2 className="logo">My Portfolio</h2>

        <div className="nav-links">
          <Link to="/about">About</Link>

          <Link to="/skills">Skills</Link>

          <Link to="/education">Education</Link>

          <Link to="/projects">Projects</Link>
        </div>
      </nav>

      <div className="hero-content">
        <h1>SHRIAKASH A</h1>

        <p>
          2nd Year Information Technology Student | Full Stack Developer |
          Daily Learner
        </p>
        <div className="hero-buttons">
          <a
            href="/Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="resume-btn"
          >
            View Resume
          </a>
          <a
            href="https://github.com/shri2006-star"
            target="_blank"
            rel="noreferrer"
            className="profile-btn"
          >
            GitHub Profile
          </a>

          <a
            href="https://www.linkedin.com/in/shriakash/"
            target="_blank"
            rel="noreferrer"
            className="linkedin-btn"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
}

/* ABOUT PAGE */

function AboutPage() {
  return (
    <div className="page-section">
      <h1>About Me</h1>

      <div className="about-card">
        <p>
          I am Shriakash and I am a passionate and dedicated Information Technology student currently pursuing my
          second year at Sri Krishna College of Engineering and Technology (SKCET), Coimbatore.
          With a current CGPA of 7.92, I consistently focus on improving both my academic performance
          and technical skills. I have a strong interest in Full Stack Web Development, problem-solving,
          and modern software technologies. As a daily learner, I actively practice coding, enhance my
          logical thinking abilities, and explore new technologies to strengthen my development skills.
          I am highly motivated to build innovative projects and continuously grow as a future software developer.
        </p>

      </div>

      <Link to="/" className="back-btn">
        Back To Home
      </Link>
    </div>
  );
}

/* SKILLS PAGE */

function SkillsPage() {
  return (
    <div className="page-section">
      <h1>My Skills</h1>

      <div className="skills-grid">
        <div className="skill-card">
          <h3>Frontend</h3>

          <p>HTML, CSS, JavaScript, React.js</p>
        </div>

        <div className="skill-card">
          <h3>Backend</h3>

          <p>Node.js, REST APIs</p>
        </div>

        <div className="skill-card">
          <h3>Database</h3>

          <p>MongoDB, MySQL</p>
        </div>

        <div className="skill-card">
          <h3>Programming</h3>

          <p>Java, DSA, Problem Solving</p>
        </div>
      </div>

      <Link to="/" className="back-btn">
        Back To Home
      </Link>
    </div>
  );
}

/* EDUCATION PAGE */

function EducationPage() {
  return (

    <div className="page-section">
      <h1>Education</h1>
      <div className="education-grid">
        <div className="education-card">
          <h3>College</h3>
          <p>Sri Krishna College of Engineering and Technology,Coimbatore</p>
          <p>Currently Pursuing 2nd Year,Information Technology student</p>
        </div>
        <div className="education-card">
          <h3>SSLC Education</h3>
          <p>Completed Secondary School Education at Holy Cross Matric Higher Secondary School,Salem</p>
          <p>Built strong academic foundation and discipline and i scored 89% in my 12th acadamics.</p>
        </div>
        <div className="education-card">
          <h3>Additional Information</h3>
          <p>Daily Coding Practice</p>
          <p>Problem Solving Enthusiast</p>
          <p>Interested in Full Stack Development</p>
          <p>Continuous Learner of Modern Technologies</p>
        </div>
      </div>
      <Link to="/" className="back-btn">
        Back To Home
      </Link>
    </div>
  );
}

/* PROJECTS PAGE */

function ProjectsPage() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/projects"
      );

      setProjects(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="page-section">
      <h1>Projects</h1>

      <div className="project-grid">
        {projects.map((project) => (
          <div className="project-card" key={project._id}>
            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="tech-stack">
              {project.techStack.map((tech, index) => (
                <span key={index}>{tech}</span>
              ))}
            </div>

            <div className="links">
              <a href={project.githubLink}>GitHub</a>

              <a href={project.liveDemo}>Live Demo</a>
            </div>
          </div>
        ))}
      </div>

      <Link to="/" className="back-btn">
        Back To Home
      </Link>
    </div>
  );
}

/* MAIN APP */

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/about" element={<AboutPage />} />

        <Route path="/skills" element={<SkillsPage />} />

        <Route path="/education" element={<EducationPage />} />

        <Route path="/projects" element={<ProjectsPage />} />
      </Routes>
    </Router>
  );
}

export default App;
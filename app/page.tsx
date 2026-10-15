
const projects = [
  {
    name: "DevLens",
    status: "IN PROGRESS",
    description:
      "An AI-powered GitHub PR review tool using Gemini, webhooks, and asynchronous job processing.",
    stack: ["React", "Node.js", "MongoDB", "Redis", "Docker"],
  },
  {
    name: "VISLESHA",
    status: "SIH NATIONAL WINNER",
    description:
      "A Smart India Hackathon project built around AI-powered forensic intelligence.",
    stack: ["Python", "Computer Vision", "OCR", "NLP"],
  },
  {
    name: "Sushrutha AI",
    status: "DEPLOYED",
    description:
      "An exploratory AI healthcare platform combining image analysis, voice processing, and retrieval.",
    stack: ["Python", "FastAPI", "React", "RAG"],
  },
  {
    name: "Shreyas Academy",
    status: "DEPLOYED",
    description:
      "A mentorship platform built with a full-stack architecture and role-based authentication.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
  },
];

const skills = [
  { title: "LANGUAGES", items: ["Java", "JavaScript", "Python — learning", "SQL"] },
  { title: "FRONTEND", items: ["React", "Next.js", "Tailwind CSS", "Responsive UI"] },
  { title: "BACKEND", items: ["Node.js", "Express", "REST APIs", "Authentication"] },
  { title: "DATA & INFRA", items: ["MongoDB", "PostgreSQL", "Redis", "Docker"] },
  { title: "AI / ML", items: ["Python data stack", "ML fundamentals", "Gemini API", "RAG"] },
  { title: "DEVELOPMENT", items: ["Git & GitHub", "Webhooks", "BullMQ", "CI/CD"] },
  { title: "CORE CS", items: ["DSA in Java", "DBMS", "Operating Systems", "Networking"] },
  { title: "CURRENTLY EXPLORING", items: ["Generative AI", "LLMs", "AI agents", "Cloud AI"] },
];

function SectionTitle({
  number,
  first,
  second,
}: {
  number: string;
  first: string;
  second: string;
}) {
  return (
    <div className="section-title">
      <span className="section-number">{number}</span>
      <h2>
        {first} <em>{second}</em>
      </h2>
      <div className="title-line" />
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <header className="navbar">
        <a className="brand" href="#home">
          <span /> SRUSHTI KULKARNI
        </a>
        <nav>
          {["About", "Skills", "Achievements", "Projects", "Education"].map(
            (item) => (
              <a key={item} href={`#${item.toLowerCase()}`}>
                {item}
              </a>
            )
          )}
        </nav>
      </header>

      <section id="home" className="hero">
        <div className="hero-left">
          <span className="availability">OPEN TO LEARNING & BUILDING</span>

          <div className="portrait">
            {/* Add your portrait as public/profile.jpg */}
            <img src="/profile.jpg" alt="Srushti Kulkarni" />
          </div>

          <span className="hero-tag">FULL-STACK · AI/ML · SIH WINNER</span>
          <span className="scroll-note">SCROLL ↓</span>
        </div>

        <div className="hero-right">
          <span className="eyebrow">SOFTWARE · AI · EXPERIMENTATION</span>
          <h1>
            Software
            <br />
            <em>Developer</em>
          </h1>
          <p className="hero-description">
            Building full-stack applications and exploring how AI can solve
            practical problems — from reliable backend systems to
            experiments with machine learning and large language models.
          </p>

          <div className="social-lines">
            <a href="https://github.com/kulkarni997" target="_blank" rel="noreferrer">
              <span>GH:</span> kulkarni997 ↗
            </a>
            <a href="mailto:srushtikulkarni528@gmail.com">
              <span>EM:</span> srushtikulkarni528@gmail.com ↗
            </a>
            <a
              href="https://www.linkedin.com/in/srushtikulkarni05"
              target="_blank"
              rel="noreferrer"
            >
              <span>IN:</span> srushtikulkarni05 ↗
            </a>
          </div>

          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              VIEW PROJECTS
            </a>
            <a className="button button-outline" href="#contact">
              CONTACT ME
            </a>
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <SectionTitle number="01" first="About" second="Me" />
        <div className="about-layout">
          <p className="about-copy">
            I&apos;m a final-year Computer Science student and full-stack
            developer who enjoys turning ideas into working products. My
            experience spans web applications, APIs, authentication, and
            asynchronous processing. After winning the Smart India Hackathon
            finals with Team Kaizen7, I became even more interested in
            building technology around real-world problems. I&apos;m currently
            strengthening my Python and machine learning foundations while
            exploring Generative AI and LLM-based applications through
            hands-on projects.
          </p>
          <div className="stats-grid">
            <div className="stat"><strong>SIH</strong><span>NATIONAL WINNER</span></div>
            <div className="stat"><strong>4+</strong><span>PROJECTS</span></div>
            <div className="stat"><strong>Full-stack</strong><span>DEVELOPMENT</span></div>
            <div className="stat"><strong>AI + LLMs</strong><span>CURRENT FOCUS</span></div>
          </div>
        </div>
      </section>

      <section id="skills" className="section">
        <SectionTitle number="02" first="Skills &" second="Stack" />
        <div className="skills-grid">
          {skills.map((group) => (
            <div className="skill-cell" key={group.title}>
              <h3>{group.title}</h3>
              {group.items.map((item) => <p key={item}>{item}</p>)}
            </div>
          ))}
        </div>
      </section>

      <section id="achievements" className="section">
        <SectionTitle number="03" first="Achieve" second="ments" />
        <article className="achievement-card">
          <span className="achievement-badge">NATIONAL WINNER</span>
          <h3>Smart India Hackathon</h3>
          <p>
            Won the SIH finals as part of Team Kaizen7. The experience involved
            collaborating on a team project and building technology for a
            real-world problem statement.
          </p>
        </article>
        <div className="achievement-grid">
          <article className="mini-card">
            <strong>01</strong><h3>Team Collaboration</h3>
            <p>Working with a team to turn project ideas into demos.</p>
          </article>
          <article className="mini-card">
            <strong>04+</strong><h3>Hands-on Projects</h3>
            <p>Building and deploying full-stack and AI-focused applications.</p>
          </article>
          <article className="mini-card">
            <strong>Ongoing</strong><h3>AI Learning</h3>
            <p>Developing practical foundations in ML and Generative AI.</p>
          </article>
        </div>
      </section>

      <section id="projects" className="section">
        <SectionTitle number="04" first="Featured" second="Projects" />
        <div className="projects-list">
          {projects.map((project) => (
            <article className="project-row" key={project.name}>
              <div className="project-name">
                <span>● {project.status}</span>
                <h3>{project.name}</h3>
              </div>
              <p>{project.description}</p>
              <div className="project-stack">
                {project.stack.map((tech) => <span key={tech}>{tech}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="education" className="section">
        <SectionTitle number="05" first="Educa" second="tion" />
        <div className="timeline-row">
          <span>2023 — 2027</span>
          <div>
            <h3>B.Tech, Computer Science</h3>
            <p>Sharnbasva University</p>
          </div>
        </div>
        <div className="timeline-row">
          <span>ONGOING</span>
          <div>
            <h3>Self-directed learning</h3>
            <p>DSA, core CS, Python, machine learning, and Generative AI.</p>
          </div>
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <SectionTitle number="06" first="Get In" second="Touch" />
        <h2 className="contact-heading">
          Let&apos;s build something
          <br />
          <em>meaningful</em>, together.
        </h2>
        <div className="contact-links">
          <a href="mailto:srushtikulkarni528@gmail.com">
            <span>EMAIL</span><strong>srushtikulkarni528@gmail.com ↗</strong>
          </a>
          <a href="https://github.com/kulkarni997" target="_blank" rel="noreferrer">
            <span>GITHUB</span><strong>github.com/kulkarni997 ↗</strong>
          </a>
          <a
            href="https://www.linkedin.com/in/srushtikulkarni05"
            target="_blank"
            rel="noreferrer"
          >
            <span>LINKEDIN</span><strong>linkedin.com/in/srushtikulkarni05 ↗</strong>
          </a>
        </div>
      </section>

      <footer className="footer">
        <span>SRUSHTI KULKARNI</span>
        <span>2026</span>
      </footer>
    </main>
  );
}

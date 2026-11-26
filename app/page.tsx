import {
  ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, MapPin,
  Code2, Database, Globe, Layers3, BriefcaseBusiness, GraduationCap,
  ExternalLink, Menu, Terminal, Sparkles
} from "lucide-react";

const skills = [
  { title: "Languages", items: ["C++", "JavaScript", "SQL"] },
  { title: "Frontend", items: ["HTML", "CSS", "React", "Next.js"] },
  { title: "Backend", items: ["Node.js", "Express.js", "ASP.NET Core Minimal APIs"] },
  { title: "Database & Tools", items: ["MySQL", "MongoDB", "Git", "GitHub", "Drizzle ORM", "Prisma"] },
];

const projects = [
  {
    number: "01",
    name: "Job Portal",
    type: "Full-stack web application",
    description: "A job portal with applicant and employer dashboards, authentication, job applications, saved jobs and resume uploads.",
    stack: ["Next.js", "React", "MySQL", "Drizzle ORM", "Zod", "UploadThing"],
    link: "https://github.com/itsavni987/Job-Portal",
    label: "View source",
  },
  {
    number: "02",
    name: "Shifra · InterviewIQ",
    type: "AI interview assistant",
    description: "An AI-focused interview assistant project designed to support interview preparation through an interactive web experience.",
    stack: ["JavaScript", "React", "Node.js", "MongoDB"],
    link: "https://github.com/itsavni987/5.Shifra",
    label: "View source",
  },
  {
    number: "03",
    name: "ReachInbox Email Scheduler",
    type: "Full-stack assignment project",
    description: "An email scheduling dashboard with a queue-based backend, scheduled email processing, search and queue monitoring.",
    stack: ["React", "TypeScript", "Express", "PostgreSQL", "Prisma", "BullMQ", "Redis"],
    link: "https://github.com/itsavni987/ReachInbox-Email-Scheduler",
    label: "View source",
  },
  {
    number: "04",
    name: "URL Shortener",
    type: "Backend application",
    description: "A URL shortener built with REST APIs for creating short links, redirecting users and managing URLs using an MVC structure.",
    stack: ["Node.js", "Express.js", "MongoDB", "REST API", "MVC"],
    link: "https://github.com/itsavni987",
    label: "GitHub profile",
  },
];

export default function Home() {
  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#home"><span className="brand-mark">A</span> avni<span className="brand-dot">.</span></a>
        <div className="nav-links">
          <a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#experience">Experience</a>
        </div>
        <a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={15}/></a>
      </nav>

      <section className="hero section" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse"/> AVAILABLE FOR INTERNSHIPS & FREELANCE PROJECTS</div>
          <h1>Building digital<br/>experiences with <span className="gradient-text">purpose.</span></h1>
          <p className="hero-sub">Hey, I’m <strong>Avni Jain</strong> — a Computer Science Engineering student and aspiring software developer who enjoys turning ideas into useful, thoughtful products.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button button-ghost" href="#contact">Get in touch <ArrowDownRight size={17}/></a>
          </div>
          <div className="socials">
            <a href="https://github.com/itsavni987" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a>
            <a href="https://linkedin.com/in/avni-jain-webdev" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a>
            <span className="social-line"/>
            <span className="location"><MapPin size={14}/> Bhopal, Madhya Pradesh, India</span>
          </div>
        </div>
        <div className="hero-art" aria-label="Developer profile graphic">
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          <div className="hero-glow"/>
          <div className="code-card">
            <div className="code-top"><span/><span/><span/><small>avni.tsx</small></div>
            <div className="code-body">
              <p><i>const</i> <b>developer</b> = {"{"}</p>
              <p className="indent"><em>name</em>: <strong>"Avni Jain"</strong>,</p>
              <p className="indent"><em>focus</em>: <strong>"Full-stack"</strong>,</p>
              <p className="indent"><em>learning</em>: [</p>
              <p className="indent2"><strong>"DSA"</strong>, <strong>"System Design"</strong></p>
              <p className="indent">],</p>
              <p className="indent"><em>build</em>: <b>true</b></p>
              <p>{"};"}</p>
              <div className="terminal-line"><span>➜</span> ready_to_build<span className="cursor">_</span></div>
            </div>
          </div>
          <div className="float-chip chip-one"><Code2 size={16}/> Clean code</div>
          <div className="float-chip chip-two"><Sparkles size={16}/> Curious mind</div>
          <div className="hero-index">01 / PORTFOLIO</div>
        </div>
        <a className="scroll-cue" href="#about"><span/> SCROLL TO EXPLORE</a>
      </section>

      <section className="section about-section" id="about">
        <div className="section-kicker">01 — ABOUT ME</div>
        <div className="section-heading-row">
          <h2>Curious by nature.<br/><span className="muted">Developer by choice.</span></h2>
          <p className="section-intro">I’m pursuing a B.Tech in Computer Science Engineering at Oriental College of Technology, Bhopal (2023–2027). I enjoy learning by building, solving problems and exploring how software works end to end.</p>
        </div>
        <div className="stats-grid">
          <div className="stat-card"><span className="stat-icon"><GraduationCap size={19}/></span><strong>8.5</strong><span>Current CGPA</span></div>
          <div className="stat-card"><span className="stat-icon"><Code2 size={19}/></span><strong>4+</strong><span>Projects built</span></div>
          <div className="stat-card"><span className="stat-icon"><Layers3 size={19}/></span><strong>Full-stack</strong><span>Development focus</span></div>
          <div className="stat-card"><span className="stat-icon"><MapPin size={19}/></span><strong>Bhopal</strong><span>Madhya Pradesh, India</span></div>
        </div>
      </section>

      <section className="section skills-section" id="skills">
        <div className="section-kicker">02 — TOOLKIT</div>
        <div className="section-heading-row">
          <h2>Tools I use to<br/><span className="muted">bring ideas to life.</span></h2>
          <p className="section-intro">A growing toolkit across frontend, backend and databases. I’m always open to learning the right technology for the problem.</p>
        </div>
        <div className="skills-grid">
          {skills.map((group, index) => <div className="skill-card" key={group.title}>
            <div className="skill-card-top"><span>0{index + 1}</span><ArrowUpRight size={17}/></div>
            <h3>{group.title}</h3>
            <div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
          </div>)}
        </div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="section-kicker">03 — SELECTED WORK</div>
        <div className="section-heading-row">
          <h2>Things I’ve <span className="gradient-text">built.</span></h2>
          <p className="section-intro">A selection of projects where I’ve explored product thinking, full-stack development, APIs and data.</p>
        </div>
        <div className="projects-list">
          {projects.map(project => <article className="project-card" key={project.number}>
            <div className="project-number">{project.number}</div>
            <div className="project-main">
              <div className="project-type">{project.type}</div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="project-tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
            </div>
            <a className="project-link" href={project.link} target="_blank" rel="noreferrer" aria-label={project.label}><ArrowUpRight size={21}/></a>
          </article>)}
        </div>
      </section>

      <section className="section experience-section" id="experience">
        <div className="section-kicker">04 — EXPERIENCE & EDUCATION</div>
        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-icon"><BriefcaseBusiness size={19}/></div>
            <div><div className="timeline-meta">SOFTWARE DEVELOPMENT INTERN · SFA TECHNOLOGIES</div><h3>Software Development Intern</h3><p>Worked on ASP.NET Core Minimal APIs, including State and City CRUD REST APIs. Used Entity Framework Core, DTOs/request models, layered architecture and custom exception handling.</p><span className="timeline-note">Bhopal · Internship</span></div>
          </div>
          <div className="timeline-item">
            <div className="timeline-icon"><GraduationCap size={19}/></div>
            <div><div className="timeline-meta">2023 — 2027 · B.TECH</div><h3>Oriental College of Technology</h3><p>Bachelor of Technology in Computer Science Engineering. Current CGPA: 8.5 · 6th semester SGPA: 9.08.</p><span className="timeline-note">Bhopal, Madhya Pradesh</span></div>
          </div>
        </div>
      </section>

      <section className="contact-section section" id="contact">
        <div className="section-kicker">05 — CONTACT</div>
        <div className="contact-content">
          <div><h2>Have an idea?<br/><span className="gradient-text">Let’s build it.</span></h2><p>I’m interested in software development internships, freelance website projects and opportunities to learn and contribute.</p></div>
          <div className="contact-links">
           <a href="mailto:avni34381@gmail.com">
  <Mail size={18}/> avni34381@gmail.com
  <ArrowUpRight size={16}/>
</a>
            <a href="https://linkedin.com/in/avni-jain-webdev" target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn <ArrowUpRight size={16}/></a>
            <a href="https://github.com/itsavni987" target="_blank" rel="noreferrer"><Github size={18}/> GitHub <ArrowUpRight size={16}/></a>
          </div>
        </div>
      </section>

      <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">A</span> avni<span className="brand-dot">.</span></a><span>Designed & built by Avni Jain · 2026</span><a href="#home">Back to top ↑</a></footer>
    </main>
  );
}
